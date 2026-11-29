import { getTranslations } from "next-intl/server";
import { BotonVerVideo } from "./BotonVerVideo";
import { TituloConResalte } from "./secciones";

/**
 * El texto de la sección del vídeo de presentación de la portada.
 *
 * El vídeo antes iba arriba, al lado del titular (ver
 * `MaquetaDelProducto`). Rafael quiso no quitarlo, porque cuenta en medio
 * minuto lo primero que hay que saber, pero sí bajarlo a su propia
 * sección: aquí se ve como lo que es, una explicación para quien quiere
 * saber más, y no como un anuncio.
 *
 * El 29/11/2026 Rafael pasó un boceto de esta sección: etiqueta con un
 * play, «medio minuto» subrayado, cada punto con su icono y una línea en
 * negrita más otra normal, un cuarto punto y un botón para ver el vídeo.
 * Después pidió que los cuatro puntos fueran distintos de los de arriba.
 *
 * El reproductor lo pone la propia portada (`page.tsx`), al lado de este
 * texto, igual que en Para clubes y Para empresas.
 */
export async function TextoDelVideo() {
  const t = await getTranslations("home.presentacionEnVideo");
  const puntos = t.raw("puntos") as { titulo: string; detalle: string }[];

  return (
    <div className="text-center lg:text-left">
      <p className="inline-flex items-center gap-2 rounded-full bg-brand-teal-light px-3 py-1 text-xs font-bold uppercase tracking-wider text-accion-tinta">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-3.5" fill="currentColor">
          <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
        </svg>
        {t("eyebrow")}
      </p>
      <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-titular sm:text-4xl">
        <TituloConResalte texto={t("titulo")} resalta={t("resalta")} />
      </h2>
      <p className="mx-auto mt-6 max-w-xl leading-relaxed text-zinc-600 lg:mx-0">{t("texto")}</p>
      <ul className="mx-auto mt-7 grid max-w-md gap-4 text-left lg:mx-0">
        {puntos.map((punto, i) => (
          <li key={punto.titulo} className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="flex size-10 flex-none items-center justify-center rounded-xl bg-brand-teal-light text-accion-tinta"
            >
              {ICONOS[i % ICONOS.length]}
            </span>
            <span className="leading-snug">
              <span className="block font-bold text-titular">{punto.titulo}</span>
              <span className="block text-sm text-zinc-600">{punto.detalle}</span>
            </span>
          </li>
        ))}
      </ul>
      <BotonVerVideo texto={t("boton")} />
    </div>
  );
}

/**
 * El fondo de la sección del vídeo. Rafael la veía «tan blanca» al
 * bajar de la cabecera (29/11/2026): un degradado verde muy suave hacia
 * la derecha, un halo detrás del móvil, una rejilla de puntos y una
 * cinta verde como las de la cabecera. Todo detrás del texto.
 */
export function FondoDelVideo() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      {/* Rejilla de puntos, que se apaga hacia la izquierda. */}
      <div
        className="absolute inset-0 text-brand-teal-dark/15"
        style={{
          backgroundImage: "radial-gradient(currentColor 1.2px, transparent 1.2px)",
          backgroundSize: "22px 22px",
          maskImage: "linear-gradient(90deg, transparent 15%, #000 70%)",
          WebkitMaskImage: "linear-gradient(90deg, transparent 15%, #000 70%)",
        }}
      />
      {/* Halo detrás del móvil. */}
      <div className="absolute left-1/2 top-1/2 size-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-teal/25 blur-3xl lg:left-[72%]" />
      {/* Cinta abajo a la izquierda. */}
      <svg viewBox="0 0 400 200" className="absolute -bottom-6 -left-10 hidden h-44 w-96 sm:block" fill="none">
        <path d="M-10 190C90 120 220 110 410 150" stroke="currentColor" strokeWidth="26" strokeLinecap="round" className="text-brand-teal/20" />
        <path d="M-10 160C100 100 230 90 410 120" stroke="currentColor" strokeWidth="4" strokeLinecap="round" className="text-brand-teal-dark/25" />
      </svg>
    </div>
  );
}

/** Porcentaje, sobre, regalo y ojo, en el orden de los puntos. Son
 * cosas que no salen ya en la cabecera de la portada (ideas, empresas,
 * tareas, dossier): Rafael pidió que esta sección no las repitiera. */
const ICONOS = [
  <svg key="comision" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 5 5 19" />
    <circle cx="7" cy="7" r="2.5" />
    <circle cx="17" cy="17" r="2.5" />
  </svg>,
  <svg key="correo" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>,
  <svg key="no-solo-dinero" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="8" width="18" height="4" rx="1" />
    <path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5" />
  </svg>,
  <svg key="visitas" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
    <circle cx="12" cy="12" r="3" />
  </svg>,
];
