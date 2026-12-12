"use client";

import { useLocale } from "next-intl";
import { useState, useTransition } from "react";
import {
  DEPORTE_TODOS,
  PROVINCIAS_ESPANA,
  nombraElDeporte,
  yaEnApoyaClub,
  yaEnLaLista,
  type ClubCaptado,
} from "@/lib/captacion";
import { DEPORTES } from "@/lib/deportes";
import type { ClubDeGoogle } from "@/lib/google-places";
import { CLASES_ESTADO, type EstadoProspecto } from "@/lib/prospectos";
import { apuntarClubDeGoogle } from "../actions";
import { ETIQUETA_CAPTACION } from "./etiquetas";

type Props = {
  lista: Pick<ClubCaptado, "nombre" | "telefono" | "googleId" | "estado">[];
  /** Los nombres de los clubes que ya usan ApoyaClub. */
  registrados: string[];
  busquedasDelMes: number;
  /** Para la vista previa: otra dirección que devuelva datos de prueba. */
  urlApi?: string;
};

const clasesCampo =
  "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100";

type Estado = "nada" | "apuntando" | "apuntado" | "error";

/**
 * Buscar clubes en Google por deporte, provincia y ciudad (Rafael,
 * 12/12/2026). Lo que se apunta pasa a la lista de abajo con su correo y
 * sus redes, leídos de su web.
 */
