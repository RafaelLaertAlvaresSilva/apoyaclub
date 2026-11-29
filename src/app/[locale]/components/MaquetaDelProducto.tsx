import { getTranslations } from "next-intl/server";
import { PantallasQueCambian } from "./PantallasQueCambian";

/** Los deportes que van pasando por las pantallas, en este orden. Sus
 * capturas están en `public/heroe/`, sacadas de las páginas de ejemplo
 * (/ejemplo/<deporte>) sin la franja amarilla de «ejemplo» de arriba. */
const DEPORTES = ["futbol", "voleibol", "baloncesto", "rugby", "balonmano", "futbolSala"];

/**
 * Lo que se ve a la derecha del titular de la portada: páginas de clubes
 * en un portátil y en un móvil, que van pasando de un deporte a otro.
 *
 * Antes aquí iba el vídeo vertical. Un amigo de Rafael, gestor de un club
 * de balonmano, le dijo (28/11/2026) que la portada parecía «para
 * amateurs», y lo que más pesaba era eso: un vídeo con un título grande y
 * botones de play arriba del todo se lee como un anuncio de Instagram.
 * Las plataformas serias enseñan ahí el producto. El vídeo no se ha
 * quitado: baja a su propia sección, justo debajo.
 *
 * Rafael pidió además que no fuera de un solo deporte: por eso las
 * pantallas van cambiando, y el móvil enseña a la vez otro deporte que el
 * portátil. El pie dice que son clubes de ejemplo.
 */
export async function MaquetaDelProducto() {
  const t = await getTranslations("home.hero.maqueta");

  return (
    <figure className="relative mx-auto w-full max-w-xl pb-10 lg:pb-14" role="img" aria-label={t("alt")}>
      {/* El portátil, dibujado igual que en «Cómo funciona». */}
      <div className="rounded-2xl bg-brand-navy p-2 pb-2.5 shadow-2xl shadow-brand-navy/35 sm:p-2.5 sm:pb-3">
        <PantallasQueCambian
          imagenes={DEPORTES.map((d) => `/heroe/${d}-ordenador.webp`)}
          ancho={1280}
          alto={720}
          sizes="(min-width: 1024px) 36rem, 92vw"
          className="rounded-md bg-white"
        />
      </div>
      <div className="relative -mx-[5%] h-2.5 rounded-b-xl bg-gradient-to-b from-zinc-300 to-zinc-400">
        <span className="absolute left-1/2 top-0 h-1 w-20 -translate-x-1/2 rounded-b-sm bg-zinc-400" />
      </div>

      {/* El móvil, delante y abajo a la derecha, siempre con un deporte
          distinto al del portátil. */}
      <div className="absolute -right-2 bottom-0 w-[26%] min-w-24 overflow-hidden rounded-[1.4rem] border-[5px] border-zinc-900 bg-zinc-900 shadow-2xl shadow-brand-navy/40 sm:-right-4">
        <PantallasQueCambian
          imagenes={DEPORTES.map((d) => `/heroe/${d}-movil.webp`)}
          ancho={390}
          alto={693}
          sizes="10rem"
          desfase={3}
          className="rounded-[1rem] bg-white"
        />
      </div>

      <figcaption className="mt-5 pr-[36%] text-left text-xs text-zinc-500">{t("pie")}</figcaption>
    </figure>
  );
}
