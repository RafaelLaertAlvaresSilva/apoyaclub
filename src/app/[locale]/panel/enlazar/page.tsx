import { getLocale, getTranslations } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { SITE_URL } from "@/lib/site";
import { createClient } from "@/lib/supabase/server";
import { tituloDelPanel } from "@/lib/titulo-del-panel";
import { CabeceraDePagina } from "../components/CabeceraDePagina";
import { EnlazarTuPagina } from "./components/EnlazarTuPagina";
import { codigoDelSello, idiomaDelSello } from "./sello";

export async function generateMetadata() {
  return tituloDelPanel("enlazar");
}

/**
 * «Enlaza tu página» (Rafael, 18/12/2026): el enlace de la página del
 * club, un texto para la bio de Instagram y un sello «Apóyanos en
 * ApoyaClub» para la web del club, todo listo para copiar.
 *
 * Para el club, las empresas que entran en su web encuentran cómo
 * patrocinarle. Para ApoyaClub, cada web de club que pone el sello es un
 * enlace desde fuera, que es lo que más ayuda a subir en Google.
 */
export default async function EnlazarPage() {
  const t = await getTranslations("panel.enlazar");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const locale = (await getLocale()) as AppLocale;
  if (!user) return redirect({ href: "/login", locale });

  const { data: club } = await supabase
    .from("clubs")
    .select("name, slug, admin_test_mode, hidden_by_club")
    .eq("id", user.id)
    .maybeSingle<{ name: string | null; slug: string | null; admin_test_mode: boolean | null; hidden_by_club: boolean | null }>();

  const escondido = club?.admin_test_mode === true || club?.hidden_by_club === true;
  const url = club?.slug ? `${SITE_URL}/${locale}/club/${club.slug}` : null;
  const nombre = club?.name?.trim() || t("tuClub");
  const sello = idiomaDelSello(locale);

  return (
    <div className="flex w-full flex-1 flex-col gap-6 py-6">
      <CabeceraDePagina tutorial="enlazar" icono="enlazar" etiqueta={t("panelClub")} titulo={t("titulo")} texto={t("info")} />
      {url ? (
        <EnlazarTuPagina
          url={url}
          escondido={escondido}
          textoBio={t("bioTexto", { url: url.replace(/^https?:\/\//, "") })}
          srcSello={`/sello/apoyanos-${sello}.png`}
          codigoSello={codigoDelSello({ url, sitio: SITE_URL, idioma: sello, texto: t("selloAlt", { club: nombre }) })}
        />
      ) : (
        <p className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">{t("sinPagina")}</p>
      )}
    </div>
  );
}
