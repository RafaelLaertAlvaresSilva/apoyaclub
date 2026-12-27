import { getLocale } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { NOMBRE_CATEGORIA, guiaPorSlug, hayGuiasEn, minutosDeLectura, type Guia } from "@/lib/guias";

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

const EN_PORTADA = [
  "como-conseguir-patrocinadores-para-un-club-deportivo",
  "como-hacer-un-dossier-de-patrocinio-deportivo",
  "patrocinio-para-clubes-de-voleibol",
];

/**
 * «Aprende a conseguir patrocinio»: tres guías en la portada (Rafael,
 * 18/12/2026, tras ver en Search Console que las búsquedas grandes
 * —«conseguir patrocinio deportivo»— salían más allá del puesto 70).
 * Enlazarlas desde la portada les da peso ante Google y lleva a quien
 * llega a la web a lo más útil. Solo en español: las guías aún no están
 * traducidas.
 */
export async function SeccionGuias() {
  // De momento solo en la portada en español: las guías de Brasil son
  // otras y esta sección enseña tres concretas de España.
  if ((await getLocale()) !== "es" || !hayGuiasEn("es")) return null;
  const guias = EN_PORTADA.map((slug) => guiaPorSlug(slug)).filter((g): g is Guia => g !== undefined);
  if (guias.length === 0) return null;

  return (
    <section id="guias" className="scroll-mt-32 bg-white px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-accion-tinta">Guías gratis</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-titular sm:text-4xl">
            Aprende a conseguir patrocinio deportivo
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-zinc-600">
            Paso a paso, con ejemplos de correos y dossieres para copiar. Úsalas aunque no tengas cuenta.
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {guias.map((guia, i) => {
            const icono = ICONOS[i % ICONOS.length];
            return (
              <Link
                key={guia.slug}
                href={`/guias/${guia.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-lg"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-zinc-100">
                  <Image
                    src={icono.foto}
                    alt={icono.alt}
                    fill
                    sizes="(min-width: 768px) 22rem, 100vw"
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
                  {NOMBRE_CATEGORIA[guia.categoria]} · {minutosDeLectura(guia)} min
                </p>
                <h3 className="mt-2 text-lg font-extrabold leading-snug text-titular group-hover:text-accion-tinta">{guia.titulo}</h3>
                <p className="mt-3 line-clamp-3 text-[0.95rem] leading-relaxed text-zinc-600">{guia.descripcion}</p>
                <span className="mt-auto pt-5 font-semibold text-accion-tinta">Leer la guía →</span>
                </div>
              </Link>
            );
          })}
        </div>
        <p className="mt-10 text-center">
          <Link href="/guias" className="font-semibold text-accion-tinta hover:underline">
            Ver todas las guías →
          </Link>
        </p>
      </div>
    </section>
  );
}
