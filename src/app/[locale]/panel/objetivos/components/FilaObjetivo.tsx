"use client";

import { useTranslations } from "next-intl";
import { useState, useTransition } from "react";
import { useIntlLocale } from "@/i18n/use-intl-locale";
import type { DatosDelClub } from "@/lib/plantillas-correo-club";
import {
  CLASES_ESTADO,
  ESTADOS,
  estaAbierto,
  fechaDelPaso,
  type Prospecto,
} from "@/lib/prospectos";
import { enlaceDeWhatsApp, mensajeDeWhatsApp, numeroParaWhatsApp } from "@/lib/whatsapp";
import { Link } from "@/i18n/navigation";
import {
  anadirAPatrocinadores,
  borrarObjetivo,
  cambiarEstadoObjetivo,
  cambiarProximoPaso,
  marcarEscritoPorWhatsApp,
} from "../actions";
import { EscribirCorreo } from "./EscribirCorreo";

/**
 * En el móvil, cada botón mide al menos 44 px de alto (el mínimo que
 * recomiendan Apple y el W3C para tocar con el dedo); antes medían 28-34 px.
 * Desde «sm» vuelven al tamaño compacto de escritorio (Rafael, 26/12/2026).
 */
const TOCABLE = "inline-flex min-h-11 items-center justify-center px-3 py-2 text-sm sm:min-h-0 sm:py-1 sm:text-xs";

