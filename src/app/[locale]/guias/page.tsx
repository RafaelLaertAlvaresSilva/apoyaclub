import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { permanentRedirect } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { Header } from "@/components/Header";
import { GUIAS, NOMBRE_CATEGORIA, hayGuiasEn, type CategoriaDeGuia } from "@/lib/guias";
import Image from "next/image";
import { TarjetaDeGuia } from "./components/TarjetaDeGuia";
import { botonPrincipalSegunPlazas } from "../components/AvisoSeisMeses";

/**
 * El índice de las guías: la más reciente en grande y el resto por tema.
 *
 * "Próximamente" enseña los temas que vienen, para que quien llega vea
 * que la sección está viva y tenga un motivo para volver. Cuando una
 * guía se publica, se quita de esa lista.
 */
export const metadata: Metadata = {
  title: { absolute: "Guías de patrocinio deportivo para clubes y empresas | ApoyaClub" },
  description:
    "Guías prácticas para conseguir patrocinadores para tu club deportivo y para que las empresas patrocinen al club de su zona: pasos, ejemplos, ideas y errores que evitar.",
  // Con un tema elegido es la misma página filtrada: para Google, la de todas.
  alternates: { canonical: "/es/guias" },
};

/** Guías anunciadas que aún no están escritas. Vacía cuando no hay ninguna. */
const PROXIMAMENTE: { categoria: CategoriaDeGuia; titulo: string }[] = [];

/**
 * Los botones de la cabecera filtran las guías por tema (Rafael,
 * 18/12/2026). Son enlaces normales (`?tema=clubes`), así que funcionan
 * sin JavaScript y se pueden compartir. Si un tema aún no tiene guías,
 * se enseña lo que viene de ese tema en vez de una página vacía.
 */
const FILTROS: { tema: CategoriaDeGuia | null; texto: string; icono: string; color: string }[] = [
  {
    tema: null,
    texto: "Todas las guías",
    icono: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20",
    color: "text-brand-navy",
  },
  {
    tema: "clubes",
    texto: "Para clubes",
    icono: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
    color: "text-teal-600",
  },
  {
    tema: "empresas",
    texto: "Para empresas",
    icono: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18zM6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2M10 6h4M10 10h4M10 14h4M10 18h4",
    color: "text-blue-700",
  },
  {
    tema: "ideas",
    texto: "Ideas de patrocinio",
    icono: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5M9 18h6M10 22h4",
    color: "text-violet-600",
  },
];

function esTema(valor: string | undefined): valor is CategoriaDeGuia {
  return valor === "clubes" || valor === "empresas" || valor === "ideas";
}

