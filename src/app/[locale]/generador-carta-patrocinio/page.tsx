import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { permanentRedirect } from "next/navigation";
import { Header } from "@/components/Header";
import { Link } from "@/i18n/navigation";
import { DEPORTES } from "@/lib/deportes";
import { hayCartaEn } from "@/lib/generador-carta";
import { TEXTOS_CARTA } from "@/lib/generador-carta-textos";
import { botonPrincipalSegunPlazas } from "../components/AvisoSeisMeses";
import { GeneradorDeCarta } from "./GeneradorDeCarta";

/**
 * Generador de cartas para pedir patrocinio (Rafael, 30/12/2026):
 * gratis y sin cuenta, como la calculadora y el generador de ideas. Da
 * solo el primer correo; los siete modelos, el WhatsApp y el seguimiento
 * son de dentro de ApoyaClub. En España, Portugal y Brasil; /en va a la
 * de España.
 */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const idioma = hayCartaEn(locale) ? locale : "es";
  const tx = TEXTOS_CARTA[idioma];
  return {
    title: { absolute: tx.metaTitulo },
    description: tx.metaDescripcion,
    alternates: { canonical: `/${idioma}/generador-carta-patrocinio` },
  };
}

export default async function GeneradorDeCartaPage() {
  const locale = await getLocale();
  if (!hayCartaEn(locale)) permanentRedirect("/es/generador-carta-patrocinio");
  const idioma = locale;
  const tx = TEXTOS_CARTA[idioma];
  const tDeporte = await getTranslations("common.etiquetas.deporte");
  const campana = (await botonPrincipalSegunPlazas()).piloto;
  const deportes = DEPORTES.map((d) => ({ clave: d.clave, nombre: tDeporte(d.clave) })).sort((a, b) =>
    a.nombre.localeCompare(b.nombre, idioma === "es" ? "es" : "pt"),
  );

  return (
    <div className="flex flex-1 flex-col bg-zinc-50">
      <Header />
      <main id="contenido" className="flex-1">
        <section className="border-b border-zinc-200 bg-gradient-to-b from-white to-zinc-50 px-4 pb-10 pt-12 text-center sm:px-6 sm:pt-16">
          <div className="mx-auto max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-500 to-teal-600 px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-sobre-color shadow-md shadow-teal-600/20">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              {tx.etiqueta}
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-titular sm:text-5xl">{tx.titulo}</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-zinc-700">{tx.entradilla}</p>
            <p className="mt-3 text-sm font-medium text-accion-tinta">{tx.gratis}</p>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <GeneradorDeCarta idioma={idioma} deportes={deportes} />
        </div>

        <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-14 sm:px-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6">
            <h2 className="text-xl font-bold text-titular">{tx.consejosTitulo}</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-zinc-700">
              {tx.consejos.map((consejo) => (
                <li key={consejo}>{consejo}</li>
              ))}
            </ul>
            <h3 className="mt-6 font-bold text-titular">{tx.masAyuda}</h3>
            <ul className="mt-2 space-y-1">
              {[
                { href: tx.guia.href, texto: tx.guia.texto },
                { href: "/generador-ideas-patrocinio", texto: tx.generadorIdeas },
                { href: "/calculadora-patrocinio", texto: tx.calculadora },
              ].map((enlace) => (
                <li key={enlace.href}>
                  <Link href={enlace.href} className="flex min-h-11 items-center font-semibold text-accion-tinta hover:underline">
                    {enlace.texto} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-teal-200 bg-teal-50 p-6">
            <h2 className="text-xl font-bold text-titular">{tx.dentroTitulo}</h2>
            <ul className="mt-4 space-y-3 leading-relaxed text-zinc-800">
              {tx.dentro.map((punto) => (
                <li key={punto} className="flex gap-2">
                  <span aria-hidden="true" className="mt-1 text-teal-700">✓</span>
                  <span>{punto}</span>
                </li>
              ))}
            </ul>
            <Link
              href={campana ? "/6mesesgratis?a=CARTA" : "/registro-club"}
              className="mt-6 inline-flex min-h-11 items-center rounded-full bg-accion px-6 font-bold text-sobre-color hover:bg-accion-fuerte"
            >
              {tx.ctaBoton(campana)}
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
