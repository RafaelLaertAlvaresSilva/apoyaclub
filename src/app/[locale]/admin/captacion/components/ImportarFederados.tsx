"use client";

import { useLocale } from "next-intl";
import { useRef, useState } from "react";
import { yaEnLaLista, type ClubCaptado } from "@/lib/captacion";
import { FEDERACIONES_BALONMANO } from "@/lib/federaciones-balonmano";
import { importarClubFederado } from "../actions";

type ClubFederado = { id: string; nombre: string; provincia: string | null };

const clasesCampo =
  "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100";

const espera = (ms: number) => new Promise((r) => setTimeout(r, ms));
/** Entre club y club, para no cargar la web de la federación (responde 429 si se va deprisa). */
const PAUSA_MS = 2500;
const PAUSA_SI_PIDE_ESPERAR_MS = 60_000;

/**
 * Importar los clubes federados de balonmano de una federación
 * territorial (Rafael, 12/12/2026: «me importa saber cuántos clubes están
 * federados, por cuál federación»).
 */
export function ImportarFederados({
  lista,
}: {
  lista: Pick<ClubCaptado, "nombre" | "telefono" | "googleId" | "estado" | "federadoId">[];
}) {
  const locale = useLocale();
  const [federacion, setFederacion] = useState<string>("");
  const [provincia, setProvincia] = useState<string>("");
  const [clubes, setClubes] = useState<ClubFederado[] | null>(null);
  const [nombreFederacion, setNombreFederacion] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [progreso, setProgreso] = useState<{ hechos: number; total: number; nuevos: number; aviso?: string } | null>(null);
  const [importados, setImportados] = useState<Set<string>>(new Set());
  const parar = useRef(false);

  async function verClubes() {
    setCargando(true);
    setError(null);
    setClubes(null);
    setProvincia("");
    try {
      const r = await fetch(`/${locale}/admin/captacion/federacion?federacion=${federacion}`);
      const datos = (await r.json()) as { clubes?: ClubFederado[]; federacion?: string; error?: string };
      if (!r.ok || !datos.clubes) setError(datos.error ?? "No se ha podido leer la federación.");
      else {
        setClubes(datos.clubes);
        setNombreFederacion(datos.federacion ?? "");
      }
    } catch {
      setError("No se ha podido leer la federación.");
    } finally {
      setCargando(false);
    }
  }

  const estaEnLista = (c: ClubFederado) =>
    importados.has(c.id) ||
    lista.some((l) => l.federadoId === c.id) ||
    yaEnLaLista(lista, { nombre: c.nombre, telefono: null, googleId: null }) !== null;

  const enLaProvincia = (clubes ?? []).filter((c) => !provincia || c.provincia === provincia);
  const nuevos = enLaProvincia.filter((c) => !estaEnLista(c));
  const porProvincia = new Map<string, number>();
  for (const c of clubes ?? []) porProvincia.set(c.provincia ?? "Sin provincia", (porProvincia.get(c.provincia ?? "Sin provincia") ?? 0) + 1);

  async function importar() {
    parar.current = false;
    const pendientes = [...nuevos];
    let hechos = 0;
    let anadidos = 0;
    setProgreso({ hechos, total: pendientes.length, nuevos: 0 });
    for (const club of pendientes) {
      if (parar.current) break;
      let r = await importarClubFederado({ federacion: Number(federacion), ...club });
      while ("esperar" in r && !parar.current) {
        setProgreso({ hechos, total: pendientes.length, nuevos: anadidos, aviso: "La web de la federación pide ir más despacio: sigo en un minuto." });
        await espera(PAUSA_SI_PIDE_ESPERAR_MS);
        r = await importarClubFederado({ federacion: Number(federacion), ...club });
      }
      hechos += 1;
      if ("ok" in r) anadidos += 1;
      if ("ok" in r || "yaEstaba" in r) setImportados((s) => new Set(s).add(club.id));
      setProgreso({ hechos, total: pendientes.length, nuevos: anadidos, aviso: "error" in r ? `${club.nombre}: ${r.error}` : undefined });
      await espera(PAUSA_MS);
    }
    setProgreso((p) => (p ? { ...p, aviso: parar.current ? "Parado. Puedes seguir cuando quieras: no se repite nada." : "Terminado." } : p));
  }

  const trabajando = progreso !== null && progreso.hechos < progreso.total && !progreso.aviso?.startsWith("Parado");

  return (
    <section className="flex flex-col gap-4 rounded-xl border border-zinc-200 border-l-[6px] border-l-orange-500 bg-white p-5 shadow-sm">
      <div>
        <h2 className="text-lg font-bold text-zinc-900">Clubes federados de balonmano</h2>
        <p className="mt-1 text-sm text-zinc-600">
          El listado oficial de cada federación territorial: nombre, web, presidente, pabellón y equipos inscritos. Sin teléfono ni correo
          (la federación no los publica); el correo y las redes se buscan en la web del club.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
        <label className="text-sm font-semibold text-zinc-700">
          Federación
          <select value={federacion} onChange={(e) => setFederacion(e.target.value)} className={`mt-1 ${clasesCampo}`}>
            <option value="">Elige una federación</option>
            {FEDERACIONES_BALONMANO.map((f) => (
              <option key={f.id} value={f.id}>
                {f.nombre}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          onClick={verClubes}
          disabled={!federacion || cargando || trabajando}
          className="rounded-lg bg-accion px-5 py-2 text-sm font-semibold text-sobre-color hover:bg-accion-fuerte disabled:opacity-50"
        >
          {cargando ? "Leyendo la federación…" : "Ver clubes federados"}
        </button>
      </div>
      {error && <p className="text-sm font-semibold text-red-700">{error}</p>}

      {clubes && (
        <div className="flex flex-col gap-3 border-t border-zinc-100 pt-4">
          <p className="text-sm text-zinc-700">
            <b className="text-2xl font-bold text-zinc-900">{clubes.length}</b> clubes federados en {nombreFederacion}
          </p>
          {porProvincia.size > 1 && (
            <div className="flex flex-wrap gap-2">
              {[...porProvincia].map(([p, n]) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setProvincia((actual) => (actual === p ? "" : p))}
                  className={`rounded-full border px-3 py-1 text-sm font-semibold ${
                    provincia === p ? "border-teal-600 bg-teal-50 text-teal-800" : "border-zinc-300 text-zinc-700 hover:border-teal-500"
                  }`}
                >
                  {p} · {n}
                </button>
              ))}
            </div>
          )}
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm text-zinc-600">
              {enLaProvincia.length - nuevos.length} ya en tu lista · <b className="text-zinc-900">{nuevos.length} nuevos</b>
              {provincia ? ` en ${provincia}` : ""}
            </span>
            {nuevos.length > 0 && !trabajando && (
              <button
                type="button"
                onClick={importar}
                className="rounded-lg border border-teal-600 bg-teal-50 px-3 py-1.5 text-sm font-semibold text-teal-800 hover:bg-teal-100"
              >
                Importar los {nuevos.length} nuevos
              </button>
            )}
            {trabajando && (
              <button type="button" onClick={() => (parar.current = true)} className="text-sm font-semibold text-red-700 underline">
                Parar
              </button>
            )}
          </div>
          {progreso && (
            <div className="flex flex-col gap-1">
              <div className="h-2 overflow-hidden rounded-full bg-zinc-100">
                <div
                  className="h-full bg-teal-600 transition-all"
                  style={{ width: `${progreso.total ? (progreso.hechos / progreso.total) * 100 : 100}%` }}
                />
              </div>
              <p className="text-xs text-zinc-600">
                {progreso.hechos} de {progreso.total} · {progreso.nuevos} añadidos a tu lista
                {trabajando ? " · unos 3 segundos por club, para no cargar la web de la federación" : ""}
              </p>
              {progreso.aviso && <p className="text-xs font-semibold text-zinc-700">{progreso.aviso}</p>}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
