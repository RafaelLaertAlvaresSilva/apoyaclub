import { redirect } from "@/i18n/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import {
  clubRowToProfile,
  clubSponsorRowToSponsor,
  clubTeamRowToTeam,
  type ClubRow,
  type ClubSponsorRow,
  type ClubTeamRow,
} from "@/lib/club-mappers";
import { primerosPasos } from "@/lib/onboarding";
import { huecosDelPerfil } from "@/lib/profile-completion";
import { createClient } from "@/lib/supabase/server";
import { leerVisibilidadDelClub } from "@/lib/modo-pruebas";
import { SITE_URL } from "@/lib/site";
import { BarraProgreso } from "../components/BarraProgreso";
import { PanelTabs } from "../components/PanelTabs";
import { tituloDelPanel } from "@/lib/titulo-del-panel";
import { CabeceraDePagina } from "../components/CabeceraDePagina";

export async function generateMetadata() {
  return tituloDelPanel("perfil");
}

/**
 * La ficha del club: el formulario largo.
 *
 * Hasta ahora vivía pegado debajo del panel de inicio, en la misma
 * página. El club entraba a ver sus números y, sin querer, se
 * encontraba el formulario entero de doce apartados por debajo. Ahora
 * son dos sitios distintos: aquí se edita, en "Inicio" se mira.
 */
export default async function PerfilDelClubPage() {
  const t = await getTranslations("panel.perfil");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    const locale = await getLocale();
    return redirect({ href: "/login", locale });
  }

  const [{ data: filaClub }, { data: filasEquipos }, { data: filasPatrocinadores }, { count: oportunidadesActivas }] =
    await Promise.all([
      supabase.from("clubs").select("*").eq("id", user.id).maybeSingle<ClubRow>(),
      supabase
        .from("club_teams")
        .select("*")
        .eq("club_id", user.id)
        .order("created_at", { ascending: true })
        .returns<ClubTeamRow[]>(),
      supabase
        .from("club_sponsors")
        .select("*")
        .eq("club_id", user.id)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: true })
        .returns<ClubSponsorRow[]>(),
      supabase
        .from("opportunities")
        .select("id", { count: "exact", head: true })
        .eq("club_id", user.id)
        .is("archived_at", null),
    ]);

  const perfil = filaClub ? clubRowToProfile(filaClub) : null;

  // La dirección de la página, entera, para copiarla y mandarla. Si el
  // club está oculto o en pruebas, esa dirección da «club no
  // encontrado»: entonces se avisa y se lleva a la vista previa.
  const locale = await getLocale();
  const { modoPruebas, ocultoPorElClub } = perfil
    ? await leerVisibilidadDelClub(supabase, user.id)
    : { modoPruebas: false, ocultoPorElClub: false };
  const paginaDelClub = perfil?.slug
    ? {
        url: `${SITE_URL}/${locale}/club/${perfil.slug}`,
        escondida: modoPruebas || ocultoPorElClub,
        vistaPrevia: `/${locale}/vista-previa`,
      }
    : null;
  const equipos = (filasEquipos ?? []).map(clubTeamRowToTeam);
  const patrocinadores = (filasPatrocinadores ?? []).map(clubSponsorRowToSponsor);

  // El porcentaje lo calcula la base de datos (migración 0020) y es el
  // mismo que usa el buscador para ordenar; aquí solo se lee.
  const porcentaje = perfil?.profileScore ?? 0;
  const huecos = huecosDelPerfil(perfil, equipos, patrocinadores);
  // Lo mínimo del modo rápido: los cuatro primeros pasos del asistente.
  const lista = primerosPasos(perfil, equipos, oportunidadesActivas ?? 0)
    .filter((paso) => paso.id !== "compartir")
    .every((paso) => paso.hecho);

  return (
    <div className="flex w-full flex-1 flex-col gap-6 py-6">
      <CabeceraDePagina tutorial="pagina" icono="perfil" etiqueta={t("panelDelClub")} titulo={t("perfilClub")} texto={t("todoEmpresaVeTi")} />

      {/* Lo que falta, arriba del formulario: es lo único que hay que
          hacer en esta página, y antes quedaba enterrado entre las
          métricas de la portada. */}
      {huecos.length > 0 && <BarraProgreso porcentaje={porcentaje} huecos={huecos} lista={lista} />}

      <PanelTabs userId={user.id} perfil={perfil} equipos={equipos} paginaDelClub={paginaDelClub} />
    </div>
  );
}
