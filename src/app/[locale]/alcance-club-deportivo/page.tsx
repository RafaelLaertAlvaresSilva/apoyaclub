import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { permanentRedirect } from "next/navigation";
import { Header } from "@/components/Header";
import { Link } from "@/i18n/navigation";
import { ETIQUETA_RED_SOCIAL, cifraLlana } from "@/lib/alcance";
import { REDES, hayDatos, informePublico, leerDatos, type DatosPublicos } from "@/lib/alcance-publico";
import { TEXTOS_ALCANCE, hayAlcancePublicoEn } from "@/lib/alcance-publico-textos";
import { intlLocaleDe } from "@/config/locales";
import { botonPrincipalSegunPlazas } from "../components/AvisoSeisMeses";

/**
 * «¿A cuánta gente llega tu club?» (Rafael, 31/12/2026): herramienta
 * gratuita y sin cuenta, como la calculadora y los generadores. Misma
 * cuenta que el panel (`alcance.ts`). Formulario GET: la cuenta se hace en
 * el servidor y no se guarda nada. En España, Portugal y Brasil; /en va a
 * la de España.
 *
 * Es una muestra (Rafael, 30/12: «que no todo sea gratis»): contar el
 * público partido a partido y que las cifras vayan solas al dossier es de
 * dentro.
 */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const idioma = hayAlcancePublicoEn(locale) ? locale : "es";
  const tx = TEXTOS_ALCANCE[idioma];
  return {
    title: { absolute: tx.metaTitulo },
    description: tx.metaDescripcion,
    // Una sola dirección para Google, sin las de cada cuenta.
    alternates: { canonical: `/${idioma}/alcance-club-deportivo` },
  };
}

type Busqueda = Partial<Record<keyof DatosPublicos, string>>;

const CAMPOS_NUMERO = ["jugadores", "familias", "socios", "publico"] as const;

