import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { permanentRedirect } from "next/navigation";
import { Header } from "@/components/Header";
import { Link } from "@/i18n/navigation";
import { DEPORTES } from "@/lib/deportes";
import { textosDeLaIdea, type CategoriaIdea } from "@/lib/catalogo-ideas";
import { categoriasParaDeporte, cincoIdeas, esDeporteDelGenerador, mezclaDeLaVisita } from "@/lib/generador-ideas";
import { TEXTOS_GENERADOR, hayGeneradorEn } from "@/lib/generador-ideas-textos";
import { botonPrincipalSegunPlazas } from "../components/AvisoSeisMeses";

/**
 * Generador de ideas de patrocinio (Rafael, 30/12/2026): herramienta
 * gratuita y sin cuenta, como la calculadora, para atraer clubes desde
 * Google. En España, Portugal y Brasil; /en va a la de España.
 *
 * Un formulario normal (GET): la elección va en la dirección y la página
 * se genera en el servidor. Sin JavaScript extra y con un enlace para
 * cada búsqueda.
 *
 * Solo cinco ideas cada vez, mezcladas (Rafael, 30/12/2026: «que no todo
 * sea gratis»): las más de 100, adaptadas al club, son de dentro.
 */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const idioma = hayGeneradorEn(locale) ? locale : "es";
  const tx = TEXTOS_GENERADOR[idioma];
  return {
    title: { absolute: tx.metaTitulo },
    description: tx.metaDescripcion,
    // Una sola dirección para Google, sin las de cada búsqueda.
    alternates: { canonical: `/${idioma}/generador-ideas-patrocinio` },
  };
}

type Busqueda = { deporte?: string; tipo?: string; mezcla?: string };

