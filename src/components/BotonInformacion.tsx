"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

/**
 * Una (i) pequeña que enseña un texto de ayuda (Rafael, 7/12/2026): para
 * que las explicaciones no ocupen la página y estén a mano igual.
 *
 * - Con ratón: se abre al pasar por encima y se cierra al salir.
 * - En el móvil (no hay "pasar por encima"): se abre y se cierra tocando
 *   la (i); también se cierra tocando fuera.
 * - Con teclado: se abre al llegar con el tabulador y se cierra con Esc.
 *
 * El texto sigue en el HTML (para Google) y los lectores de pantalla lo
 * leen igual por `aria-describedby`. Cerrado va con `hidden`, no solo
 * transparente: si no, el globo invisible ensanchaba la página en el
 * móvil y aparecía una barra de desplazamiento lateral.
 *
 * La (i) es un <span role="button">, no un <button>: así puede ir dentro
 * de la etiqueta de un campo sin quitarle al campo su etiqueta (un
 * <label> se asocia con el primer botón o campo que lleva dentro).
 *
 * El globo va con `position: fixed`, colocado a mano junto a la (i):
 * dentro de una tarjeta con `overflow-hidden` (las cifras del inicio) un
 * globo normal quedaba cortado. Si no cabe debajo, sale encima, y nunca
 * se sale por los lados de la pantalla.
 */
export function BotonInformacion({ texto }: {
  /** Varios textos = varios párrafos en la misma cajita. */
  texto: string | string[];
}) {
  const parrafos = Array.isArray(texto) ? texto : [texto];
  const t = useTranslations("common");
  const id = useId();
  const caja = useRef<HTMLSpanElement>(null);
  const globo = useRef<HTMLSpanElement>(null);
  const boton = useRef<HTMLSpanElement>(null);
  const [posicion, setPosicion] = useState<{ top: number; left: number } | null>(null);
  const [fijo, setFijo] = useState(false);
  const [encima, setEncima] = useState(false);
  const abierto = fijo || encima;

  // Colocar el globo junto a la (i) sin salirse de la pantalla, y
  // seguirla si la página se mueve mientras está abierto.
  useLayoutEffect(() => {
    if (!abierto) return;
    const colocar = () => {
      if (!boton.current || !globo.current) return;
      const margen = 16;
      const ancho = document.documentElement.clientWidth;
      const alto = document.documentElement.clientHeight;
      const icono = boton.current.getBoundingClientRect();
      const { width, height } = globo.current.getBoundingClientRect();
      const left = Math.max(margen, Math.min(icono.left, ancho - margen - width));
      const debajo = icono.bottom + 8;
      const top = debajo + height > alto - margen && icono.top - 8 - height > margen ? icono.top - 8 - height : debajo;
      setPosicion({ top, left });
    };
    colocar();
    window.addEventListener("scroll", colocar, true);
    window.addEventListener("resize", colocar);
    return () => {
      window.removeEventListener("scroll", colocar, true);
      window.removeEventListener("resize", colocar);
    };
  }, [abierto]);

  useEffect(() => {
    if (!fijo) return;
    const fuera = (evento: PointerEvent) => {
      if (caja.current && !caja.current.contains(evento.target as Node)) setFijo(false);
    };
    const tecla = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") setFijo(false);
    };
    document.addEventListener("pointerdown", fuera);
    document.addEventListener("keydown", tecla);
    return () => {
      document.removeEventListener("pointerdown", fuera);
      document.removeEventListener("keydown", tecla);
    };
  }, [fijo]);

  return (
    <span
      ref={caja}
      className="relative inline-flex align-middle"
      onPointerEnter={(evento) => evento.pointerType === "mouse" && setEncima(true)}
      onPointerLeave={(evento) => evento.pointerType === "mouse" && setEncima(false)}
    >
      <span
        ref={boton}
        role="button"
        tabIndex={0}
        aria-label={t("informacion")}
        aria-describedby={id}
        aria-expanded={abierto}
        onClick={(evento) => {
          // Dentro de un <label> o un <summary>, sin esto el clic también
          // enfocaría el campo o abriría y cerraría el desplegable.
          evento.preventDefault();
          evento.stopPropagation();
          setFijo((antes) => !antes);
        }}
        onFocus={() => setEncima(true)}
        onBlur={() => setEncima(false)}
        onKeyDown={(evento) => {
          if (evento.key === "Escape") {
            setFijo(false);
            setEncima(false);
          } else if (evento.key === "Enter" || evento.key === " ") {
            evento.preventDefault();
            setFijo((antes) => !antes);
          }
        }}
        className={`flex size-6 cursor-pointer select-none normal-case tracking-normal items-center justify-center rounded-full border text-xs font-bold italic leading-none transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal ${
          abierto
            ? "border-brand-teal bg-brand-teal text-sobre-color"
            : "border-zinc-300 bg-white text-zinc-500 hover:border-brand-teal hover:text-brand-teal"
        }`}
        style={{ fontFamily: "Georgia, serif" }}
      >
        <span aria-hidden="true">i</span>
      </span>
      <span
        ref={globo}
        id={id}
        role="tooltip"
        // Fuera del nombre del campo cuando va dentro de un <label>; los
        // lectores de pantalla lo leen igual por aria-describedby.
        aria-hidden="true"
        // Va dentro del título: sin esto heredaría su letra de titular.
        style={{
          top: posicion?.top ?? 0,
          left: posicion?.left ?? 0,
          // Hasta medirlo, invisible: así no se ve saltar de sitio.
          visibility: abierto && posicion ? "visible" : "hidden",
          fontFamily: "var(--font-sans), Arial, Helvetica, sans-serif",
        }}
        className={`fixed z-50 w-max max-w-[min(20rem,calc(100vw-2rem))] rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-left text-sm font-normal normal-case not-italic leading-relaxed tracking-normal text-zinc-900 shadow-lg ${
          abierto ? "block" : "hidden"
        }`}
      >
        {parrafos.map((parrafo, i) => (
          <span key={i} className={`block ${i > 0 ? "mt-2" : ""}`}>
            {parrafo}
          </span>
        ))}
      </span>
    </span>
  );
}
