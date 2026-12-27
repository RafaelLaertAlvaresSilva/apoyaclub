"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Abrir la portada de una guía en grande para leerla.
 *
 * Muchas portadas son infografías apaisadas con letra pequeña (Rafael,
 * 20/12/2026). La foto ampliable de los clubes (`FotoAmpliable`) la
 * encaja entera en la pantalla, que en un móvil en vertical vuelve a
 * ser una tira estrecha. Aquí, en el móvil, la imagen se abre más ancha
 * que la pantalla y se recorre deslizando; en el ordenador cabe entera.
 *
 * `<dialog>` por lo mismo que en `FotoAmpliable`: Escape, foco atrapado
 * y la página de detrás fuera del lector de pantalla. La imagen grande
 * no se descarga hasta que alguien la abre.
 */
export function PortadaAmpliable({
  src,
  alt,
  textos,
}: {
  src: string;
  alt: string;
  textos: { ampliarImagen: string; cerrarImagen: string; deslizaImagen: string };
}) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [abierta, setAbierta] = useState(false);

  useEffect(() => {
    if (!abierta) return;
    const anterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = anterior;
    };
  }, [abierta]);

  const abrir = () => {
    setAbierta(true);
    dialogo.current?.showModal();
  };
  const cerrar = () => dialogo.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={abrir}
        aria-label={textos.ampliarImagen}
        className="absolute inset-0 z-10 flex cursor-zoom-in items-end justify-end p-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-sobre-color"
      >
        <span className="pointer-events-none inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-xs font-medium text-sobre-color backdrop-blur-sm">
          <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="h-3.5 w-3.5">
            <path d="M3 3h5v2H5v3H3V3Zm9 0h5v5h-2V5h-3V3ZM3 12h2v3h3v2H3v-5Zm12 0h2v5h-5v-2h3v-3Z" />
          </svg>
          {textos.ampliarImagen}
        </span>
      </button>

      <dialog
        ref={dialogo}
        onClose={() => setAbierta(false)}
        onClick={(evento) => {
          if (evento.target === dialogo.current) cerrar();
        }}
        className="m-0 h-full max-h-none w-full max-w-none bg-black/95 p-0 backdrop:bg-black/95"
      >
        {abierta && (
          <div className="relative flex h-full w-full flex-col">
            <div className="flex items-center justify-between gap-3 px-4 py-3 text-sm text-sobre-color">
              <span className="sm:hidden">{textos.deslizaImagen}</span>
              <span className="hidden sm:inline" />
              <button
                type="button"
                onClick={cerrar}
                aria-label={textos.cerrarImagen}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 text-sobre-color hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-sobre-color"
              >
                <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="h-5 w-5">
                  <path d="M6.3 4.9 4.9 6.3 8.6 10l-3.7 3.7 1.4 1.4L10 11.4l3.7 3.7 1.4-1.4L11.4 10l3.7-3.7-1.4-1.4L10 8.6 6.3 4.9Z" />
                </svg>
              </button>
            </div>
            {/* En el móvil, más ancha que la pantalla para que se lea, con
                desplazamiento; desde tablet, entera y centrada. */}
            <div className="flex min-h-0 flex-1 items-center overflow-auto sm:justify-center sm:p-6">
              {/* eslint-disable-next-line @next/next/no-img-element -- se
                  necesita el tamaño natural y el desplazamiento, que
                  `next/image` con `fill` no permite. */}
              <img
                src={src}
                alt={alt}
                className="h-auto w-[230vw] max-w-none sm:max-h-full sm:w-auto sm:max-w-full"
              />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
