import { getLocale } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { TEXTOS_GUIAS, guiaPorSlug, hayGuiasEn, minutosDeLectura, type Guia, type IdiomaDeGuia } from "@/lib/guias";
import { TEXTOS_CALCULADORA } from "@/lib/calculadora-textos";

/** Las guías que se enseñan en la portada: la principal primero. */
/** Cuadrado de color con un icono de línea para cada guía: sin fotos,
 * porque las portadas ya salen en la guía y en el índice y Rafael no
 * quiere ver la misma imagen repetida (18/12/2026). Llevan fotos propias,
 * que no salen en ninguna otra parte de la web. */
const ICONOS: { color: string; trazo: string; foto: string; alt: string }[] = [
  {
    color: "bg-teal-600",
    trazo: "M3 17l6-6 4 4 8-8M15 7h6v6",
    foto: "/portada-guias/camisetas-patrocinadores.webp",
    alt: "Jugadores abrazados de espaldas, con los logos de sus patrocinadores en la camiseta",
  },
  {
    color: "bg-orange-500",
    trazo: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6",
    foto: "/portada-guias/dossier-club.webp",
    alt: "Un dossier de patrocinio de un club en el portátil y sus páginas impresas sobre la mesa",
  },
  {
    color: "bg-sky-600",
    trazo: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
    foto: "/portada-guias/bloqueo-voleibol.webp",
    alt: "Un jugador bloquea el balón en la red en un partido de voleibol al aire libre",
  },
];

/** Las guías de la portada de cada país (Portugal y Brasil desde el
 * 28/12/2026). Allí hay dos guías: la tercera tarjeta es la calculadora. */
/** Portugal y Brasil: la foto del dossier lleva texto en español, así
 * que la segunda tarjeta lleva la del apretón de manos (la empresa que
 * dona o patrocina) y la tercera, la calculadora, la de voleibol. */
const ICONOS_PT_BR: typeof ICONOS = [
  ICONOS[0],
  {
    color: "bg-orange-500",
    trazo: "M4 21h16M5 21V10M19 21V10M9 21v-7M15 21v-7M3 10l9-6 9 6",
    foto: "/como-funciona/acuerdo.webp",
    alt: "Un empresario y un representante del club se dan la mano",
  },
  {
    color: "bg-sky-600",
    trazo: "M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01",
    foto: ICONOS[2].foto,
    alt: ICONOS[2].alt,
  },
];

/** España: las tres guías y, cuarta, la calculadora con la foto del
 * apretón de manos (no sale en la portada de España). */
const ICONOS_ES: typeof ICONOS = [...ICONOS, { ...ICONOS_PT_BR[2], foto: "/como-funciona/acuerdo.webp", alt: "Un empresario y un representante del club se dan la mano" }];

const EN_PORTADA: Record<IdiomaDeGuia, string[]> = {
  es: [
    "como-conseguir-patrocinadores-para-un-club-deportivo",
    "como-hacer-un-dossier-de-patrocinio-deportivo",
    "patrocinio-para-clubes-de-voleibol",
  ],
  pt: ["como-conseguir-patrocinio-para-um-clube-desportivo", "mecenato-desportivo-donativos-clubes"],
  br: ["como-conseguir-patrocinio-para-clube-esportivo", "lei-de-incentivo-ao-esporte-para-clubes"],
};

const TEXTOS = {
  es: {
    antetitulo: "Guías gratis",
    titulo: "Aprende a conseguir patrocinio deportivo",
    texto: "Paso a paso, con ejemplos de correos y dossieres para copiar. Úsalas aunque no tengas cuenta.",
    verTodas: "Ver todas las guías →",
    abrirCalculadora: "Abrir la calculadora →",
  },
  pt: {
    antetitulo: "Guias gratuitos",
    titulo: "Aprenda a conseguir patrocínio desportivo",
    texto: "Passo a passo, com exemplos para copiar. Pode usá-los mesmo sem ter conta.",
    verTodas: "Ver todos os guias →",
    abrirCalculadora: "Abrir a calculadora →",
  },
  br: {
    antetitulo: "Guias grátis",
    titulo: "Aprenda a conseguir patrocínio esportivo",
    texto: "Passo a passo, com exemplos para copiar. Use mesmo sem ter conta.",
    verTodas: "Ver todos os guias →",
    abrirCalculadora: "Abrir a calculadora →",
  },
} as const;

