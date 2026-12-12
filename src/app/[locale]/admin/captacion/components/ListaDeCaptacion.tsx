"use client";

import { useLocale } from "next-intl";
import { useActionState, useState } from "react";
import {
  FILTROS_VACIOS,
  PROVINCIAS_ESPANA,
  contarCaptados,
  filtrarCaptados,
  filtrarPorZona,
  ordenarCaptados,
  valoresDistintos,
  type ClubCaptado,
  type FiltrosDeCaptacion,
} from "@/lib/captacion";
import { DEPORTES } from "@/lib/deportes";
import { ESTADOS } from "@/lib/prospectos";
import { apuntarClubAMano } from "../actions";
import { CONTADOR_CAPTACION } from "./etiquetas";
import { FilaCaptado } from "./FilaCaptado";

const clasesCampo =
  "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100";

const POR_PAGINA = 50;

/** La libreta de captación: contadores que filtran, provincia, ciudad, deporte y la lista. */
export function ListaDeCaptacion({ clubes, hoy }: { clubes: ClubCaptado[]; hoy: string }) {
  const locale = useLocale();
  const [filtros, setFiltros] = useState<FiltrosDeCaptacion>(FILTROS_VACIOS);
  const [cuantos, setCuantos] = useState(POR_PAGINA);
  const [abierto, setAbierto] = useState(false);
  const [estadoAlta, alta] = useActionState(apuntarClubAMano, null);

  const cambiar = (cambio: Partial<FiltrosDeCaptacion>) => {
    setFiltros((f) => ({ ...f, ...cambio }));
    setCuantos(POR_PAGINA);
  };
  // Los contadores cuentan dentro de la zona y el deporte elegidos.
  const enLaZona = filtrarPorZona(clubes, filtros);
  const cuenta = contarCaptados(enLaZona, hoy);
  const visibles = ordenarCaptados(filtrarCaptados(clubes, filtros, hoy), hoy);
  const provincias = valoresDistintos(
    filtros.federacion ? clubes.filter((c) => c.federacion === filtros.federacion) : clubes,
    "provincia",
  );
  const ciudades = valoresDistintos(
    filtros.provincia ? clubes.filter((c) => c.provincia === filtros.provincia) : clubes,
    "ciudad",
  );
  const deportes = valoresDistintos(clubes, "deporte");
  const federaciones = valoresDistintos(clubes, "federacion");
  const cuantosDe = (f: string) => clubes.filter((c) => c.federacion === f).length;
  const nombreDeporte = (clave: string) => DEPORTES.find((d) => d.clave === clave)?.nombre ?? clave;
  const elegirEstado = (estado: FiltrosDeCaptacion["estado"]) =>
    cambiar({ estado: filtros.estado === estado ? "todas" : estado });

  const descarga = new URLSearchParams();
  if (filtros.federacion) descarga.set("federacion", filtros.federacion);
  if (filtros.provincia) descarga.set("provincia", filtros.provincia);
  if (filtros.ciudad) descarga.set("ciudad", filtros.ciudad);
  if (filtros.deporte) descarga.set("deporte", filtros.deporte);
  if (filtros.estado !== "todas") descarga.set("estado", filtros.estado);

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-zinc-900">Tu lista de clubes ({clubes.length})</h2>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setAbierto((v) => !v)}
            className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm font-semibold text-zinc-700 hover:border-teal-500"
          >
            {abierto ? "Cerrar" : "+ Apuntar un club a mano"}
          </button>
          <a
            href={`/${locale}/admin/captacion/descargar?${descarga.toString()}`}
            download
            className="rounded-lg border border-teal-600 bg-white px-3 py-1.5 text-sm font-semibold text-teal-700 hover:bg-teal-50"
          >
            Descargar en Excel
          </a>
        </div>
      </div>

      {abierto && (
        <form action={alta} className="grid gap-3 rounded-xl border border-zinc-200 bg-white p-4 sm:grid-cols-3">
          <label className="text-xs font-semibold text-zinc-600 sm:col-span-2">
            Nombre del club *
            <input name="nombre" required maxLength={160} className={`mt-1 ${clasesCampo}`} />
          </label>
          <label className="text-xs font-semibold text-zinc-600">
            Deporte
            <select name="deporte" defaultValue="" className={`mt-1 ${clasesCampo}`}>
              <option value="">Sin deporte</option>
              {DEPORTES.map((d) => (
                <option key={d.clave} value={d.clave}>
                  {d.nombre}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs font-semibold text-zinc-600">
            Provincia
            <select name="provincia" defaultValue="" className={`mt-1 ${clasesCampo}`}>
              <option value="">Sin provincia</option>
              {PROVINCIAS_ESPANA.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </label>
          {(
            [
              ["ciudad", "Ciudad"],
              ["telefono", "Teléfono"],
              ["email", "Correo"],
              ["contacto", "Con quién hablar"],
              ["web", "Web (de aquí se leen el correo y las redes)"],
              ["instagram", "Instagram"],
              ["facebook", "Facebook"],
            ] as const
          ).map(([nombre, etiqueta]) => (
            <label key={nombre} className="text-xs font-semibold text-zinc-600">
              {etiqueta}
              <input name={nombre} maxLength={300} className={`mt-1 ${clasesCampo}`} />
            </label>
          ))}
          <div className="flex flex-col gap-2 sm:col-span-3">
            {estadoAlta?.error && <p className="text-sm font-semibold text-red-700">{estadoAlta.error}</p>}
            {estadoAlta?.ok && <p className="text-sm font-semibold text-teal-700">Club apuntado.</p>}
            <button type="submit" className="self-start rounded-lg bg-accion px-4 py-2 text-sm font-semibold text-sobre-color hover:bg-accion-fuerte">
              Apuntar
            </button>
          </div>
        </form>
      )}

      {clubes.length > 0 && (
        <>
          <div className={`grid gap-3 rounded-xl border border-zinc-200 bg-white p-4 sm:grid-cols-2 ${federaciones.length > 0 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}>
            {federaciones.length > 0 && (
              <label className="text-xs font-semibold text-zinc-600">
                Federación
                <select
                  value={filtros.federacion ?? ""}
                  onChange={(e) => cambiar({ federacion: e.target.value || null, provincia: null, ciudad: null })}
                  className={`mt-1 ${clasesCampo}`}
                >
                  <option value="">Todas</option>
                  {federaciones.map((f) => (
                    <option key={f} value={f}>
                      {f} ({cuantosDe(f)})
                    </option>
                  ))}
                </select>
              </label>
            )}
            <label className="text-xs font-semibold text-zinc-600">
              Provincia
              <select
                value={filtros.provincia ?? ""}
                onChange={(e) => cambiar({ provincia: e.target.value || null, ciudad: null })}
                className={`mt-1 ${clasesCampo}`}
              >
                <option value="">Todas</option>
                {provincias.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-xs font-semibold text-zinc-600">
              Ciudad
              <select
                value={filtros.ciudad ?? ""}
                onChange={(e) => cambiar({ ciudad: e.target.value || null })}
                className={`mt-1 ${clasesCampo}`}
              >
                <option value="">Todas</option>
                {ciudades.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-xs font-semibold text-zinc-600">
              Deporte
              <select
                value={filtros.deporte ?? ""}
                onChange={(e) => cambiar({ deporte: e.target.value || null })}
                className={`mt-1 ${clasesCampo}`}
              >
                <option value="">Todos</option>
                {deportes.map((d) => (
                  <option key={d} value={d}>
                    {nombreDeporte(d)}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-xs font-semibold text-zinc-600">
              Buscar
              <input
                value={filtros.texto}
                onChange={(e) => cambiar({ texto: e.target.value })}
                placeholder="Nombre, correo, nota…"
                className={`mt-1 ${clasesCampo}`}
              />
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            <Contador numero={cuenta.hoy} etiqueta="Toca llamar hoy" destacado={cuenta.hoy > 0} elegido={filtros.estado === "hoy"} alPulsar={() => elegirEstado("hoy")} />
            {ESTADOS.map((e) => (
              <Contador
                key={e.id}
                numero={cuenta[e.id]}
                etiqueta={CONTADOR_CAPTACION[e.id]}
                elegido={filtros.estado === e.id}
                alPulsar={() => elegirEstado(e.id)}
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-sm text-zinc-600">
            <span>
              Mostrando <b className="text-zinc-900">{Math.min(cuantos, visibles.length)}</b> de {visibles.length}
            </span>
            {(filtros.estado !== "todas" || filtros.federacion || filtros.provincia || filtros.ciudad || filtros.deporte || filtros.texto) && (
              <button type="button" onClick={() => cambiar(FILTROS_VACIOS)} className="font-semibold text-teal-700 underline">
                Quitar filtros
              </button>
            )}
          </div>

          {visibles.length === 0 ? (
            <p className="rounded-xl border border-dashed border-zinc-300 bg-white p-5 text-sm text-zinc-600">
              Ningún club con estos filtros.
            </p>
          ) : (
            <ul className="flex flex-col gap-3">
              {visibles.slice(0, cuantos).map((club) => (
                <FilaCaptado key={club.id} club={club} hoy={hoy} />
              ))}
            </ul>
          )}
          {visibles.length > cuantos && (
            <button type="button" onClick={() => setCuantos((n) => n + POR_PAGINA)} className="self-start text-sm font-semibold text-teal-800 underline">
              Ver {Math.min(POR_PAGINA, visibles.length - cuantos)} más
            </button>
          )}
        </>
      )}
    </section>
  );
}

function Contador({
  numero,
  etiqueta,
  destacado = false,
  elegido,
  alPulsar,
}: {
  numero: number;
  etiqueta: string;
  destacado?: boolean;
  elegido: boolean;
  alPulsar: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={elegido}
      onClick={alPulsar}
      className={`rounded-lg border p-3 text-left transition-colors ${
        elegido
          ? "border-teal-600 bg-teal-50 ring-2 ring-teal-600"
          : destacado
            ? "border-amber-300 bg-amber-50 hover:border-amber-400"
            : "border-zinc-200 bg-white hover:border-zinc-300"
      }`}
    >
      <p className={`text-2xl font-semibold tabular-nums ${elegido ? "text-teal-800" : destacado ? "text-amber-800" : "text-zinc-900"}`}>
        {numero}
      </p>
      <p className="mt-0.5 text-sm font-medium leading-tight text-zinc-700">{etiqueta}</p>
    </button>
  );
}
