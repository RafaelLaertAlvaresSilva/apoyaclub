import { getTranslations } from "next-intl/server";
import { getLocale } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { calcularAlcance } from "@/lib/alcance";
import { LOCALE_CONFIG } from "@/config/locales";
import { reunirDatosDeAlcance } from "@/lib/alcance-datos";
import { createClient } from "@/lib/supabase/server";
import { valoresTusNumeros } from "@/lib/tus-numeros";
import { TusNumeros } from "./components/TusNumeros";
import { tituloDelPanel } from "@/lib/titulo-del-panel";
import { CabeceraDePagina } from "../components/CabeceraDePagina";

export async function generateMetadata() {
  return tituloDelPanel("alcance");
}

/**
 * El alcance del club, en corto (Rafael, 8/12/2026): una tarjeta, "Tus
 * números", con las cifras que importan y un botón de guardar. Antes era
 * un informe largo con bloques ("contado", "declarado", "deducido") y
 * cuentas que costaba entender.
 *
 * Las cifras salen de `lib/alcance.ts`, igual que en el dossier: lo que
 * el club ve aquí es lo que ve la empresa. Nunca se suman entre sí.
 */
export default async function AlcancePage() {
  const t = await getTranslations("panel.alcance");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const locale = (await getLocale()) as AppLocale;
  if (!user) return redirect({ href: "/login", locale });

  const datos = await reunirDatosDeAlcance(supabase, user.id);
  const informe = calcularAlcance(
    datos,
    await getTranslations("panel.alcance.informe"),
    LOCALE_CONFIG[locale].intlLocale,
  );
  return (
    <div className="flex w-full flex-1 flex-col gap-6 py-6">
      <CabeceraDePagina tutorial="alcance" icono="alcance" etiqueta={t("panelClub")} titulo={t("alcanceClub")} texto={t("cuantaGenteLlegasDicho")} />
      <TusNumeros valores={valoresTusNumeros(informe, datos.perfil)} />
    </div>
  );
}
