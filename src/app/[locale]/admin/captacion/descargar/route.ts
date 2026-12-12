import { NextResponse } from "next/server";
import { accesoAdminDeLaAccion } from "@/lib/acceso-admin-servidor";
import { FILTROS_VACIOS, filtrarCaptados, ordenarCaptados, type FiltrosDeCaptacion } from "@/lib/captacion";
import { DEPORTES } from "@/lib/deportes";
import { generarHojaExcel } from "@/lib/hoja-excel";
import { esEstadoValido } from "@/lib/prospectos";
import { hoyParaElFormulario } from "@/lib/publico-partidos";
import { createAdminClient } from "@/lib/supabase/admin";
import { ETIQUETA_CAPTACION } from "../components/etiquetas";
import { leerCaptados } from "../datos";

function fechaCorta(iso: string | null): string | null {
  if (!iso) return null;
  const [anio, mes, dia] = iso.slice(0, 10).split("-");
  return anio && mes && dia ? `${dia}/${mes}/${anio}` : null;
}

/** La lista de captación en Excel, con los filtros que Rafael tenga puestos. */
export async function GET(request: Request) {
  const acceso = await accesoAdminDeLaAccion();
  if (acceso?.tipo !== "admin") {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  const parametros = new URL(request.url).searchParams;
  const estado = parametros.get("estado") ?? "todas";
  const filtros: FiltrosDeCaptacion = {
    ...FILTROS_VACIOS,
    federacion: parametros.get("federacion"),
    provincia: parametros.get("provincia"),
    ciudad: parametros.get("ciudad"),
    deporte: parametros.get("deporte"),
    estado: estado === "hoy" || esEstadoValido(estado) ? estado : "todas",
  };
  const hoy = hoyParaElFormulario();
  const clubes = ordenarCaptados(filtrarCaptados(await leerCaptados(createAdminClient()), filtros, hoy), hoy);

  const excel = generarHojaExcel({
    nombreHoja: "Captación de clubes",
    columnas: [
      { titulo: "Club", ancho: 34 },
      { titulo: "Deporte", ancho: 16 },
      { titulo: "Ciudad", ancho: 18 },
      { titulo: "Provincia", ancho: 16 },
      { titulo: "Teléfono", ancho: 16 },
      { titulo: "Correo", ancho: 28 },
      { titulo: "Web", ancho: 30 },
      { titulo: "Instagram", ancho: 30 },
      { titulo: "Facebook", ancho: 30 },
      { titulo: "Con quién hablar", ancho: 24 },
      { titulo: "Federación", ancho: 22 },
      { titulo: "Equipos", ancho: 9 },
      { titulo: "Estado", ancho: 16 },
      { titulo: "Volver a llamar", ancho: 14 },
      { titulo: "Notas", ancho: 50 },
    ],
    filas: clubes.map((c) => [
      c.nombre,
      DEPORTES.find((d) => d.clave === c.deporte)?.nombre ?? c.deporte,
      c.ciudad,
      c.provincia,
      c.telefono,
      c.email,
      c.web,
      c.instagram,
      c.facebook,
      c.contactoNombre,
      c.federacion,
      c.equipos === null ? null : String(c.equipos),
      ETIQUETA_CAPTACION[c.estado],
      fechaCorta(c.proximoPaso),
      c.notas,
    ]),
  });

  return new NextResponse(new Uint8Array(excel), {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="captacion-clubes-${hoy}.xlsx"`,
      "Content-Length": String(excel.length),
      "Cache-Control": "private, no-store",
    },
  });
}