/**
 * «Aprende a conseguir patrocinio»: tres guías en la portada (Rafael,
 * 18/12/2026, tras ver en Search Console que las búsquedas grandes
 * —«conseguir patrocinio deportivo»— salían más allá del puesto 70).
 * Enlazarlas desde la portada les da peso ante Google y lleva a quien
 * llega a la web a lo más útil. En Portugal y Brasil, sus dos guías y la
 * calculadora. En inglés no sale: no hay guías.
 */
export async function SeccionGuias() {
  const locale = await getLocale();
  if (!hayGuiasEn(locale)) return null;
  const idioma: IdiomaDeGuia = locale;
  const tx = TEXTOS[idioma];
  const tg = TEXTOS_GUIAS[idioma];
  const guias = EN_PORTADA[idioma].map((slug) => guiaPorSlug(slug, idioma)).filter((g): g is Guia => g !== undefined);
  if (guias.length === 0) return null;

  const tarjetas = guias.map((guia) => ({
    href: `/guias/${guia.slug}`,
    antetitulo: `${tg.categorias[guia.categoria]} · ${minutosDeLectura(guia)} min`,
    titulo: guia.titulo,
    texto: guia.descripcion,
    boton: tg.leerLaGuia,
  }));
  // La calculadora, en los tres países (España desde el 30/12/2026, como
  // cuarta tarjeta: Rafael no la encontraba en la web).
  {
    const calc = TEXTOS_CALCULADORA[idioma];
    tarjetas.push({
      href: "/calculadora-patrocinio",
      antetitulo: calc.etiqueta,
      titulo: calc.titulo,
      texto: calc.entradilla,
      boton: tx.abrirCalculadora,
    });
  }

  return (
    <section id="guias" className="scroll-mt-32 bg-white px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-accion-tinta">{tx.antetitulo}</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-titular sm:text-4xl">
            {tx.titulo}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-zinc-600">
            {tx.texto}
          </p>
        </div>
        <div className={`mt-12 grid gap-5 ${tarjetas.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
          {tarjetas.map((tarjeta, i) => {
            const iconos = idioma === "es" ? ICONOS_ES : ICONOS_PT_BR;
            const icono = iconos[i % iconos.length];
            return (
              <Link
                key={tarjeta.href}
                href={tarjeta.href}
                className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-lg"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-zinc-100">
                  <Image
                    src={icono.foto}
                    alt={icono.alt}
                    fill
                    sizes={tarjetas.length === 4 ? "(min-width: 1024px) 17rem, (min-width: 640px) 50vw, 100vw" : "(min-width: 768px) 22rem, 100vw"}
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="relative flex flex-1 flex-col px-6 pb-6">
                <span className={`-mt-6 flex size-12 items-center justify-center rounded-xl shadow-md ring-4 ring-white ${icono.color}`}>
                  <svg aria-hidden viewBox="0 0 24 24" className="size-6" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d={icono.trazo} />
                  </svg>
                </span>
                <p className="mt-5 text-xs font-bold uppercase tracking-wider text-accion-tinta">
                  {tarjeta.antetitulo}
                </p>
                <h3 className="mt-2 text-lg font-extrabold leading-snug text-titular group-hover:text-accion-tinta">{tarjeta.titulo}</h3>
                <p className="mt-3 line-clamp-3 text-[0.95rem] leading-relaxed text-zinc-600">{tarjeta.texto}</p>
                <span className="mt-auto pt-5 font-semibold text-accion-tinta">{tarjeta.boton}</span>
                </div>
              </Link>
            );
          })}
        </div>
        <p className="mt-10 text-center">
          <Link href="/guias" className="font-semibold text-accion-tinta hover:underline">
            {tx.verTodas}
          </Link>
        </p>
      </div>
    </section>
  );
}
