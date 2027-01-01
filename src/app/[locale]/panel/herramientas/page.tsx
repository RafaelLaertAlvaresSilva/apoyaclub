import { getLocale, getTranslations } from "next-intl/server";
import { Link, redirect } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { GRUPOS_DE_HERRAMIENTAS, HERRAMIENTAS_DEL_CLUB, TRAZOS_EXTRA } from "@/lib/herramientas-del-club";
import { createClient } from "@/lib/supabase/server";
import { tituloDelPanel } from "@/lib/titulo-del-panel";
import { tutorialesEn } from "@/lib/tutoriales";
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
  // Las que ya tienen «Cómo se usa» en este idioma (`lib/tutoriales.ts`).
  const conTutorial = new Set(tutorialesEn(locale));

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
                <li key={h.id} className="group relative flex h-full items-start gap-3 rounded-2xl border border-zinc-200 bg-white p-4 transition-colors hover:border-teal-300 hover:bg-zinc-50">
                  {/* La tarjeta entera lleva a la herramienta (el enlace del
                      nombre se estira por encima con `after:`), y «Cómo se
                      usa», si lo hay, va aparte, por encima: dos enlaces no
                      pueden ir uno dentro de otro. */}
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${COLOR_DEL_GRUPO[grupo]}`}>
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                      <path d={TRAZOS_DEL_MENU[h.icono] ?? TRAZOS_EXTRA[h.icono]} />
                    </svg>
                  </span>
                  <span className="min-w-0 flex-1">
                    <Link href={h.href} className="block font-bold leading-snug text-titular after:absolute after:inset-0 after:rounded-2xl">
                      {t(`lista.${h.id}.nombre`)}
                    </Link>
                    <span className="mt-1 block text-sm leading-snug text-zinc-600">{t(`lista.${h.id}.texto`)}</span>
                    <span className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
                      <span aria-hidden="true" className="text-sm font-semibold text-accion-tinta group-hover:underline">
                        {t("abrir")} →
                      </span>
                      {conTutorial.has(h.id) && (
                        <Link
                          href={`/panel/herramientas/${h.id}`}
                          className="relative z-10 inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-1 text-sm font-semibold text-teal-800 ring-1 ring-teal-200 transition-colors hover:bg-teal-100"
                        >
                          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
                            <circle cx="12" cy="12" r="10" />
                            <path d="m10 8 6 4-6 4z" />
                          </svg>
                          {t("comoSeUsa")}
                        </Link>
                      )}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
