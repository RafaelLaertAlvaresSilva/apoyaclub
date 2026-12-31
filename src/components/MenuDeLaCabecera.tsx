"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { CerrarSesionBoton } from "@/components/CerrarSesionBoton";

/**
 * El menú de la cabecera, en cualquier pantalla.
 *
 * Antes la cabecera gastaba dos filas en el móvil: arriba el logo con
 * "Entrar" y "Empezar", y debajo una tira de enlaces que se desplazaba
 * en horizontal. Dos problemas: las dos filas se comían 110 px de la
 * primera pantalla, que en un teléfono es justo donde se decide si
 * alguien se queda; y la tira que se desplaza esconde lo que no cabe
 * sin que se vea que hay más —el degradado de la derecha lo insinúa,
 * pero poco—.
 *
 * Ahora arriba solo están el logo y este botón, y todo lo demás vive
 * dentro. "Buscar clubes" va aparte y en verde, arriba del todo: es lo
 * único que puede hacer alguien que llega sin cuenta y sin saber qué es
 * esto, y el resto son páginas de presentación o cosas de quien ya
 * tiene cuenta.
 *
 * Es un componente de cliente porque hace falta estado para abrir y
 * cerrar. La cabecera que lo usa sigue siendo de servidor: le pasa los
 * enlaces ya resueltos, así que la sesión no se consulta aquí.
 */

type Enlace = { href: string; etiqueta: string };

export type IconoHerramienta = "cobrar" | "ideas" | "carta" | "alcance" | "rentabilidad";
export type Herramienta = Enlace & { icono: IconoHerramienta };

/** Cada herramienta con su icono y su color, como las tarjetas de la
 * portada: así se distinguen de un vistazo dentro del menú. */
const ICONOS: Record<IconoHerramienta, { color: string; trazos: React.ReactNode }> = {
  cobrar: {
    color: "bg-teal-100 text-teal-800",
    trazos: (
      <>
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <path d="M8 6h8M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h4" />
      </>
    ),
  },
  ideas: {
    color: "bg-amber-100 text-amber-800",
    trazos: (
      <>
        <path d="M9 18h6M10 22h4" />
        <path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z" />
      </>
    ),
  },
  carta: {
    color: "bg-violet-100 text-violet-800",
    trazos: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </>
    ),
  },
  alcance: {
    color: "bg-sky-100 text-sky-800",
    trazos: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M15.5 14.2A5 5 0 0 1 21 19" />
      </>
    ),
  },
  rentabilidad: {
    color: "bg-orange-100 text-orange-800",
    trazos: (
      <>
        <path d="M3 3v18h18" />
        <path d="M7 15l4-4 3 3 5-6" />
      </>
    ),
  },
};