/** Una empresa de la lista, con lo que el club hace con ella. */
export function FilaObjetivo({
  prospecto,
  hoy,
  club,
  yaEsPatrocinador = false,
}: {
  prospecto: Prospecto;
  hoy: string;
  /** Si ya está en «Patrocinadores» con ese nombre. */
  yaEsPatrocinador?: boolean;
  /** Los datos con los que se escribe el correo. */
  club: DatosDelClub;
}) {
  const t = useTranslations("panel.objetivos");
  const intlLocale = useIntlLocale();
  const [escribiendo, setEscribiendo] = useState(false);
  const tWhatsApp = useTranslations("panel.objetivos.whatsapp");
  const [, empezar] = useTransition();
  const [pasando, empezarAPasar] = useTransition();
  const [errorAlPasar, setErrorAlPasar] = useState<string | null>(null);

  // "Un toque por empresa": WhatsApp con el mensaje ya escrito. Solo si
  // hay un teléfono reconocible y la empresa sigue abierta.
  const numero = estaAbierto(prospecto) ? numeroParaWhatsApp(prospecto.contactoDatos, club.pais ?? "ES") : null;
  const insistir = prospecto.estado !== "pendiente";
  const enlaceWhatsApp = numero
    ? enlaceDeWhatsApp(
        numero,
        mensajeDeWhatsApp(club, { nombre: prospecto.nombre, contactoNombre: prospecto.contactoNombre }, insistir, tWhatsApp),
      )
    : null;

  const toca =
    estaAbierto(prospecto) && prospecto.proximoPaso !== null && prospecto.proximoPaso <= hoy;

  return (
    <li
      className={`rounded-xl border bg-white p-4 ${
        toca ? "border-amber-300 ring-1 ring-amber-100" : "border-zinc-200"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-medium text-zinc-900">{prospecto.nombre}</p>
            <span
              className={`rounded-full px-2 py-0.5 text-xs font-medium ${CLASES_ESTADO[prospecto.estado]}`}
            >
              {t(`estados.${prospecto.estado}`)}
            </span>
          </div>

          <p className="mt-0.5 text-xs text-zinc-500">
            {t(`origenes.${prospecto.origen}.etiqueta`)}
            {prospecto.sector ? ` · ${prospecto.sector}` : ""}
          </p>

          {(prospecto.contactoNombre || prospecto.contactoDatos) && (
            <p className="mt-1.5 text-sm text-zinc-700">
              {prospecto.contactoNombre}
              {prospecto.contactoNombre && prospecto.contactoDatos ? " · " : ""}
              {prospecto.contactoDatos}
            </p>
          )}

          {prospecto.notas && (
            <p className="mt-1.5 whitespace-pre-line text-sm text-zinc-600">{prospecto.notas}</p>
          )}
        </div>

        <form action={borrarObjetivo}>
          <input type="hidden" name="id" value={prospecto.id} />
          <button
            type="submit"
            className="-m-3 p-3 text-xs text-zinc-400 transition-colors hover:text-red-600 sm:m-0 sm:p-0"
          >
            {t("borrar")}
          </button>
        </form>
      </div>

      {/* Volver a llamar. Es la mitad del trabajo: la mayoría de los
          patrocinios no se pierden por un no, se pierden por no volver. */}
      <form action={cambiarProximoPaso} className="mt-3 flex flex-wrap items-center gap-2">
        <input type="hidden" name="id" value={prospecto.id} />
        <label htmlFor={`paso-${prospecto.id}`} className="text-xs text-zinc-500">
          {t("volverALlamar")}
        </label>
        <input
          id={`paso-${prospecto.id}`}
          type="date"
          name="proximoPaso"
          defaultValue={prospecto.proximoPaso ?? ""}
          className="min-h-11 rounded-lg border border-zinc-300 px-2 py-2 text-sm text-zinc-700 sm:min-h-0 sm:py-1 sm:text-xs"
        />
        <button
          type="submit"
          className={`${TOCABLE} rounded-lg border border-zinc-300 font-medium text-zinc-600 transition-colors hover:bg-zinc-100 sm:px-2.5`}
        >
          {t("guardar")}
        </button>
        {toca && prospecto.proximoPaso && (
          <span className="text-xs font-medium text-amber-700">
            {/* Hoy, «toca hoy»; si la fecha ya pasó, se dice que se pasó:
                antes ponía «Toca hoy — era el 9 de diciembre» dos
                semanas después. */}
            {prospecto.proximoPaso === hoy
              ? t("tocaHoyCorto")
              : t("seTePaso", { fecha: fechaDelPaso(prospecto.proximoPaso, intlLocale) })}
          </span>
        )}
      </form>

      <div className="mt-3 flex flex-wrap items-center gap-2 sm:gap-1">
        {/* Lo que el club viene a hacer aquí: escribirle. Va delante de
            los botones de estado, que son para después. */}
        <button
          type="button"
          onClick={() => setEscribiendo((valor) => !valor)}
          className={`${TOCABLE} mr-1 rounded-lg bg-brand-teal-dark font-medium text-sobre-color transition-colors hover:bg-brand-navy`}
        >
          {escribiendo ? t("cerrar") : t("escribirle")}
        </button>

        {enlaceWhatsApp && (
          <a
            href={enlaceWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => empezar(() => marcarEscritoPorWhatsApp(prospecto.id))}
            title={tWhatsApp("ayuda")}
            className={`${TOCABLE} mr-1 gap-1.5 rounded-lg bg-[#1f9d55] font-semibold transition-colors hover:bg-[#178246]`}
            style={{ color: "#FFFFFF" }}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
            </svg>
            {insistir ? tWhatsApp("botonInsistir") : tWhatsApp("boton")}
          </a>
        )}

        {ESTADOS.filter((estado) => estado.id !== prospecto.estado).map((estado) => (
          <form key={estado.id} action={cambiarEstadoObjetivo}>
            <input type="hidden" name="id" value={prospecto.id} />
            <input type="hidden" name="estado" value={estado.id} />
            <button
              type="submit"
              className={`${TOCABLE} rounded-lg border border-zinc-300 font-medium text-zinc-600 transition-colors hover:border-teal-500 hover:text-teal-700 sm:px-2.5`}
            >
              {t(`estados.${estado.id}`)}
            </button>
          </form>
        ))}
      </div>

      {/* Acuerdo cerrado → a «Patrocinadores», que es lo que sale en la
          página del club (Rafael, 12/12/2026). */}
      {prospecto.estado === "acuerdo" && (
        <div className="mt-3 flex flex-wrap items-center gap-2 rounded-lg bg-teal-50 px-3 py-2 text-sm">
          {yaEsPatrocinador ? (
            <>
              <span className="font-semibold text-teal-800">✓ {t("patrocinador.yaEsta")}</span>
              <Link href="/panel/patrocinadores" className="font-semibold text-teal-700 underline">
                {t("patrocinador.completar")}
              </Link>
            </>
          ) : (
            <>
              <span className="text-teal-900">{t("patrocinador.texto")}</span>
              <button
                type="button"
                disabled={pasando}
                onClick={() =>
                  empezarAPasar(async () => {
                    const r = await anadirAPatrocinadores(prospecto.id);
                    setErrorAlPasar("error" in r ? r.error : null);
                  })
                }
                className={`${TOCABLE} rounded-lg bg-brand-teal-dark font-semibold text-sobre-color transition-colors hover:bg-brand-navy disabled:opacity-60`}
              >
                {t("patrocinador.boton")}
              </button>
            </>
          )}
          {errorAlPasar && <span className="w-full text-xs text-red-700">{errorAlPasar}</span>}
        </div>
      )}

      {escribiendo && (
        <EscribirCorreo
          club={club}
          empresaNombre={prospecto.nombre}
          contactoNombre={prospecto.contactoNombre}
          contactoDatos={prospecto.contactoDatos}
          notas={prospecto.notas}
          alCerrar={() => setEscribiendo(false)}
        />
      )}
    </li>
  );
}
