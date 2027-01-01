import type { ReactNode } from "react";
import { BotonInformacion } from "@/components/BotonInformacion";
import { BotonComoSeUsa } from "./BotonComoSeUsa";
import { TRAZOS_DEL_MENU } from "./iconos-del-panel";

/**
 * La cabecera de cada página del panel: el icono del apartado (el mismo
 * del menú), la etiqueta, el título y una línea de para qué sirve.
 *
 * Estaba copiada a mano en las doce páginas, cada una con su pequeña
 * diferencia. Una sola pieza hace que todas se vean igual, que es lo
 * que distingue una herramienta cuidada de una hecha a trozos.
 */
export function CabeceraDePagina({
  icono,
  etiqueta,
  titulo,
  texto,
  accion,
  tutorial,
}: {
  /** La clave del apartado en `TRAZOS_DEL_MENU`. */
  icono: string;
  etiqueta: string;
  titulo: string;
  /**
   * Para qué sirve la página. Desde el 7/12/2026 no va debajo del título:
   * sale en una (i) al lado, para que no ocupe la página (Rafael).
   */
  texto?: string;
  /** Un botón a la derecha (por ejemplo, "Nueva oportunidad"). */
  accion?: ReactNode;
  /**
   * El `id` de la herramienta en `HERRAMIENTAS_DEL_CLUB`. Si tiene
   * tutorial en el idioma del panel, sale «Cómo se usa» bajo el título.
   */
  tutorial?: string;
}) {
  const trazo = TRAZOS_DEL_MENU[icono];
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-start gap-4">
        {trazo && (
          <span className="mt-0.5 flex size-12 flex-none items-center justify-center rounded-2xl bg-gradient-to-br from-brand-teal-dark to-brand-navy text-sobre-color shadow-md shadow-brand-teal/20">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
            >
              <path d={trazo} />
            </svg>
          </span>
        )}
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wider text-accion-tinta">{etiqueta}</p>
          <h1 className="mt-0.5 text-2xl font-extrabold tracking-tight text-titular sm:text-3xl">
            {titulo}
            {texto && (
              <>
                {" "}
                <BotonInformacion texto={texto} />
              </>
            )}
          </h1>
          {tutorial && (
            <div className="mt-2">
              <BotonComoSeUsa id={tutorial} />
            </div>
          )}
        </div>
      </div>
      {accion && <div className="flex-none">{accion}</div>}
    </div>
  );
}