export function MenuDeLaCabecera({
  enlaces,
  guias = null,
  herramientas = [],
  accesoDirecto,
}: {
  enlaces: readonly Enlace[];
  guias?: (Enlace & { detalle: string }) | null;
  herramientas?: readonly Herramienta[];
  accesoDirecto: Enlace | null;
}) {
  const t = useTranslations("common.cabecera");
  const [abierto, setAbierto] = useState(false);
  const ruta = usePathname();

  // Cambiar de página con el menú abierto lo dejaría abierto encima de
  // la nueva. Pasa al volver atrás con el botón del navegador, donde no
  // hay ninguna pulsación que lo cierre.
  //
  // Se compara aquí y no en un efecto a propósito: un efecto cerraría
  // el menú *después* de pintar la página nueva con el menú todavía
  // encima, que es justo el parpadeo que se quiere evitar.
  const [rutaPintada, setRutaPintada] = useState(ruta);
  if (ruta !== rutaPintada) {
    setRutaPintada(ruta);
    setAbierto(false);
  }

  // Con el menú abierto, lo de debajo no se desplaza: si no, al
  // arrastrar el dedo sobre el menú se movía la página del fondo.
  // El Escape lo cierra, que es lo que espera quien navega con teclado.
  useEffect(() => {
    if (!abierto) return;

    const anterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const alPulsarTecla = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") setAbierto(false);
    };
    document.addEventListener("keydown", alPulsarTecla);

    return () => {
      document.body.style.overflow = anterior;
      document.removeEventListener("keydown", alPulsarTecla);
    };
  }, [abierto]);

  // "Buscar clubes" sale del montón para ir arriba y en verde. Se busca
  // por `href` y no por posición porque la lista cambia según haya
  // sesión o no, y en la de dentro va en otro sitio.
  const destacado = enlaces.find((enlace) => enlace.href === "/buscar") ?? null;
  const resto = enlaces.filter((enlace) => enlace.href !== "/buscar");

  const CLASE_FILA =
    "flex items-center justify-between rounded-xl bg-zinc-50 px-4 py-3.5 text-base font-semibold text-titular transition-colors hover:bg-zinc-100";

  return (
    <div>
      <button
        type="button"
        onClick={() => setAbierto(true)}
        aria-expanded={abierto}
        aria-label={t("abrirMenu")}
        className="flex h-11 w-11 items-center justify-center rounded-lg bg-zinc-50 text-titular transition-colors hover:bg-zinc-100"
      >
        <span aria-hidden="true" className="flex flex-col gap-[5px]">
          <span className="block h-0.5 w-5 rounded bg-current" />
          <span className="block h-0.5 w-5 rounded bg-current" />
          <span className="block h-0.5 w-5 rounded bg-current" />
        </span>
      </button>

      {abierto && (
        <div className="fixed inset-0 z-50">
          <button
            type="button"
            aria-label={t("cerrarMenu")}
            onClick={() => setAbierto(false)}
            className="absolute inset-0 bg-brand-navy/50"
          />

          <div className="absolute inset-y-0 right-0 w-full max-w-xs overflow-y-auto bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3">
              <span className="text-sm font-bold uppercase tracking-wider text-zinc-500">{t("menu")}</span>
              <button
                type="button"
                onClick={() => setAbierto(false)}
                aria-label={t("cerrarMenu")}
                className="flex h-10 w-10 items-center justify-center rounded-lg text-2xl leading-none text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-titular"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>

            <nav aria-label={t("secciones")} className="flex flex-col gap-2 p-4">
              {destacado && (
                <Link
                  href={destacado.href}
                  className="flex items-center gap-3 rounded-xl bg-brand-teal-dark px-4 py-4 text-sobre-color transition-colors hover:bg-brand-navy"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5 shrink-0"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="M20 20l-3.5-3.5" />
                  </svg>
                  <span className="min-w-0">
                    <span className="block text-base font-bold leading-tight">
                      {destacado.etiqueta}
                    </span>
                    <span className="block text-sm leading-snug text-sobre-color/80">
                      {t("miraQueClubes")}
                    </span>
                  </span>
                </Link>
              )}

              {resto.map((enlace) => (
                <Link key={enlace.href} href={enlace.href} className={CLASE_FILA}>
                  {enlace.etiqueta}
                </Link>
              ))}

              {/* Por grupos, con separación (Rafael, 31/12/2026): primero
                  navegar, luego aprender (las guías, destacadas) y las
                  herramientas gratis en cuadrados, y lo guardado al final. */}
              {guias && (
                <div className="mt-3 border-t border-zinc-200 pt-5">
                  <Link
                    href={guias.href}
                    className="flex items-center gap-3 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3.5 text-titular transition-colors hover:bg-teal-100"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-teal-dark text-sobre-color">
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                        <path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z" />
                        <path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z" />
                      </svg>
                    </span>
                    <span className="min-w-0">
                      <span className="block text-base font-bold leading-tight">{guias.etiqueta}</span>
                      <span className="block text-sm leading-snug text-zinc-600">{guias.detalle}</span>
                    </span>
                  </Link>
                </div>
              )}

              {herramientas.length > 0 && (
                <div className={guias ? "mt-3" : "mt-3 border-t border-zinc-200 pt-5"}>
                  <p className="mb-2.5 px-1 text-xs font-bold uppercase tracking-wider text-zinc-500">{t("herramientas")}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {herramientas.map((h, i) => {
                      const icono = ICONOS[h.icono];
                      // Si son impares, la última ocupa la fila entera.
                      const entera = herramientas.length % 2 === 1 && i === herramientas.length - 1;
                      return (
                        <Link
                          key={h.href}
                          href={h.href}
                          className={`flex rounded-xl border border-zinc-200 bg-white p-3 text-sm font-semibold leading-snug text-titular transition-colors hover:border-teal-300 hover:bg-zinc-50 ${
                            entera ? "col-span-2 items-center gap-3" : "min-h-24 flex-col gap-2"
                          }`}
                        >
                          <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${icono.color}`}>
                            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                              {icono.trazos}
                            </svg>
                          </span>
                          <span>{h.etiqueta}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="mt-3 border-t border-zinc-200 pt-5">
                <Link href="/favoritos" className={CLASE_FILA}>
                  <span>{t("guardados")}</span>
                  <span aria-hidden="true" className="text-lg text-zinc-400">
                    ♡
                  </span>
                </Link>
              </div>
            </nav>

            {/* La cuenta, separada por una línea pero arriba, no pegada
                al fondo del cajón. Pegada abajo quedaba debajo del
                banner de cookies, que también vive ahí y en la misma
                capa: los botones estaban, pero no se veían. */}
            <div className="flex flex-col gap-2.5 border-t border-zinc-200 p-4">
              {/* `sm:hidden` en el botón verde: a partir de ahí vive
                  fuera, en la barra, y tenerlo en los dos sitios a la
                  vez es decirle dos veces lo mismo a quien abre el
                  menú. Por debajo de 640 px fuera no cabe, y entonces
                  este es el único. */}
              {accesoDirecto ? (
                <>
                  <Link
                    href={accesoDirecto.href}
                    className="rounded-xl bg-brand-teal-dark px-4 py-3.5 text-center text-base font-bold text-sobre-color transition-colors hover:bg-brand-navy sm:hidden"
                  >
                    {accesoDirecto.etiqueta}
                  </Link>

                  {/* La salida, debajo de la entrada. En el teléfono el
                      botón verde vive aquí dentro, así que esta va con
                      él; a partir de `sm` los dos están fuera, en la
                      barra. */}
                  <span className="sm:hidden">
                    <CerrarSesionBoton ancho />
                  </span>
                </>
              ) : (
                <>
                  <Link
                    href="/registro"
                    className="rounded-xl bg-brand-teal-dark px-4 py-3.5 text-center text-base font-bold text-sobre-color transition-colors hover:bg-brand-navy sm:hidden"
                  >
                    {t("creaTuPagina")}
                  </Link>
                  <Link
                    href="/login"
                    className="rounded-xl border border-zinc-300 px-4 py-3.5 text-center text-base font-semibold text-titular transition-colors hover:bg-zinc-50"
                  >
                    {t("iniciarSesion")}
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
