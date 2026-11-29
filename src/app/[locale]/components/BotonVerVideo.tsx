"use client";

import { EVENTO_VER_VIDEO } from "./VideoDeLaPortada";

/**
 * «Ver vídeo (30 segundos)»: pone el vídeo de presentación desde el
 * principio y con sonido (ver `VideoDeLaPortada`). Un clic de la persona
 * es lo único que deja a un navegador poner sonido, así que aquí sí se
 * puede.
 */
export function BotonVerVideo({ texto }: { texto: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(EVENTO_VER_VIDEO))}
      className="group mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-brand-teal-dark to-[#0f766e] py-2.5 pl-2.5 pr-6 text-base font-bold text-sobre-color shadow-lg shadow-brand-teal/30 transition duration-300 hover:-translate-y-0.5 hover:from-brand-navy hover:to-brand-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accion-tinta sm:text-lg"
    >
      <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-full bg-white text-accion-tinta">
        <svg viewBox="0 0 24 24" className="ml-0.5 size-5" fill="currentColor">
          <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
        </svg>
      </span>
      {texto}
      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
        →
      </span>
    </button>
  );
}