export default async function GeneradorDeIdeasPage({ searchParams }: { searchParams: Promise<Busqueda> }) {
  const locale = await getLocale();
  if (!hayGeneradorEn(locale)) permanentRedirect("/es/generador-ideas-patrocinio");
  const idioma = locale;
  const tx = TEXTOS_GENERADOR[idioma];
  const tIdeas = await getTranslations("ideas");
  const tDeporte = await getTranslations("common.etiquetas.deporte");
  const tCategoria = await getTranslations("home.categoriasIdea");
  const campana = (await botonPrincipalSegunPlazas()).piloto;

  const busqueda = await searchParams;
  const deporte = esDeporteDelGenerador(busqueda.deporte) ? busqueda.deporte : null;
  const categorias = categoriasParaDeporte(deporte);
  const tipo: CategoriaIdea | "todas" = categorias.includes(busqueda.tipo as CategoriaIdea) ? (busqueda.tipo as CategoriaIdea) : "todas";
  // Sin mezcla en la dirección, una al azar: cada visita ve otras cinco.
  const mezcla = mezclaDeLaVisita(busqueda.mezcla);
  const siguiente = (mezcla % 999) + 1;

  const visibles = cincoIdeas(deporte, tipo, mezcla);
  const nombreDeporte = deporte ? tDeporte(deporte) : null;
  const deportesOrdenados = [...DEPORTES].sort((a, b) => tDeporte(a.clave).localeCompare(tDeporte(b.clave), idioma === "es" ? "es" : "pt"));

  const enlace = (cambios: Partial<Record<keyof Busqueda, string | null>>) => {
    const p = new URLSearchParams();
    const valores: Busqueda = { deporte: deporte ?? undefined, tipo: tipo === "todas" ? undefined : tipo, mezcla: String(mezcla) };
    for (const [clave, valor] of Object.entries({ ...valores, ...cambios })) if (valor) p.set(clave, valor);
    const q = p.toString();
    return `/generador-ideas-patrocinio${q ? `?${q}` : ""}`;
  };
  const guiaDeporte = deporte ? tx.guiasDeDeporte[deporte] : undefined;

  return (
    <div className="flex flex-1 flex-col bg-zinc-50">
      <Header />
      <main id="contenido" className="flex-1">
        <section className="border-b border-zinc-200 bg-gradient-to-b from-white to-zinc-50 px-4 pb-10 pt-12 text-center sm:px-6 sm:pt-16">
          <div className="mx-auto max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-500 to-teal-600 px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-sobre-color shadow-md shadow-teal-600/20">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V17h6v-.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z" />
              </svg>
              {tx.etiqueta}
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-titular sm:text-5xl">{tx.titulo}</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-zinc-700">{tx.entradilla}</p>
            <p className="mt-3 text-sm font-medium text-accion-tinta">{tx.gratis}</p>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <form method="get" className="grid gap-4 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:grid-cols-[1fr_1fr_auto] sm:items-end">
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-zinc-700">{tx.deporte}</span>
              <select name="deporte" defaultValue={deporte ?? ""} className="h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 text-zinc-900">
                <option value="">{tx.elegirDeporte}</option>
                {deportesOrdenados.map((d) => (
                  <option key={d.clave} value={d.clave}>
                    {tDeporte(d.clave)}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-zinc-700">{tx.tipo}</span>
              <select name="tipo" defaultValue={tipo === "todas" ? "" : tipo} className="h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 text-zinc-900">
                <option value="">{tx.todas}</option>
                {categorias.map((categoria) => (
                  <option key={categoria} value={categoria}>
                    {tCategoria(`${categoria}.etiqueta`)}
                  </option>
                ))}
              </select>
            </label>
            <button type="submit" className="h-11 rounded-lg bg-accion px-6 font-bold text-sobre-color hover:bg-accion-fuerte">
              {tx.generar}
            </button>
          </form>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-extrabold text-titular">{tx.resultado(visibles.length, nombreDeporte)}</h2>
            <Link
              href={enlace({ mezcla: String(siguiente) })}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 text-sm font-semibold text-zinc-800 hover:bg-zinc-100"
              scroll={false}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />
              </svg>
              {tx.otras}
            </Link>
          </div>

          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibles.map((idea) => {
              const textos = textosDeLaIdea(idea, tIdeas);
              return (
                <li key={idea.id} className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-wider text-accion-tinta">{tCategoria(`${idea.categoria}.etiqueta`)}</p>
                  <h3 className="mt-2 text-lg font-extrabold leading-snug text-titular">{textos.titulo}</h3>
                  <p className="mt-2 leading-relaxed text-zinc-700">{textos.queEs}</p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    <span className="font-semibold text-zinc-800">{tx.queRecibe}</span> {textos.queRecibe}
                  </p>
                  <p className="mt-auto pt-3 text-sm text-zinc-500">
                    <span className="font-semibold">{tx.duracion}</span> {textos.duracion}
                  </p>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 rounded-2xl border border-teal-200 bg-teal-50 p-5 text-center">
            <p className="mx-auto max-w-3xl leading-relaxed text-zinc-800">{tx.enApoyaClub}</p>
            <Link
              href={campana ? "/6mesesgratis?a=IDEAS" : "/registro-club"}
              className="mt-4 inline-flex min-h-11 items-center rounded-full bg-accion px-6 font-bold text-sobre-color hover:bg-accion-fuerte"
            >
              {tx.ctaBoton(campana)}
            </Link>
          </div>

          <p className="mt-8 text-center text-sm text-zinc-600">{tx.nota}</p>
        </div>

        <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6">
            <h2 className="text-xl font-bold text-titular">{tx.herramientas}</h2>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/calculadora-patrocinio" className="flex min-h-11 items-center font-semibold text-accion-tinta hover:underline">
                  {tx.calculadora} →
                </Link>
              </li>
              <li>
                <Link href={tx.guiaIdeas.href} className="flex min-h-11 items-center font-semibold text-accion-tinta hover:underline">
                  {tx.guiaIdeas.texto} →
                </Link>
              </li>
              {guiaDeporte && nombreDeporte && (
                <li>
                  <Link href={guiaDeporte} className="flex min-h-11 items-center font-semibold text-accion-tinta hover:underline">
                    {tx.guiaDeDeporte(nombreDeporte)} →
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </section>

        <section className="bg-brand-navy-dark px-4 py-16 text-center text-sobre-color sm:px-6">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight">{tx.ctaTitulo}</h2>
            <p className="mt-4 text-lg leading-relaxed text-sobre-color/75">{tx.ctaTexto}</p>
            <Link
              href={campana ? "/6mesesgratis?a=IDEAS" : "/registro-club"}
              className="mt-8 inline-flex min-h-12 items-center rounded-full bg-accion px-8 text-lg font-bold text-sobre-color hover:bg-accion-fuerte"
            >
              {tx.ctaBoton(campana)}
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
