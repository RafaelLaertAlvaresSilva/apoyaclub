import { getTranslations } from "next-intl/server";
import { getLocale } from "next-intl/server";
import { Link, redirect } from "@/i18n/navigation";
import { calcularAlcance, cifrasDelInforme } from "@/lib/alcance";
import { intlLocaleDe } from "@/config/locales";
import { reunirDatosDeAlcance } from "@/lib/alcance-datos";
import { deportesDelClub } from "@/lib/dossier";
import type { DatosDelClub } from "@/lib/plantillas-correo-club";
import { esPaisValido } from "@/lib/paises";
import { hoyParaElFormulario } from "@/lib/publico-partidos";
import { obtenerProspectosDelClub } from "@/lib/prospectos-datos";
import { SITE_URL } from "@/lib/site";
import { createClient } from "@/lib/supabase/server";
import { ListaDeObjetivos } from "./components/ListaDeObjetivos";
import { tituloDelPanel } from "@/lib/titulo-del-panel";
import { CabeceraDePagina } from "../components/CabeceraDePagina";

export async function generateMetadata() {
  return tituloDelPanel("objetivos");
}

/**
 * A quién escribir (migración 0041).
 *
 * El club ya tiene página, oportunidades y cartel. Y entonces se sienta
 * y no sabe por dónde empezar: esa es la pared de verdad. Aquí apunta a
 * quién quiere llamar, de dónde sale ese nombre y cuándo volver a
 * intentarlo.
 *
 * No hay ninguna lista de empresas comprada ni sacada de ningún sitio:
 * el club escribe a quien ya conoce, que además es quien más
 * probabilidades tiene de decirle que sí.
 */
export default async function ObjetivosPage() {
  const t = await getTranslations("panel.objetivos");
  const tBuscar = await getTranslations("panel.buscarEmpresas");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect({ href: "/login", locale: await getLocale() });
  }

  const locale = await getLocale();

  const [prospectos, datosDeAlcance, { data: dossier }, { data: patrocinadores }] = await Promise.all([
    obtenerProspectosDelClub(supabase, user.id),
    reunirDatosDeAlcance(supabase, user.id),
    supabase
      .from("club_dossiers")
      .select("share_enabled, share_token")
      .eq("club_id", user.id)
      .maybeSingle<{ share_enabled: boolean | null; share_token: string | null }>(),
    // Para saber qué acuerdos ya están en «Patrocinadores» (12/12/2026).
    supabase.from("club_sponsors").select("name").eq("club_id", user.id).returns<{ name: string }[]>(),
  ]);

  // Con lo que se escriben los correos. Se calcula aquí, en el
  // servidor, y viaja ya masticado: el generador no toca la base de
  // datos, así que se puede probar entero sin levantar nada.
  const { perfil, equipos } = datosDeAlcance;
  const cifras = cifrasDelInforme(
    calcularAlcance(datosDeAlcance, await getTranslations("panel.alcance.informe"), intlLocaleDe(locale)),
  );
  const cifra = (id: string) => cifras.find((una) => una.id === id)?.valor ?? null;

  const deportes = deportesDelClub(equipos);
  const paisDelClub = perfil?.country;

  const club: DatosDelClub = {
    nombre: perfil?.name ?? t("tuClub"),
    localidad: perfil?.city ?? null,
    deporte: deportes[0]?.toLocaleLowerCase("es") ?? null,
    jugadores: cifra("jugadores"),
    familias: cifra("familias"),
    socios: cifra("socios"),
    publicoMedio: cifra("publicoMedio"),
    urlFicha: perfil?.slug ? `${SITE_URL}/${locale}/club/${perfil.slug}` : SITE_URL,
    urlDossier:
      dossier?.share_enabled && dossier.share_token
        ? `${SITE_URL}/${locale}/dossier/${dossier.share_token}`
        : null,
    firmante: perfil?.contactName ?? null,
    pais: esPaisValido(paisDelClub) ? paisDelClub : "ES",
  };

  return (
    <div className="flex w-full flex-1 flex-col gap-6 py-6">
      <CabeceraDePagina tutorial="objetivos" icono="objetivos" etiqueta={t("cabecera.panel")} titulo={t("cabecera.titulo")} texto={t("cabecera.texto")} />

      {/* Buscar negocios cerca (Rafael, 3/12/2026): para el club que no
          sabe a quién llamar, una lista de su zona sacada de Google. */}
      <div className="flex flex-col gap-3 rounded-xl border border-teal-200 bg-teal-50 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-bold text-zinc-900">{tBuscar("enlace.titulo")}</p>
          <p className="mt-1 text-sm text-zinc-600">{tBuscar("enlace.texto")}</p>
        </div>
        <Link
          href="/panel/objetivos/buscar"
          className="flex-none self-start rounded-lg bg-accion px-4 py-2 text-sm font-semibold text-sobre-color hover:bg-accion-fuerte sm:self-auto"
        >
          {tBuscar("enlace.boton")}
        </Link>
      </div>

      <ListaDeObjetivos
        prospectos={prospectos}
        hoy={hoyParaElFormulario()}
        club={club}
        patrocinadores={(patrocinadores ?? []).map((p) => p.name)}
      />
    </div>
  );
}
