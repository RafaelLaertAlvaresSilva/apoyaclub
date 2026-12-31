import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { HERRAMIENTAS_DEL_CLUB, TRAZOS_EXTRA } from "@/lib/herramientas-del-club";
import { TRAZOS_DEL_MENU } from "./iconos-del-panel";

/** Unos cuantos iconos de muestra, para que se vea que hay muchas. */
const MUESTRA = ["oportunidades", "dossier", "correos", "buscarEmpresas", "contrato", "renovaciones"];

/**
 * La tarjeta del Inicio que lleva a «Tus herramientas» (Rafael,
 * 31/12/2026): que un club sepa, nada más entrar, todo lo que tiene.
 */
export async function TarjetaDeHerramientas() {
  const t = await getTranslations("panel.herramientas");
  const n = HERRAMIENTAS_DEL_CLUB.length;
  const muestra = MUESTRA.map((id) => HERRAMIENTAS_DEL_CLUB.find((h) => h.id === id)).filter((h) => h !== undefined);

  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-teal-200 bg-gradient-to-r from-teal-50 to-white p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <h2 className="text-lg font-bold text-titular">{t("tarjeta.titulo", { n })}</h2>
        <p className="mt-1 text-sm leading-relaxed text-zinc-600">{t("tarjeta.texto")}</p>
        <div aria-hidden="true" className="mt-3 flex gap-2">
          {muestra.map((h) => (
            <span key={h.id} className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-teal-700 shadow-sm ring-1 ring-teal-100">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <path d={TRAZOS_DEL_MENU[h.icono] ?? TRAZOS_EXTRA[h.icono]} />
              </svg>
            </span>
          ))}
        </div>
      </div>
      <Link
        href="/panel/herramientas"
        className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-brand-teal-dark px-5 text-sm font-bold text-sobre-color transition-colors hover:bg-brand-navy"
      >
        {t("tarjeta.boton")} →
      </Link>
    </section>
  );
}
