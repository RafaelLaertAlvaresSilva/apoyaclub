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
 */
export function BotonInformacion({ texto }: { texto: string }) {
  const t = useTranslations("common");
  const id = useId();
  const caja = useRef<HTMLSpanElement>(null);
  const globo = useRef<HTMLSpanElement>(null);
  const [desplazamiento, setDesplazamiento] = useState(0);
  const [fijo, setFijo] = useState(false);
  const [encima, setEncima] = useState(false);
  const abierto = fijo || encima;

  // Que el globo no se salga de la pantalla (en el móvil la (i) puede
  // quedar pegada al borde): se mide al abrirlo y se mueve lo justo.
  useLayoutEffect(() => {
    if (!abierto || !globo.current) {
      setDesplazamiento(0);
      return;
    }
    const margen = 16;
    // El ancho visible de la página (sin la barra de desplazamiento).
    const ancho = document.documentElement.clientWidth;
    const { left, right } = globo.current.getBoundingClientRect();
    const sinMover = { left: left - desplazamiento, right: right - desplazamiento };
    if (sinMover.right > ancho - margen) setDesplazamiento(ancho - margen - sinMover.right);
    else if (sinMover.left < margen) setDesplazamiento(margen - sinMover.left);
    else setDesplazamiento(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
      <button
        type="button"
        aria-label={t("informacion")}
        aria-describedby={id}
        aria-expanded={abierto}
        onClick={() => setFijo((antes) => !antes)}
        onFocus={() => setEncima(true)}
        onBlur={() => setEncima(false)}
        onKeyDown={(evento) => {
          if (evento.key === "Escape") {
            setFijo(false);
            setEncima(false);
          }
        }}
        className={`flex size-6 items-center justify-center rounded-full border text-xs font-bold italic leading-none transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal ${
          abierto
            ? "border-brand-teal bg-brand-teal text-sobre-color"
            : "border-zinc-300 bg-white text-zinc-500 hover:border-brand-teal hover:text-brand-teal"
        }`}
        style={{ fontFamily: "Georgia, serif" }}
      >
        i
      </button>
      <span
        ref={globo}
        id={id}
        role="tooltip"
        // Va dentro del título: sin esto heredaría su letra de titular.
        style={{ marginLeft: desplazamiento, fontFamily: "var(--font-sans), Arial, Helvetica, sans-serif" }}
        className={`absolute left-0 top-full z-50 mt-2 w-max max-w-[min(20rem,calc(100vw-2rem))] rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-left text-sm font-normal not-italic leading-relaxed tracking-normal text-zinc-900 shadow-lg ${
          abierto ? "block" : "hidden"
        }`}
      >
        {texto}
      </span>
    </span>
  );
}
