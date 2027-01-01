import { Link } from "@/i18n/navigation";
import { redirect } from "@/i18n/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { requisitosDelClub } from "@/lib/catalogo-ideas";
import {
  clubRowToProfile,
  clubTeamRowToTeam,
  type ClubRow,
  type ClubTeamRow,
} from "@/lib/club-mappers";
import {
  opportunityRowToOpportunity,
  type OpportunityRow,
} from "@/lib/opportunity-mappers";
import { createClient } from "@/lib/supabase/server";
import { obtenerClubPublico } from "../../club/[slug]/data";
import { GeneradorDeOportunidades } from "./components/GeneradorDeOportunidades";
import { lineaDeDatosDelClub } from "./linea-de-datos";
import { OportunidadesManager } from "./components/OportunidadesManager";
import { tituloDelPanel } from "@/lib/titulo-del-panel";
import { hayCalculadoraEn } from "@/lib/calculadora-textos";
import { BotonInformacion } from "@/components/BotonInformacion";
import { CabeceraDePagina } from "../components/CabeceraDePagina";

export async function generateMetadata() {
  return tituloDelPanel("oportunidades");
}

export default async function OportunidadesPage() {
  const t = await getTranslations("panel.oportunidades");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // El middleware ya protege esta ruta; esta comprobación es una segunda
  // capa de seguridad por si se renderiza en otro contexto.
  if (!user) {
    const locale = await getLocale();
    return redirect({ href: "/login", locale });
  }

  const [
    { data: filaClub },
    { data: filasOportunidades },
    { data: filasEquipos },
  ] = await Promise.all([
    supabase.from("clubs").select("*").eq("id", user.id).maybeSingle<ClubRow>(),
    supabase
      .from("opportunities")
      .select("*")
      .eq("club_id", user.id)
      .order("created_at", { ascending: false })
      .returns<OpportunityRow[]>(),
    // Los equipos del club se cargan aquí para poder asociar una
    // oportunidad a uno concreto (primer equipo, un equipo de cantera).
    supabase
      .from("club_teams")
      .select("*")
      .eq("club_id", user.id)
      .order("created_at", { ascending: true })
      .returns<ClubTeamRow[]>(),
  ]);

  const perfil = filaClub ? clubRowToProfile(filaClub) : null;
  const oportunidades = (filasOportunidades ?? []).map(
    opportunityRowToOpportunity,
  );
  const equipos = (filasEquipos ?? []).map(clubTeamRowToTeam);

  // Qué ideas del catálogo puede ofrecer de verdad este club. Se calcula
  // aquí, en el servidor, y viaja como una lista corta: el catálogo
  // entero es del código, no hace falta traérselo de ningún sitio.
  const requisitos = [...requisitosDelClub(perfil, equipos)];

  // "Generar mis oportunidades": la línea con las cifras del club se
  // calcula aquí; las propuestas, en el navegador, según la categoría
  // que elija el club (`lib/generador-oportunidades.ts`).
  const lineaDeDatos = perfil ? await lineaDeDatosDelClub(supabase, user.id, perfil, equipos) : null;

  return (
    <div className="flex w-full flex-1 flex-col gap-6 py-6">
      <CabeceraDePagina tutorial="oportunidades" icono="oportunidades" etiqueta={t("panelDelClub")} titulo={t("oportunidadesDePatrocinio")} texto={t("introPagina")} />

      {!perfil ? (
        <div className="tonal tonal-auto rounded-xl border border-(--tono-borde) border-l-[6px] border-l-(--tono-fuerte) bg-white shadow-sm p-6 text-sm text-zinc-600">
          {t.rich("completaIdentidad", {
            enlace: (trozo) => (
              <Link href="/panel" className="font-medium text-teal-700 hover:underline">
                {trozo}
              </Link>
            ),
          })}
        </div>
      ) : (
        <>
        {/* ¿Qué precio pongo? La calculadora, a mano (Rafael, 30/12/2026):
            un botón con su icono y la explicación en una (i), para que no
            ocupe sitio. */}
        {hayCalculadoraEn(await getLocale()) && (
          <div className="flex items-center gap-2">
            <Link
              href="/calculadora-patrocinio"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-teal-200 bg-teal-50 px-3 text-sm font-semibold text-teal-800 transition-colors hover:bg-teal-100"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <rect x="5" y="3" width="14" height="18" rx="2" />
                <path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01" />
              </svg>
              {t("calculadoraEnlace")}
            </Link>
            <BotonInformacion texto={t("calculadoraAyuda")} />
          </div>
        )}
        <GeneradorDeOportunidades
          perfil={{ topCategoryMalePhoto: perfil.topCategoryMalePhoto, topCategoryFemalePhoto: perfil.topCategoryFemalePhoto }}
          equipos={equipos}
          requisitos={requisitos}
          existentes={oportunidades.map((oportunidad) => ({
            title: oportunidad.title,
            ideaId: oportunidad.ideaId ?? null,
            esNecesidad: oportunidad.esNecesidad,
            categoriaNecesidad: oportunidad.categoriaNecesidad,
          }))}
          lineaDeDatos={lineaDeDatos}
        />
        <OportunidadesManager
          oportunidades={oportunidades}
          equipos={equipos}
          requisitos={requisitos}
          /* Para el botón de ver la oportunidad como la ve una
             empresa. Va en `null` mientras el club no haya guardado
             su ficha: sin ficha no hay página pública a la que ir. */
          slugDelClub={perfil?.slug ?? null}
          /* Si la ficha se ve en público. Si no (modo de pruebas,
             oculta, sin suscripción), "Visualizar" abre la vista previa,
             que solo ve el club: la página pública daría "no encontrada". */
          fichaPublica={perfil?.slug ? (await obtenerClubPublico(perfil.slug)) !== null : false}
          userId={user.id}
        />
        </>
      )}
    </div>
  );
}
