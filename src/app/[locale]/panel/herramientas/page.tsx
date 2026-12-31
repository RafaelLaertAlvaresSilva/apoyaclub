import { getLocale, getTranslations } from "next-intl/server";
import { Link, redirect } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { GRUPOS_DE_HERRAMIENTAS, HERRAMIENTAS_DEL_CLUB, TRAZOS_EXTRA } from "@/lib/herramientas-del-club";
import { createClient } from "@/lib/supabase/server";
import { tituloDelPanel } from "@/lib/titulo-del-panel";
import { CabeceraDePagina } from "../components/CabeceraDePagina";
import { TRAZOS_DEL_MENU } from "../components/iconos-del-panel";

export async function generateMetadata() {
  return tituloDelPanel("herramientas");
}

/** El color de cada momento, como en «Crear oportunidad por pasos». */
const COLOR_DEL_GRUPO = {
  prepara: "bg-teal-100 text-teal-800",
  consigue: "bg-amber-100 text-amber-800",
  cuida: "bg-violet-100 text-violet-800",
} as const;

/**
 * «Tus herramientas» (Rafael, 31/12/2026): todas las herramientas del
 * club en un sitio, en tres momentos (prepara, consigue, cuida), para que
 * un club nuevo sepa todo lo que tiene. La lista está en
 * `src/lib/herramientas-del-club.ts`.
 */
export default async function HerramientasPage() {
  const t = await getTranslations("panel.herramientas");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const locale = (await getLocale()) as AppLocale;
  if (!user) return redirect({ href: "/login", locale });

  return (
    <div className="flex w-full flex-1 flex-col gap-8 py-6">
      <CabeceraDePagina icono="herramientas" etiqueta={t("panelClub")} titulo={t("titulo")} texto={t("info")} />

      {GRUPOS_DE_HERRAMIENTAS.map((grupo, i) => {
        const herramientas = HERRAMIENTAS_DEL_CLUB.filter((h) => h.grupo === grupo);
        return (
          <section key={grupo} aria-labelledby={`grupo-${grupo}`}>
            <div className="flex items-baseline gap-3">
              <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold ${COLOR_DEL_GRUPO[grupo]}`}>
                {i + 1}
              </span>
              <div>
                <h2 id={`grupo-${grupo}`} className="text-lg font-bold text-titular">
                  {t(`grupos.${grupo}`)}
                </h2>
                <p className="text-sm text-zinc-600">{t(`gruposTexto.${grupo}`)}</p>
              </div>
            </div>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {herramientas.map((h) => (
                <li key={h.id}>
                  <Link
                    href={h.href}
                    className="group flex h-full items-start gap-3 rounded-2xl border border-zinc-200 bg-white p-4 transition-colors hover:border-teal-300 hover:bg-zinc-50"
                  >
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${COLOR_DEL_GRUPO[grupo]}`}>
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                        <path d={TRAZOS_DEL_MENU[h.icono] ?? TRAZOS_EXTRA[h.icono]} />
                      </svg>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold leading-snug text-titular">{t(`lista.${h.id}.nombre`)}</span>
                      <span className="mt-1 block text-sm leading-snug text-zinc-600">{t(`lista.${h.id}.texto`)}</span>
                      <span className="mt-2 inline-block text-sm font-semibold text-accion-tinta group-hover:underline">
                        {t("abrir")} →
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