export default async function IndiceDeGuias({ searchParams }: { searchParams: Promise<{ tema?: string }> }) {
  const campana = (await botonPrincipalSegunPlazas()).piloto;
  const locale = await getLocale();
  if (!hayGuiasEn(locale)) permanentRedirect("/es/guias");

  const { tema: temaPedido } = await searchParams;
  const tema = esTema(temaPedido) ? temaPedido : null;
  const guias = tema ? GUIAS.filter((g) => g.categoria === tema) : GUIAS;
  const [destacada, ...resto] = guias;
  const proximamente = tema ? PROXIMAMENTE.filter((p) => p.categoria === tema) : PROXIMAMENTE;

  return (
    <div className="flex flex-1 flex-col bg-zinc-50">
      <Header />

      <main id="contenido" className="flex-1">
        <section className="relative overflow-hidden border-b border-zinc-200 bg-gradient-to-b from-white to-zinc-50 px-4 pb-14 pt-12 sm:px-6 sm:pb-16 sm:pt-16">
          {/* Fondo propio (Rafael, 18/12/2026): el material de varios deportes
              está en las esquinas de abajo, así que la foto se ancla abajo y
              el velo blanco aprieta solo en el centro, donde va el texto. */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <Image src="/fondo-guias.webp" alt="" fill priority sizes="100vw" className="object-cover object-bottom" />
            <div className="absolute inset-0 bg-white/55 sm:bg-[radial-gradient(ellipse_48%_62%_at_50%_44%,rgba(255,255,255,0.93),rgba(255,255,255,0.75)_55%,rgba(255,255,255,0.1)_100%)]" />
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-b from-transparent to-zinc-50/70" />
          </div>
          <div className="relative mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-500 to-teal-600 px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-sobre-color shadow-md shadow-teal-600/20">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z" />
              </svg>
              Guías de ApoyaClub
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-titular sm:text-6xl">
              Patrocinio deportivo, explicado{" "}
              <span className="relative mt-2 inline-block px-4 py-1 sm:px-6">
                <span aria-hidden="true" className="absolute inset-0 -skew-x-6 -rotate-1 rounded-lg bg-gradient-to-r from-teal-500 to-teal-400 shadow-lg shadow-teal-500/25" />
                <span className="relative italic text-sobre-color">paso a paso</span>
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-700">
              Guías prácticas para que los clubes consigan y cuiden a sus patrocinadores, y para que las empresas
              descubran lo que el club de su zona puede hacer por ellas. Con ejemplos reales y sin rodeos.
            </p>
            <nav aria-label="Temas de las guías" className="mt-8 flex flex-wrap justify-center gap-3">
              {FILTROS.map((f) => {
                const activo = f.tema === tema;
                return (
                  <Link
                    key={f.texto}
                    href={f.tema ? `/guias?tema=${f.tema}` : "/guias"}
                    scroll={false}
                    aria-current={activo ? "page" : undefined}
                    className={`inline-flex min-h-12 items-center gap-2.5 rounded-full border-2 px-5 text-sm font-bold shadow-sm transition-colors sm:text-base ${
                      activo
                        ? "border-brand-navy bg-brand-navy text-sobre-color"
                        : "border-zinc-200 bg-white/90 text-titular hover:border-teal-500"
                    }`}
                  >
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`h-5 w-5 ${activo ? "text-teal-300" : f.color}`}>
                      <path d={f.icono} />
                    </svg>
                    {f.texto}
                  </Link>
                );
              })}
            </nav>
          </div>
        </section>

        <section className="px-4 py-14 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-6xl">
            {tema && (
              <h2 className="mb-6 text-2xl font-extrabold tracking-tight text-titular">
                {NOMBRE_CATEGORIA[tema]}
                {guias.length > 0 && (
                  <span className="ml-2 text-base font-semibold text-zinc-500">
                    {guias.length === 1 ? "1 guía" : `${guias.length} guías`}
                  </span>
                )}
              </h2>
            )}
            {!destacada && (
              <p className="rounded-2xl border border-zinc-200 bg-white p-6 text-zinc-700">
                Estamos preparando las primeras guías de este tema. Abajo tienes las que vienen.{" "}
                <Link href="/guias" scroll={false} className="font-semibold text-accion-tinta underline underline-offset-2">
                  Ver todas las guías
                </Link>
              </p>
            )}
            {destacada && <TarjetaDeGuia guia={destacada} destacada />}

            {resto.length > 0 && (
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {resto.map((g) => (
                  <TarjetaDeGuia key={g.slug} guia={g} />
                ))}
              </div>
            )}

            {proximamente.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl font-extrabold tracking-tight text-titular">Próximamente</h2>
              <p className="mt-2 text-zinc-600">Publicamos una guía nueva cada semana.</p>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {proximamente.map((p) => (
                  <li key={p.titulo} className="flex items-start gap-4 rounded-2xl border border-dashed border-zinc-300 bg-white/60 p-5">
                    <span aria-hidden="true" className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-lg">
                      ✍️
                    </span>
                    <span>
                      <span className="block text-xs font-bold uppercase tracking-wider text-zinc-500">
                        {NOMBRE_CATEGORIA[p.categoria]}
                      </span>
                      <span className="mt-1 block font-semibold leading-snug text-zinc-700">{p.titulo}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            )}
          </div>
        </section>

        <section className="bg-brand-navy-dark px-4 py-16 text-center text-sobre-color sm:px-6">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight">¿Llevas un club deportivo?</h2>
            <p className="mt-4 text-lg leading-relaxed text-sobre-color/75">
              ApoyaClub te ayuda a poner en práctica estas guías: página del club, oportunidades de patrocinio, un dossier
              para cada empresa y el seguimiento de cada patrocinador.
            </p>
            {/* Los 6 meses solo mientras queden plazas; después, el mes de siempre. */}
            <Link
              href={campana ? "/6mesesgratis?a=GUIA" : "/registro-club"}
              className="mt-8 inline-flex min-h-12 items-center rounded-full bg-accion px-8 text-lg font-bold text-sobre-color hover:bg-accion-fuerte"
            >
              {campana ? "Empieza con 6 meses gratis" : "Empieza con un mes gratis"}
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
