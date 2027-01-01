import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import { createClient } from "@/lib/supabase/server";
import { obtenerTareasDelClub } from "@/lib/tareas-datos";
import { CabeceraDePagina } from "../../components/CabeceraDePagina";
import { ContratoForm } from "./ContratoForm";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("panel.contrato");
  return { title: t("cabecera.titulo") };
}

/**
 * Patrocinadores → Preparar contrato: el modelo de contrato de
 * patrocinio (dinero o servicio/material) que el club rellena aquí y se
 * descarga en Word o en PDF. Ver `lib/contrato-patrocinio.ts`.
 *
 * Se rellena con lo que ya se sabe: el nombre y la localidad del club,
 * sus patrocinadores y, de cada uno, las tareas que tiene apuntadas
 * (que son justo lo que el club se compromete a dar).
 */
export default async function ContratoPage() {
  const t = await getTranslations("panel.contrato");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    const locale = await getLocale();
    return redirect({ href: "/login", locale });
  }

  const [{ data: club }, { data: patrocinadores }, tareas] = await Promise.all([
    supabase
      .from("clubs")
      .select("name, city, logo_url")
      .eq("id", user.id)
      .maybeSingle<{ name: string | null; city: string | null; logo_url: string | null }>(),
    supabase.from("club_sponsors").select("name").eq("club_id", user.id).order("name").returns<{ name: string }[]>(),
    obtenerTareasDelClub(supabase, user.id).catch(() => []),
  ]);

  // Lo que el club se ha comprometido a dar a cada empresa, sacado de
  // sus tareas (sin las canceladas), para rellenar las contraprestaciones.
  const tareasPorEmpresa: Record<string, string[]> = {};
  for (const tarea of tareas) {
    if (tarea.estado === "cancelado") continue;
    const clave = tarea.empresa.trim().toLowerCase();
    const lista = (tareasPorEmpresa[clave] ??= []);
    if (!lista.includes(tarea.accion)) lista.push(tarea.accion);
  }

  return (
    <div className="flex w-full flex-1 flex-col gap-6 py-6">
      <CabeceraDePagina
        tutorial="contrato"
        icono="patrocinadores"
        etiqueta={t("cabecera.panel")}
        titulo={t("cabecera.titulo")}
        texto={t("cabecera.texto")}
      />
      <ContratoForm
        nombreDelClub={club?.name ?? ""}
        ciudadDelClub={club?.city ?? ""}
        escudoUrl={club?.logo_url ?? null}
        patrocinadores={(patrocinadores ?? []).map((p) => p.name)}
        tareasPorEmpresa={tareasPorEmpresa}
      />
    </div>
  );
}
