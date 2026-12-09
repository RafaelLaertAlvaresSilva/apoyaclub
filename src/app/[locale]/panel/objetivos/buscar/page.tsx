import { getLocale, getTranslations } from "next-intl/server";
import { Link, redirect } from "@/i18n/navigation";
import { busquedaDisponible, busquedasQueQuedan, inicioDelMes } from "@/lib/buscar-empresas";
import { createClient } from "@/lib/supabase/server";
import { tituloDelPanel } from "@/lib/titulo-del-panel";
import { CabeceraDePagina } from "../../components/CabeceraDePagina";
import { BuscadorDeNegocios } from "./BuscadorDeNegocios";

export async function generateMetadata() {
  return tituloDelPanel("objetivos");
}

/**
 * Buscar negocios cerca del club (Rafael, 3/12/2026): una lista de
 * cafeterías, talleres, ópticas… de su zona, de Google, para el primer
 * contacto. Lo que el club apunta va a «A quién escribir».
 */
export default async function BuscarNegociosPage() {
  const t = await getTranslations("panel.buscarEmpresas");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return redirect({ href: "/login", locale: await getLocale() });
  }

  const [{ data: club }, { count }] = await Promise.all([
    supabase.from("clubs").select("city").eq("id", user.id).maybeSingle<{ city: string | null }>(),
    supabase
      .from("club_company_searches")
      .select("id", { count: "exact", head: true })
      .eq("club_id", user.id)
      .gte("created_at", inicioDelMes()),
  ]);

  return (
    <div className="flex w-full flex-1 flex-col gap-6 py-6">
      <CabeceraDePagina icono="buscarEmpresas" etiqueta={t("cabecera.panel")} titulo={t("cabecera.titulo")} texto={t("cabecera.texto")} />
      <p className="text-sm">
        <Link href="/panel/objetivos" className="font-semibold text-teal-800 underline">
          ← {t("volver")}
        </Link>
      </p>
      <BuscadorDeNegocios
        disponible={busquedaDisponible()}
        quedan={busquedasQueQuedan(count ?? 0)}
        ciudad={club?.city ?? null}
      />
    </div>
  );
}
