"use client";

import { BotonInformacion } from "@/components/BotonInformacion";
import { useLocale, useTranslations } from "next-intl";
import { useActionState, useState } from "react";
import { AvisoError, AvisoExito } from "@/components/AvisoError";
import { BotonEnviar } from "@/components/BotonEnviar";
import type { DatosDelClub } from "@/lib/plantillas-correo-club";
import { nombreParaComparar, sonElMismoNombre } from "@/lib/buscar-empresas";
import {
  ESTADOS,
  ORIGENES,
  contarPorEstado,
  filtrarLista,
  ordenarParaTrabajar,
  resumirProspectos,
  type FiltroDeLista,
  type Prospecto,
} from "@/lib/prospectos";
import { guardarObjetivo } from "../actions";
import { FilaObjetivo } from "./FilaObjetivo";

const clasesInput =
  "w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900 outline-none transition-colors focus:border-teal-600 focus:ring-2 focus:ring-teal-100";

/**
 * La libreta de empresas del club.
 *
 * Lo de arriba no es la lista: es lo que el club tiene que hacer hoy.
 * La lista es lo que hay debajo.
 */
export function ListaDeObjetivos({
  prospectos,
  hoy,
  club,
  patrocinadores = [],
}: {
  prospectos: Prospecto[];
  hoy: string;
  club: DatosDelClub;
  /** Los nombres de «Patrocinadores», para no ofrecer añadir dos veces. */
  patrocinadores?: string[];
}) {
  const t = useTranslations("panel.objetivos");
  const locale = useLocale();
  const [estado, alta] = useActionState(guardarObjetivo, null);
  const [abierto, setAbierto] = useState(prospectos.length === 0);

  const [filtro, setFiltro] = useState<FiltroDeLista>("todas");

  const resumen = resumirProspectos(prospectos, hoy);
  const porEstado = contarPorEstado(prospectos);
  const ordenados = ordenarParaTrabajar(filtrarLista(prospectos, filtro, hoy), hoy);
  const nombresPatrocinadores = patrocinadores.map(nombreParaComparar);
  const esPatrocinador = (prospecto: Prospecto) => {
    const nombre = nombreParaComparar(prospecto.nombre);
    return nombresPatrocinadores.some((otro) => sonElMismoNombre(otro, nombre));
  };
  // Pulsar el contador que ya está elegido vuelve a enseñarlas todas.
  const elegir = (nuevo: FiltroDeLista) => setFiltro((actual) => (actual === nuevo ? "todas" : nuevo));

  return (
    <div className="flex flex-col gap-6">
      {/* Los contadores son también el filtro (Rafael, 12/12/2026): de un
          vistazo, a cuántas se ha escrito, cuántas contestaron y cuántas
          dijeron que no; y al pulsar, solo esas. */}
      {prospectos.length > 0 && (
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <Dato
            numero={resumen.tocanHoy}
            etiqueta={t("resumen.tocanHoy")}
            destacado={resumen.tocanHoy > 0}
            elegido={filtro === "hoy"}
            alPulsar={() => elegir("hoy")}
          />
          {ESTADOS.map((estado) => (
            <Dato
              key={estado.id}
              numero={porEstado[estado.id]}
              etiqueta={t(`filtros.${estado.id}`)}
              elegido={filtro === estado.id}
              alPulsar={() => elegir(estado.id)}
            />
          ))}
        </section>
      )}

      <section className="tonal tonal-auto rounded-xl border border-(--tono-borde) border-l-[6px] border-l-(--tono-fuerte) bg-white shadow-sm p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-semibold text-zinc-900">{t("apuntarEmpresa")}</h2>
          {prospectos.length > 0 && (
            <button
              type="button"
              onClick={() => setAbierto((valor) => !valor)}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-teal-700 transition-colors hover:bg-teal-50"
            >
              {abierto ? t("cerrar") : t("anadirEmpresa")}
            </button>
          )}
        </div>

        {abierto && (
          <form action={alta} className="mt-4 flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Campo etiqueta={t("empresa")}>
                <input name="nombre" required maxLength={160} placeholder={t("empresaEjemplo")} className={clasesInput} />
              </Campo>
              <Campo etiqueta={t("sector")}>
                <input name="sector" maxLength={120} placeholder={t("sectorEjemplo")} className={clasesInput} />
              </Campo>
              <Campo etiqueta={t("deDondeSale")}>
                <select name="origen" defaultValue="familia" className={clasesInput}>
                  {ORIGENES.map((origen) => (
                    <option key={origen.id} value={origen.id}>
                      {t(`origenes.${origen.id}.etiqueta`)}
                    </option>
                  ))}
                </select>
              </Campo>
              <Campo etiqueta={t("volverALlamarOpcional")}>
                <input type="date" name="proximoPaso" className={clasesInput} />
              </Campo>
              <Campo etiqueta={t("conQuienHablar")}>
                <input
                  name="contactoNombre"
                  maxLength={120}
                  placeholder={t("conQuienHablarEjemplo")}
                  className={clasesInput}
                />
              </Campo>
              <Campo etiqueta={t("telefonoOCorreo")}>
                <input name="contactoDatos" maxLength={200} className={clasesInput} />
              </Campo>
            </div>

            <Campo etiqueta={t("notas")}>
              <textarea
                name="notas"
                rows={2}
                maxLength={1000}
                placeholder={t("notasEjemplo")}
                className={clasesInput}
              />
            </Campo>

            <AvisoError mensaje={estado?.error ?? null} />
            <AvisoExito mensaje={estado?.ok ? t("apuntada") : null} />

            <BotonEnviar>{t("apuntar")}</BotonEnviar>
          </form>
        )}
      </section>

      {prospectos.length === 0 ? (
        <section className="rounded-xl border border-dashed border-zinc-300 bg-white p-6">
          <h2 className="text-base font-semibold text-zinc-900">
            {t("porDondeEmpezar")} <BotonInformacion texto={t("porDondeEmpezarTexto")} />
          </h2>
          <ul className="mt-4 flex flex-col gap-3">
            {ORIGENES.filter((origen) => origen.pista).map((origen) => (
              <li key={origen.id} className="rounded-lg border border-zinc-200 p-3">
                <p className="text-sm font-medium text-zinc-900">{t(`origenes.${origen.id}.etiqueta`)}</p>
                <p className="mt-0.5 text-sm text-zinc-600">{t(`origenes.${origen.id}.pista`)}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <section className="flex flex-col gap-3">
          {/* Descargar en Excel (Rafael, 3/12/2026): la lista es del club y
              se la lleva entera, para trabajarla también fuera de la web.
              Un enlace normal: el navegador ya sabe descargar. */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-zinc-900">
              {filtro === "todas" ? (
                t("excel.tuLista", { total: prospectos.length })
              ) : (
                <>
                  {t("filtros.viendo", {
                    filtro: filtro === "hoy" ? t("resumen.tocanHoy") : t(`filtros.${filtro}`),
                    n: ordenados.length,
                    total: prospectos.length,
                  })}{" "}
                  <button
                    type="button"
                    onClick={() => setFiltro("todas")}
                    className="ml-1 text-sm font-semibold text-teal-700 underline"
                  >
                    {t("filtros.verTodas")}
                  </button>
                </>
              )}
            </h2>
            <a
              href={`/${locale}/panel/objetivos/descargar`}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-teal-600 bg-white px-3 py-1.5 text-sm font-semibold text-teal-700 transition-colors hover:bg-teal-50"
            >
              <IconoDescargar />
              {t("excel.boton")}
            </a>
          </div>
          {ordenados.length === 0 ? (
            <p className="rounded-xl border border-dashed border-zinc-300 bg-white p-5 text-sm text-zinc-600">
              {t("filtros.ninguna")}
            </p>
          ) : (
            <ul className="flex flex-col gap-3">
              {ordenados.map((prospecto) => (
                <FilaObjetivo
                  key={prospecto.id}
                  prospecto={prospecto}
                  hoy={hoy}
                  club={club}
                  yaEsPatrocinador={esPatrocinador(prospecto)}
                />
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}

function Dato({
  numero,
  etiqueta,
  destacado = false,
  elegido = false,
  alPulsar,
}: {
  numero: number;
  etiqueta: string;
  destacado?: boolean;
  elegido?: boolean;
  alPulsar: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={elegido}
      onClick={alPulsar}
      className={`rounded-lg border p-3 text-left transition-colors sm:p-4 ${
        elegido
          ? "border-teal-600 bg-teal-50 ring-2 ring-teal-600"
          : destacado
            ? "border-amber-300 bg-amber-50 hover:border-amber-400"
            : "border-zinc-200 bg-white hover:border-zinc-300"
      }`}
    >
      <p
        className={`text-2xl font-semibold tabular-nums ${
          elegido ? "text-teal-800" : destacado ? "text-amber-800" : "text-zinc-900"
        }`}
      >
        {numero}
      </p>
      <p className="mt-0.5 text-sm font-medium leading-tight text-zinc-700">{etiqueta}</p>
    </button>
  );
}

function Campo({ etiqueta, children }: { etiqueta: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[15px] font-bold text-titular">{etiqueta}</span>
      {children}
    </label>
  );
}

/**
 * La flecha de descargar (la misma que en BotonInforme): dibujada, porque
 * las flechas de texto salen distintas en cada sistema.
 */
function IconoDescargar() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 flex-none"
    >
      <path d="M12 4v10m0 0l-3.5-3.5M12 14l3.5-3.5" />
      <path d="M5 17.5v1a1.5 1.5 0 001.5 1.5h11a1.5 1.5 0 001.5-1.5v-1" />
    </svg>
  );
}
