"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Las imágenes de la pantalla del portátil y del móvil de la portada,
 * que van pasando de un deporte a otro (pedido por Rafael el 28/11/2026:
 * que no parezca una web solo de balonmano).
 *
 * - Cambia cada `cadaMs` con un fundido suave, no de golpe.
 * - Al principio solo se carga la primera imagen; las demás llegan un
 *   momento después, para no frenar la primera pantalla.
 * - Quieto para quien pide menos movimiento, cuando la pestaña no se ve
 *   y cuando la portada no está en pantalla.
 */
export function PantallasQueCambian({
  imagenes,
  ancho,
  alto,
  sizes,
  desfase = 0,
  cadaMs = 2200,
  className,
  rotulos,
  claseRotulo = "",
}: {
  imagenes: string[];
  ancho: number;
  alto: number;
  sizes: string;
  /** Para que el móvil enseñe otro deporte que el portátil a la vez. */
  desfase?: number;
  cadaMs?: number;
  className: string;
  /** Una etiqueta por imagen (o null), que cambia a la vez que ella. */
  rotulos?: (ReactNode | null)[];
  /** Dónde va la etiqueta respecto a la pantalla. */
  claseRotulo?: string;
}) {
  const [actual, setActual] = useState(desfase % imagenes.length);
  const [todas, setTodas] = useState(false);
  const caja = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cargarResto = window.setTimeout(() => setTodas(true), 1200);
    let visible = true;
    const observador = new IntersectionObserver(([entrada]) => {
      visible = entrada.isIntersecting;
    });
    if (caja.current) observador.observe(caja.current);

    const reloj = window.setInterval(() => {
      if (!visible || document.hidden) return;
      setActual((i) => (i + 1) % imagenes.length);
    }, cadaMs);

    return () => {
      window.clearTimeout(cargarResto);
      window.clearInterval(reloj);
      observador.disconnect();
    };
  }, [imagenes.length, cadaMs]);

  const pantalla = (
    <div ref={caja} className={`relative overflow-hidden ${className}`} style={{ aspectRatio: `${ancho} / ${alto}` }}>
      {imagenes.map((src, i) => {
        const primera = i === desfase % imagenes.length;
        if (!primera && !todas) return null;
        return (
          <Image
            key={`${i}-${src}`}
            src={src}
            alt=""
            width={ancho}
            height={alto}
            sizes={sizes}
            priority={primera}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              i === actual ? "opacity-100" : "opacity-0"
            }`}
          />
        );
      })}
    </div>
  );

  if (!rotulos) return pantalla;

  return (
    <div className="relative">
      {pantalla}
      {rotulos.map((rotulo, i) =>
        rotulo ? (
          <div
            key={i}
            aria-hidden={i !== actual}
            className={`pointer-events-none absolute z-10 transition-opacity duration-700 ${claseRotulo} ${
              i === actual ? "opacity-100" : "opacity-0"
            }`}
          >
            {rotulo}
          </div>
        ) : null,
      )}
    </div>
  );
}