export function BuscadorDeClubes({ lista, registrados, busquedasDelMes, urlApi }: Props) {
  const locale = useLocale();
  const [deporte, setDeporte] = useState<string>(DEPORTE_TODOS);
  const [provincia, setProvincia] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [clubes, setClubes] = useState<ClubDeGoogle[] | null>(null);
  const [consulta, setConsulta] = useState("");
  const [siguiente, setSiguiente] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [buscando, setBuscando] = useState(false);
  const [estados, setEstados] = useState<Record<string, Estado>>({});
  const [yaEstaban, setYaEstaban] = useState<Record<string, EstadoProspecto>>({});
  const [busquedas, setBusquedas] = useState(busquedasDelMes);
  const [, empezar] = useTransition();
  const [enLote, setEnLote] = useState<{ hechos: number; total: number } | null>(null);
  // El deporte con el que se hizo la búsqueda (no el que esté elegido ahora en el desplegable).
  const [deporteBuscado, setDeporteBuscado] = useState<string>(DEPORTE_TODOS);
  const [soloDelDeporte, setSoloDelDeporte] = useState(true);

  async function buscar(pagina: string | null) {
    setBuscando(true);
    setError(null);
    try {
      const respuesta = await fetch(urlApi ?? `/${locale}/admin/captacion/api`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ deporte, provincia, ciudad, pagina }),
      });
      const datos = (await respuesta.json()) as {
        clubes?: ClubDeGoogle[];
        siguiente?: string | null;
        consulta?: string;
        error?: string;
        prueba?: boolean;
      };
      if (!respuesta.ok || !datos.clubes) {
        setError(datos.error ?? "No se ha podido buscar.");
        return;
      }
      setClubes((antes) => (pagina && antes ? [...antes, ...datos.clubes!] : datos.clubes!));
      setSiguiente(datos.siguiente ?? null);
      setConsulta(datos.consulta ?? "");
      if (!pagina) setDeporteBuscado(deporte);
      if (!datos.prueba) setBusquedas((n) => n + 1);
    } catch {
      setError("No se ha podido buscar.");
    } finally {
      setBuscando(false);
    }
  }

  function situacion(club: ClubDeGoogle): { enLista: EstadoProspecto | null; enApoyaClub: boolean } {
    const deLaLista = yaEnLaLista(lista, { nombre: club.nombre, telefono: club.telefono, googleId: club.googleId });
    return {
      enLista: yaEstaban[club.googleId] ?? deLaLista?.estado ?? null,
      enApoyaClub: yaEnApoyaClub(registrados, club.nombre),
    };
  }

  async function apuntar(club: ClubDeGoogle) {
    setEstados((e) => ({ ...e, [club.googleId]: "apuntando" }));
    const r = await apuntarClubDeGoogle(club, deporteBuscado === DEPORTE_TODOS ? null : deporteBuscado);
    if ("yaEstaba" in r) {
      setYaEstaban((y) => ({ ...y, [club.googleId]: r.yaEstaba }));
      setEstados((e) => ({ ...e, [club.googleId]: "nada" }));
      return;
    }
    setEstados((e) => ({ ...e, [club.googleId]: "ok" in r ? "apuntado" : "error" }));
  }

  // Google mezcla clubes de otros deportes y hasta tiendas: se apartan los que no lo nombran.
  const filtrando = soloDelDeporte && deporteBuscado !== DEPORTE_TODOS;
  const mostrados = filtrando ? (clubes ?? []).filter((c) => nombraElDeporte(c.nombre, deporteBuscado)) : (clubes ?? []);
  const ocultos = (clubes?.length ?? 0) - mostrados.length;

  const nuevos = mostrados.filter((c) => {
    const s = situacion(c);
    return !s.enLista && !s.enApoyaClub && (estados[c.googleId] ?? "nada") === "nada";
  });

  function apuntarTodos() {
    const pendientes = [...nuevos];
    setEnLote({ hechos: 0, total: pendientes.length });
    empezar(async () => {
      for (const [i, club] of pendientes.entries()) {
        await apuntar(club);
        setEnLote({ hechos: i + 1, total: pendientes.length });
      }
      setEnLote(null);
    });
  }

  return (
    <section className="flex flex-col gap-5 rounded-xl border border-zinc-200 border-l-[6px] border-l-teal-600 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-bold text-zinc-900">Buscar clubes en Google</h2>
        <p className="text-xs text-zinc-500">
          {busquedas} búsquedas este mes desde el admin · cada página de 20 resultados cuenta una
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-end">
        <label className="text-sm font-semibold text-zinc-700">
          Deporte
          <select value={deporte} onChange={(e) => setDeporte(e.target.value)} className={`mt-1 ${clasesCampo}`}>
            <option value={DEPORTE_TODOS}>Todos los deportes</option>
            {DEPORTES.map((d) => (
              <option key={d.clave} value={d.clave}>
                {d.nombre}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-semibold text-zinc-700">
          Provincia
          <select value={provincia} onChange={(e) => setProvincia(e.target.value)} className={`mt-1 ${clasesCampo}`}>
            <option value="">Elige una provincia</option>
            {PROVINCIAS_ESPANA.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-semibold text-zinc-700">
          Ciudad (opcional)
          <input
            value={ciudad}
            onChange={(e) => setCiudad(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (provincia || ciudad.trim()) && buscar(null)}
            placeholder="Ej.: Elche"
            maxLength={80}
            className={`mt-1 ${clasesCampo}`}
          />
        </label>
        <button
          type="button"
          onClick={() => buscar(null)}
          disabled={buscando || (!provincia && !ciudad.trim())}
          className="rounded-lg bg-accion px-5 py-2 text-sm font-semibold text-sobre-color hover:bg-accion-fuerte disabled:opacity-50"
        >
          {buscando ? "Buscando…" : "Buscar"}
        </button>
      </div>
      {error && <p className="text-sm font-semibold text-red-700">{error}</p>}

      {clubes && (
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-4">
            <div className="flex flex-col gap-1">
              <p className="text-sm text-zinc-600">
                <b className="text-zinc-900">{mostrados.length} clubes</b> para «{consulta}» · {nuevos.length} nuevos
              </p>
              {deporteBuscado !== DEPORTE_TODOS && (
                <label className="flex items-center gap-2 text-xs text-zinc-600">
                  <input
                    type="checkbox"
                    checked={soloDelDeporte}
                    onChange={(e) => setSoloDelDeporte(e.target.checked)}
                    className="size-4 accent-teal-700"
                  />
                  Solo los que nombran el deporte
                  {filtrando && ocultos > 0 && <span className="text-zinc-400">({ocultos} ocultos)</span>}
                </label>
              )}
            </div>
            {nuevos.length > 1 && (
              <button
                type="button"
                onClick={apuntarTodos}
                disabled={enLote !== null}
                className="rounded-lg border border-teal-600 bg-teal-50 px-3 py-1.5 text-sm font-semibold text-teal-800 hover:bg-teal-100 disabled:opacity-60"
              >
                {enLote ? `Apuntando ${enLote.hechos} de ${enLote.total}…` : `Apuntar los ${nuevos.length} nuevos`}
              </button>
            )}
          </div>

          {mostrados.length === 0 ? (
            <p className="text-sm text-zinc-600">
              {ocultos > 0
                ? "Ninguno lleva el deporte en el nombre. Quita la marca de «Solo los que nombran el deporte» para verlos todos."
                : "Google no ha encontrado clubes con esa búsqueda. Prueba sin ciudad o con otro deporte."}
            </p>
          ) : (
            <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {mostrados.map((club) => {
                const { enLista, enApoyaClub } = situacion(club);
                const estado = estados[club.googleId] ?? "nada";
                const apagado = (enLista !== null && estado !== "apuntado") || enApoyaClub;
                return (
                  <li
                    key={club.googleId}
                    className={`flex flex-col gap-2 rounded-xl border p-4 ${apagado ? "border-zinc-200 bg-zinc-50" : "border-zinc-200 bg-white"}`}
                  >
                    {(enApoyaClub || (enLista && estado !== "apuntado")) && (
                      <p className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-zinc-700">
                        {enApoyaClub ? (
                          <span className="rounded-full bg-teal-100 px-2 py-0.5 text-teal-800">Ya usa ApoyaClub</span>
                        ) : (
                          <>
                            Ya en tu lista
                            <span className={`rounded-full px-2 py-0.5 ${CLASES_ESTADO[enLista!]}`}>
                              {ETIQUETA_CAPTACION[enLista!]}
                            </span>
                          </>
                        )}
                      </p>
                    )}
                    <p className="font-bold leading-tight text-zinc-900">{club.nombre}</p>
                    <p className="text-xs text-zinc-500">
                      {[club.ciudad, club.provincia].filter(Boolean).join(" · ") || club.direccion}
                    </p>
                    <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm">
                      {club.telefono ? (
                        <a href={`tel:${club.telefono.replace(/\s+/g, "")}`} className="font-semibold text-teal-800">
                          {club.telefono}
                        </a>
                      ) : (
                        <span className="text-zinc-400">Sin teléfono</span>
                      )}
                      {club.web && (
                        <a href={club.web} target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">
                          Web
                        </a>
                      )}
                      {club.enlaceMapa && (
                        <a href={club.enlaceMapa} target="_blank" rel="noopener noreferrer" className="text-zinc-600 underline">
                          Maps
                        </a>
                      )}
                    </div>
                    {!apagado && (
                      <button
                        type="button"
                        disabled={estado !== "nada" && estado !== "error"}
                        onClick={() => empezar(() => apuntar(club))}
                        className="mt-auto self-start rounded-lg border border-teal-300 bg-teal-50 px-3 py-1.5 text-sm font-semibold text-teal-800 hover:bg-teal-100 disabled:opacity-70"
                      >
                        {estado === "apuntando"
                          ? "Apuntando y leyendo su web…"
                          : estado === "apuntado"
                            ? "✓ Apuntado"
                            : estado === "error"
                              ? "No se pudo. Reintentar"
                              : "+ Apuntar"}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}

          {siguiente && (
            <button
              type="button"
              onClick={() => buscar(siguiente)}
              disabled={buscando}
              className="self-start text-sm font-semibold text-teal-800 underline disabled:opacity-50"
            >
              {buscando ? "Buscando…" : "Ver 20 más"}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