export default async function AlcanceClubPage({ searchParams }: { searchParams: Promise<Busqueda> }) {
  const locale = await getLocale();
  if (!hayAlcancePublicoEn(locale)) permanentRedirect("/es/alcance-club-deportivo");
  const tx = TEXTOS_ALCANCE[locale];
  const intl = intlLocaleDe(locale);
  const campana = (await botonPrincipalSegunPlazas()).piloto;

  const datos = leerDatos(await searchParams);
  const conDatos = hayDatos(datos);
  const informe = conDatos ? informePublico(datos, await getTranslations("panel.alcance.informe"), intl) : null;

  const campo = (nombre: keyof DatosPublicos, valor: number | null) => (
    <label key={nombre} className="block">
      <span className="text-sm font-semibold text-titular">{tx.campos[nombre].etiqueta}</span>
      <input
        name={nombre}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        defaultValue={valor ?? ""}
        className="mt-1.5 block min-h-11 w-full rounded-xl border border-zinc-300 bg-white px-3 text-base text-titular focus:border-accion focus:outline-none focus:ring-2 focus:ring-accion/30"
      />
      <span className="mt-1 block text-xs text-zinc-500">{tx.campos[nombre].ayuda}</span>
    </label>
  );

  return (
    <div className="flex flex-1 flex-col bg-zinc-50">
      <Header />
      <main id="contenido" className="flex-1">
        <section className="border-b border-zinc-200 bg-gradient-to-b from-white to-zinc-50 px-4 pb-10 pt-12 text-center sm:px-6 sm:pt-16">
          <div className="mx-auto max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-500 to-teal-600 px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-sobre-color shadow-md shadow-teal-600/20">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <circle cx="9" cy="8" r="3" />
                <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
                <circle cx="17" cy="9" r="2.5" />
                <path d="M15.5 14.2A5 5 0 0 1 21 19" />
              </svg>
              {tx.etiqueta}
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-titular sm:text-5xl">{tx.titulo}</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-zinc-700">{tx.entradilla}</p>
            <p className="mt-3 text-sm font-medium text-accion-tinta">{tx.gratis}</p>
          </div>
        </section>

        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <form action="#resultado" method="get" className="h-fit rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              {CAMPOS_NUMERO.map((nombre) => campo(nombre, datos[nombre]))}
              <label className="block">
                <span className="text-sm font-semibold text-titular">{tx.campos.red.etiqueta}</span>
                <select
                  name="red"
                  defaultValue={datos.red}
                  className="mt-1.5 block min-h-11 w-full rounded-xl border border-zinc-300 bg-white px-3 text-base text-titular focus:border-accion focus:outline-none focus:ring-2 focus:ring-accion/30"
                >
                  {REDES.map((red) => (
                    <option key={red} value={red}>
                      {ETIQUETA_RED_SOCIAL[red]}
                    </option>
                  ))}
                </select>
                <span className="mt-1 block text-xs text-zinc-500">{tx.campos.red.ayuda}</span>
              </label>
              {campo("seguidores", datos.seguidores)}
            </div>
            <button
              type="submit"
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-accion px-6 font-bold text-sobre-color hover:bg-accion-fuerte"
            >
              {tx.boton}
            </button>
          </form>

          <section id="resultado" aria-live="polite" className="scroll-mt-28 space-y-6">
            {!informe ? (
              <div className="flex h-full min-h-48 items-center rounded-2xl bg-brand-navy p-8 text-lg leading-relaxed text-sobre-color/85">
                {tx.vacio}
              </div>
            ) : (
              <>
                {informe.frases.length > 0 && (
                <div className="rounded-2xl bg-brand-navy p-6 text-sobre-color sm:p-8">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-teal-300">{tx.frasesTitulo}</h2>
                  <ul className="mt-4 space-y-3">
                    {informe.frases.map((frase) => (
                      <li key={frase} className="text-xl font-bold leading-snug sm:text-2xl">
                        {frase}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-sm text-sobre-color/65">{tx.frasesNota}</p>
                </div>
                )}

                {informe.personasDistintas && (
                  <div className="rounded-2xl border border-teal-200 bg-teal-50 p-6">
                    <h2 className="text-sm font-bold text-accion-tinta">{tx.distintasTitulo}</h2>
                    <p className="mt-1 text-4xl font-extrabold text-titular">
                      {cifraLlana(informe.personasDistintas.valor, intl)}
                    </p>
                    <p className="mt-3 leading-relaxed text-zinc-700">{tx.distintasTexto}</p>
                  </div>
                )}

                {informe.cifras.length > 0 && (
                  <div className="rounded-2xl border border-zinc-200 bg-white p-6">
                    <h2 className="text-lg font-bold text-titular">{tx.cifrasTitulo}</h2>
                    <ul className="mt-4 divide-y divide-zinc-100">
                      {informe.cifras.map(({ cifra, suma, minimo }) => (
                        <li key={cifra.id} className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1 py-3">
                          <span className="text-zinc-700">
                            {cifra.etiqueta}: <strong className="text-titular">{cifraLlana(cifra.valor, intl)}</strong>
                          </span>
                          {suma ? (
                            <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-bold text-accion-tinta">{tx.suma}</span>
                          ) : (
                            <span className="w-full text-sm text-amber-800">{tx.corta(cifraLlana(minimo ?? 0, intl))}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}

            <div className="rounded-2xl border border-zinc-200 bg-white p-6">
              <h2 className="text-lg font-bold text-titular">{tx.dentroTitulo}</h2>
              <ul className="mt-4 space-y-3">
                {tx.dentro.map((linea) => (
                  <li key={linea} className="flex gap-3 leading-relaxed text-zinc-700">
                    <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="mt-1 h-4 w-4 shrink-0 text-accion">
                      <path fillRule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z" clipRule="evenodd" />
                    </svg>
                    <span>{linea}</span>
                  </li>
                ))}
              </ul>
              {/* Los 6 meses solo mientras queden plazas; después, el mes de siempre. */}
              <Link
                href={campana ? "/6mesesgratis?a=ALCANCE" : "/registro-club"}
                className="mt-6 inline-flex min-h-11 items-center rounded-full bg-brand-navy px-6 font-bold text-sobre-color hover:bg-brand-navy-dark"
              >
                {tx.ctaBoton(campana)}
              </Link>
            </div>
          </section>
        </div>

        <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
          <h2 className="text-xl font-bold text-titular">{tx.sigueLeyendo}</h2>
          <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-1">
            {tx.enlaces.map((e) => (
              <li key={e.href}>
                <Link href={e.href} className="flex min-h-11 items-center font-semibold text-accion-tinta hover:underline">
                  {e.texto} →
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
