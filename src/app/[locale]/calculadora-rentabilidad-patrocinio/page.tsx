import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { permanentRedirect } from "next/navigation";
import { Header } from "@/components/Header";
import { Link } from "@/i18n/navigation";
import { TEXTOS_RENTABILIDAD, hayRentabilidadEn } from "@/lib/calculadora-rentabilidad-textos";
import { botonPrincipalSegunPlazas } from "../components/AvisoSeisMeses";
import { CalculadoraRentabilidad } from "../components/CalculadoraRentabilidad";

/**
 * Calculadora de rentabilidad para empresas en página propia (Rafael,
 * 30/12/2026): la misma cuenta que en /para-empresas, con su explicación,
 * para que salga en Google cuando un negocio se pregunta si le compensa
 * patrocinar un club. Para las empresas todo es gratis (paga el club), así
 * que el botón principal va a /buscar. En España, Portugal y Brasil; /en
 * va a la de España.
 */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const idioma = hayRentabilidadEn(locale) ? locale : "es";
  const tx = TEXTOS_RENTABILIDAD[idioma];
  return {
    title: { absolute: tx.metaTitulo },
    description: tx.metaDescripcion,
    alternates: { canonical: `/${idioma}/calculadora-rentabilidad-patrocinio` },
  };
}

export default async function CalculadoraRentabilidadPage() {
  const locale = await getLocale();
  if (!hayRentabilidadEn(locale)) permanentRedirect("/es/calculadora-rentabilidad-patrocinio");
  const tx = TEXTOS_RENTABILIDAD[locale];
  const campana = (await botonPrincipalSegunPlazas()).piloto;

  return (
    <div className="flex flex-1 flex-col bg-zinc-50">
      <Header />
      <main id="contenido" className="flex-1">
        <section className="border-b border-zinc-200 bg-gradient-to-b from-white to-zinc-50 px-4 pb-10 pt-12 text-center sm:px-6 sm:pt-16">
          <div className="mx-auto max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-500 to-teal-600 px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-sobre-color shadow-md shadow-teal-600/20">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <rect x="4" y="2" width="16" height="20" rx="2" />
                <path d="M8 6h8M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h4" />
              </svg>
              {tx.etiqueta}
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-titular sm:text-5xl">{tx.titulo}</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-zinc-700">{tx.entradilla}</p>
            <p className="mt-3 text-sm font-medium text-accion-tinta">{tx.gratis}</p>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <CalculadoraRentabilidad enPagina />
        </div>

        <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-10 sm:px-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6">
            <h2 className="text-xl font-bold text-titular">{tx.ejemploTitulo}</h2>
            <ol className="mt-4 list-decimal space-y-3 pl-5 leading-relaxed text-zinc-700">
              {tx.ejemplo.map((linea) => (
                <li key={linea}>{linea}</li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-zinc-500">{tx.ejemploNota}</p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-6">
            <h2 className="text-xl font-bold text-titular">{tx.fueraTitulo}</h2>
            <dl className="mt-4 space-y-4">
              {tx.fuera.map((f) => (
                <div key={f.titulo}>
                  <dt className="font-semibold text-titular">{f.titulo}</dt>
                  <dd className="mt-1 leading-relaxed text-zinc-700">{f.texto}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
          <h2 className="text-2xl font-extrabold tracking-tight text-titular">{tx.contarTitulo}</h2>
          <p className="mt-2 text-zinc-600">{tx.contarTexto}</p>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {tx.contar.map((c, i) => (
              <div key={c.titulo} className="rounded-2xl border border-zinc-200 bg-white p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-50 text-sm font-bold text-accion-tinta">
                  {i + 1}
                </span>
                <p className="mt-3 font-bold text-titular">{c.titulo}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{c.texto}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-14 sm:px-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6">
            <h2 className="text-xl font-bold text-titular">{tx.sigueLeyendo}</h2>
            <ul className="mt-4 space-y-2">
              {tx.enlaces.map((e) => (
                <li key={e.href}>
                  <Link href={e.href} className="flex min-h-11 items-center font-semibold text-accion-tinta hover:underline">
                    {e.texto} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-teal-200 bg-teal-50 p-6">
            <h2 className="text-xl font-bold text-titular">{tx.clubTitulo}</h2>
            <p className="mt-3 leading-relaxed text-zinc-700">{tx.clubTexto}</p>
            {/* Los 6 meses solo mientras queden plazas; después, el mes de siempre. */}
            <Link
              href={campana ? "/6mesesgratis?a=RENTA" : "/registro-club"}
              className="mt-5 inline-flex min-h-11 items-center rounded-full bg-brand-navy px-6 font-bold text-sobre-color hover:bg-brand-navy-dark"
            >
              {tx.clubBoton(campana)}
            </Link>
          </div>
        </section>

        <section className="bg-brand-navy-dark px-4 py-16 text-center text-sobre-color sm:px-6">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight">{tx.ctaTitulo}</h2>
            <p className="mt-4 text-lg leading-relaxed text-sobre-color/75">{tx.ctaTexto}</p>
            <Link
              href="/buscar"
              className="mt-8 inline-flex min-h-12 items-center rounded-full bg-accion px-8 text-lg font-bold text-sobre-color hover:bg-accion-fuerte"
            >
              {tx.ctaBoton}
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
