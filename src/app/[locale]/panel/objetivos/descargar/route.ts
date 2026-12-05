import { NextResponse } from "next/server";
import { getTranslations } from "next-intl/server";
import { generarHojaExcel } from "@/lib/hoja-excel";
import { ordenarParaTrabajar } from "@/lib/prospectos";
import { obtenerProspectosDelClub } from "@/lib/prospectos-datos";
import { hoyParaElFormulario } from "@/lib/publico-partidos";
import { createClient } from "@/lib/supabase/server";
import type { Role } from "@/lib/types";

type ParametrosRuta = { params: Promise<{ locale: string }> };

/** "2026-12-05" → "05/12/2026" (sin pasar por Date: ver lib/prospectos). */
function fechaCorta(iso: string | null): string | null {
  if (!iso) return null;
  const [anio, mes, dia] = iso.slice(0, 10).split("-");
  return anio && mes && dia ? `${dia}/${mes}/${anio}` : null;
}

/** El día en que se apuntó, en hora de España. */
function diaDeAlta(iso: string): string | null {
  const fecha = new Date(iso);
  if (Number.isNaN(fecha.getTime())) return null;
  return new Intl.DateTimeFormat("es-ES", {
    timeZone: "Europe/Madrid",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(fecha);
}

/**
 * A quién escribir → Descargar en Excel (Rafael, 3/12/2026).
 *
 * La lista es del club: la descarga entera, con lo que ha apuntado a
 * mano y los negocios que ha guardado desde «Buscar negocios cerca».
 * Se lee con la sesión del propio club (RLS), nunca con la clave de
 * servicio.
 */
export async function GET(_request: Request, { params }: ParametrosRuta) {
  const { locale } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || (user.app_metadata?.role as Role | undefined) !== "club") {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const t = await getTranslations({ locale, namespace: "panel.objetivos" });
  const hoy = hoyParaElFormulario();
  const prospectos = ordenarParaTrabajar(await obtenerProspectosDelClub(supabase, user.id), hoy);

  const excel = generarHojaExcel({
    nombreHoja: t("excel.hoja"),
    columnas: [
      { titulo: t("excel.columnas.empresa"), ancho: 30 },
      { titulo: t("excel.columnas.sector"), ancho: 22 },
      { titulo: t("excel.columnas.telefono"), ancho: 24 },
      { titulo: t("excel.columnas.contacto"), ancho: 22 },
      { titulo: t("excel.columnas.estado"), ancho: 16 },
      { titulo: t("excel.columnas.volverALlamar"), ancho: 14 },
      { titulo: t("excel.columnas.origen"), ancho: 20 },
      { titulo: t("excel.columnas.notas"), ancho: 50 },
      { titulo: t("excel.columnas.apuntada"), ancho: 12 },
    ],
    filas: prospectos.map((p) => [
      p.nombre,
      p.sector,
      p.contactoDatos,
      p.contactoNombre,
      t(`estados.${p.estado}`),
      fechaCorta(p.proximoPaso),
      t(`origenes.${p.origen}.etiqueta`),
      p.notas,
      diaDeAlta(p.creadoEn),
    ]),
  });

  const nombre = `${t("excel.archivo")}-${hoy}.xlsx`;
  return new NextResponse(new Uint8Array(excel), {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="${nombre}"`,
      "Content-Length": String(excel.length),
      "Cache-Control": "private, no-store",
    },
  });
}
