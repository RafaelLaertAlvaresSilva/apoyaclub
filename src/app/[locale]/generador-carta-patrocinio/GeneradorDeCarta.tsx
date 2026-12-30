"use client";

import { useMemo, useState } from "react";
import { PROPUESTAS, escribirCarta, type IdiomaCarta, type Propuesta } from "@/lib/generador-carta";
import { TEXTOS_CARTA } from "@/lib/generador-carta-textos";

/**
 * El formulario y el correo, en el navegador: lo que escribe el club no
 * sale de su ordenador.
 */
export function GeneradorDeCarta({ idioma, deportes }: { idioma: IdiomaCarta; deportes: { clave: string; nombre: string }[] }) {
  const tx = TEXTOS_CARTA[idioma];
  const [club, setClub] = useState("");
  const [deporte, setDeporte] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [propuesta, setPropuesta] = useState<Propuesta>("equipacion");
  const [personas, setPersonas] = useState("");
  const [nombre, setNombre] = useState("");
  const [copiado, setCopiado] = useState(false);

  const nombreDeporte = deportes.find((d) => d.clave === deporte)?.nombre ?? "";
  const carta = useMemo(
    () => escribirCarta(idioma, { club, deporte: nombreDeporte, ciudad, empresa, propuesta, personas, nombre }),
    [idioma, club, nombreDeporte, ciudad, empresa, propuesta, personas, nombre],
  );
  const hayClub = club.trim() !== "";

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(`${tx.asunto}: ${carta.asunto}\n\n${carta.cuerpo}`);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    } catch {
      setCopiado(false);
    }
  };
  const mailto = `mailto:?subject=${encodeURIComponent(carta.asunto)}&body=${encodeURIComponent(carta.cuerpo)}`;

  const campo = "h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 text-zinc-900";
  const etiqueta = "mb-1 block text-sm font-semibold text-zinc-700";

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="grid content-start gap-4 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
        <label className="block">
          <span className={etiqueta}>{tx.campos.club}</span>
          <input value={club} onChange={(e) => setClub(e.target.value)} placeholder={tx.ejemplos.club} maxLength={80} className={campo} />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className={etiqueta}>{tx.campos.deporte}</span>
            <select value={deporte} onChange={(e) => setDeporte(e.target.value)} className={campo}>
              <option value="">{tx.campos.elegirDeporte}</option>
              {deportes.map((d) => (
                <option key={d.clave} value={d.clave}>
                  {d.nombre}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className={etiqueta}>{tx.campos.ciudad}</span>
            <input value={ciudad} onChange={(e) => setCiudad(e.target.value)} placeholder={tx.ejemplos.ciudad} maxLength={60} className={campo} />
          </label>
        </div>
        <label className="block">
          <span className={etiqueta}>{tx.campos.empresa}</span>
          <input value={empresa} onChange={(e) => setEmpresa(e.target.value)} placeholder={tx.ejemplos.empresa} maxLength={80} className={campo} />
        </label>
        <label className="block">
          <span className={etiqueta}>{tx.campos.propuesta}</span>
          <select value={propuesta} onChange={(e) => setPropuesta(e.target.value as Propuesta)} className={campo}>
            {PROPUESTAS.map((p) => (
              <option key={p} value={p}>
                {tx.propuestas[p]}
              </option>
            ))}
          </select>
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className={etiqueta}>{tx.campos.personas}</span>
            <input value={personas} onChange={(e) => setPersonas(e.target.value)} inputMode="numeric" placeholder="150" maxLength={7} className={campo} />
            <span className="mt-1 block text-xs text-zinc-500">{tx.campos.personasAyuda}</span>
          </label>
          <label className="block">
            <span className={etiqueta}>{tx.campos.nombre}</span>
            <input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder={tx.ejemplos.nombre} maxLength={60} className={campo} />
          </label>
        </div>
      </div>

      <div className="flex flex-col rounded-2xl border border-teal-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-extrabold text-titular">{tx.tuCorreo}</h2>
        {hayClub ? (
          <>
            <p className="mt-3 text-sm text-zinc-500">{tx.asunto}</p>
            <p className="font-semibold text-zinc-900">{carta.asunto}</p>
            <p className="mt-4 text-sm text-zinc-500">{tx.cuerpo}</p>
            <div className="mt-1 whitespace-pre-line rounded-lg bg-zinc-50 p-4 leading-relaxed text-zinc-800">{carta.cuerpo}</div>
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" onClick={copiar} className="inline-flex min-h-11 items-center rounded-lg bg-accion px-5 font-bold text-sobre-color hover:bg-accion-fuerte">
                {copiado ? `✓ ${tx.copiado}` : tx.copiar}
              </button>
              <a href={mailto} className="inline-flex min-h-11 items-center rounded-lg border border-zinc-300 px-5 font-semibold text-zinc-800 hover:bg-zinc-100">
                {tx.abrirCorreo}
              </a>
            </div>
          </>
        ) : (
          <p className="mt-3 rounded-lg bg-zinc-50 p-4 text-zinc-600">{tx.faltaClub}</p>
        )}
      </div>
    </div>
  );
}
