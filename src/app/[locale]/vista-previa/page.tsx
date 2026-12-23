import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { FichaDelClub } from "../club/[slug]/components/FichaDelClub";
import { AvisoVistaPrevia } from "./AvisoVistaPrevia";
import { vistaPreviaDelClub } from "./datos";

export const dynamic = "force-dynamic";
/**
 * En la pestaña, el nombre del club, como en su página pública (antes
 * salía el título genérico de ApoyaClub). Sin sesión de club,
 * `vistaPreviaDelClub` ya manda al acceso.
 */
export async function generateMetadata(): Promise<Metadata> {
  const { datos } = await vistaPreviaDelClub();
  const t = await getTranslations("club.vistaPrevia");
  return { title: t("tituloPestana", { club: datos.perfil.name }), robots: { index: false, follow: false } };
}

/**
 * La ficha del club tal y como la verá una empresa, aunque ahora mismo
 * no se vea en público (modo de pruebas, oculta por el club, sin
 * suscripción). Solo la ve el propio club, con su sesión.
 */
export default async function VistaPreviaDelClub() {
  const locale = (await getLocale()) as AppLocale;
  const { datos, esPublica } = await vistaPreviaDelClub();

  return (
    <>
      <AvisoVistaPrevia
        motivo={esPublica ? null : "paginaOculta"}
        urlPublica={esPublica ? `/${locale}/club/${datos.perfil.slug}` : null}
      />
      <FichaDelClub locale={locale} datos={datos} vistaPrevia />
    </>
  );
}
