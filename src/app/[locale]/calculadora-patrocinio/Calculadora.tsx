"use client";

import { useId, useMemo, useState } from "react";
import {
  CUANTOS_INICIAL,
  NIVELES,
  REPARTO_INICIAL,
  calcular,
  importe,
  type Nivel,
} from "@/lib/calculadora-patrocinio";
import { TEXTOS_CALCULADORA, type IdiomaCalculadora } from "@/lib/calculadora-textos";

const CAMPO =
  "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-right text-base tabular-nums focus:border-accion-tinta focus:outline-none focus:ring-1 focus:ring-accion-tinta";

const COLOR_NIVEL: Record<Nivel, string> = {
  principal: "bg-amber-400",
  oficial: "bg-teal-400",
  colaborador: "bg-violet-400",
};

/**
 * La calculadora: todo se hace en el navegador y no se guarda nada (lo
 * dice la página). Los importes se escriben en euros o reales enteros.
 */
export function Calculadora({ idioma }: { idioma: IdiomaCalculadora }) {
  const tx = TEXTOS_CALCULADORA[idioma];
  const id = useId();
  const [gastos, setGastos] = useState<Record<string, string>>({});
  const [ingresos, setIngresos] = useState<Record<string, string>>({});
  const [cubrir, setCubrir] = useState(100);
  const [cuantos, setCuantos] = useState<Record<Nivel, number>>(CUANTOS_INICIAL);
  const [reparto, setReparto] = useState<Record<Nivel, number>>(REPARTO_INICIAL);

  const dinero = useMemo(
    // Con separador de miles también en «7.000 €», como se escriben en los campos.
    () =>
      new Intl.NumberFormat(tx.intl, {
        style: "currency",
        currency: tx.moneda,
        maximumFractionDigits: 0,
        useGrouping: "always",
      } as Intl.NumberFormatOptions),
    [tx.intl, tx.moneda],
  );

  const resultado = calcular({
    gastos: Object.values(gastos).map(importe),
    ingresos: Object.values(ingresos).map(importe),
    porcentajeACubrir: cubrir,
    cuantos,
    reparto,
  });

  const empezarDeNuevo = () => {
    setGastos({});
    setIngresos({});
    setCubrir(100);
    setCuantos(CUANTOS_INICIAL);
    setReparto(REPARTO_INICIAL);
  };

  const campoImporte = (
    lista: { id: string; texto: string }[],
    valores: Record<string, string>,
    cambiar: (v: Record<string, string>) => void,
  ) =>
    lista.map((campo) => (
      <div key={campo.id} className="grid grid-cols-[1fr_8.5rem] items-center gap-3">
        <label htmlFor={`${id}-${campo.id}`} className="text-sm text-zinc-700">
          {campo.texto}
        </label>
        <input
          id={`${id}-${campo.id}`}
          inputMode="numeric"
          autoComplete="off"
          placeholder="0"
          value={valores[campo.id] ?? ""}
          onChange={(e) => cambiar({ ...valores, [campo.id]: e.target.value })}
          className={CAMPO}
        />
      </div>
    ));

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-start">
      <div className="space-y-6">
        <section aria-labelledby={`${id}-paso1`} className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6">
          <h2 id={`${id}-paso1`} className="text-lg font-bold text-titular">
            {tx.paso1}
          </h2>
          <p className="mt-1 text-sm text-zinc-500">{tx.paso1Ayuda}</p>
          <div className="mt-4 space-y-3">{campoImporte(tx.gastos, gastos, setGastos)}</div>
        </section>

        <section aria-labelledby={`${id}-paso2`} className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6">
          <h2 id={`${id}-paso2`} className="text-lg font-bold text-titular">
            {tx.paso2}
          </h2>
          <p className="mt-1 text-sm text-zinc-500">{tx.paso2Ayuda}</p>
          <div className="mt-4 space-y-3">{campoImporte(tx.ingresos, ingresos, setIngresos)}</div>
        </section>

        <section aria-labelledby={`${id}-paso3`} className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6">
          <h2 id={`${id}-paso3`} className="text-lg font-bold text-titular">
            {tx.paso3}
          </h2>
          <p className="mt-1 text-sm text-zinc-500">{tx.paso3Ayuda}</p>

          <label htmlFor={`${id}-cubrir`} className="mt-5 flex items-center justify-between gap-3 text-sm text-zinc-700">
            {tx.cubrir}
            <span className="whitespace-nowrap font-bold tabular-nums text-titular">{cubrir} %</span>
          </label>
          <input
            id={`${id}-cubrir`}
            type="range"
            min={10}
            max={100}
            step={5}
            value={cubrir}
            onChange={(e) => setCubrir(Number(e.target.value))}
            className="mt-2 w-full accent-teal-600"
          />

          <div className="mt-6 space-y-4">
            {NIVELES.map((nivel) => (
              <div key={nivel} className="rounded-xl border border-zinc-200 p-4">
                <p className="flex items-center gap-2 font-semibold text-titular">
                  <span aria-hidden="true" className={`h-3 w-3 rounded-full ${COLOR_NIVEL[nivel]}`} />
                  {tx.niveles[nivel].nombre}
                </p>
                <p className="mt-0.5 text-sm text-zinc-500">{tx.niveles[nivel].ejemplo}</p>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor={`${id}-${nivel}-cuantos`} className="text-xs font-medium text-zinc-600">
                      {tx.cuantos}
                    </label>
                    <input
                      id={`${id}-${nivel}-cuantos`}
                      type="number"
                      min={0}
                      max={30}
                      value={cuantos[nivel]}
                      onChange={(e) => setCuantos({ ...cuantos, [nivel]: Math.max(0, Math.min(30, Number(e.target.value) || 0)) })}
                      className={`mt-1 ${CAMPO}`}
                    />
                  </div>
                  <div>
                    <label htmlFor={`${id}-${nivel}-parte`} className="text-xs font-medium text-zinc-600">
                      {tx.partePct}
                    </label>
                    <input
                      id={`${id}-${nivel}-parte`}
                      type="number"
                      min={0}
                      max={100}
                      value={reparto[nivel]}
                      onChange={(e) => setReparto({ ...reparto, [nivel]: Math.max(0, Math.min(100, Number(e.target.value) || 0)) })}
                      className={`mt-1 ${CAMPO}`}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section aria-live="polite" className="rounded-2xl bg-brand-navy-dark p-5 text-sobre-color shadow-xl sm:p-6 lg:sticky lg:top-24">
        <h2 className="text-xl font-extrabold">{tx.resultado}</h2>

        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          <dt className="text-sobre-color/70">{tx.totalGastos}</dt>
          <dd className="text-right tabular-nums">{dinero.format(resultado.gastos)}</dd>
          <dt className="text-sobre-color/70">{tx.totalIngresos}</dt>
          <dd className="text-right tabular-nums">− {dinero.format(resultado.ingresos)}</dd>
          <dt className="text-sobre-color/70">{tx.falta}</dt>
          <dd className="text-right tabular-nums">{dinero.format(resultado.falta)}</dd>
          <dt className="font-semibold">{tx.objetivo}</dt>
          <dd className="text-right font-semibold tabular-nums text-teal-300">{dinero.format(resultado.objetivo)}</dd>
        </dl>

        {resultado.gastos === 0 ? (
          <p className="mt-6 rounded-xl bg-sobre-color/10 p-4 text-sm text-sobre-color/80">{tx.vacio}</p>
        ) : resultado.falta === 0 ? (
          <p className="mt-6 rounded-xl bg-sobre-color/10 p-4 text-sm text-sobre-color/80">{tx.sinFalta}</p>
        ) : (
          <ul className="mt-6 space-y-3">
            {resultado.niveles
              .filter((n) => n.cuantos > 0 && n.porPatrocinador > 0)
              .map((n) => (
                <li key={n.nivel} className="rounded-xl bg-sobre-color/10 p-4">
                  <p className="flex items-center gap-2 text-sm font-semibold">
                    <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${COLOR_NIVEL[n.nivel]}`} />
                    {tx.niveles[n.nivel].nombre} · {tx.patrocinadores(n.cuantos)}
                  </p>
                  <p className="mt-1 text-3xl font-extrabold tabular-nums">
                    {dinero.format(n.porPatrocinador)}
                    <span className="ml-2 text-sm font-medium text-sobre-color/70">{tx.porPatrocinador}</span>
                  </p>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-teal-300">{tx.queIncluir}</p>
                  <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm text-sobre-color/80">
                    {tx.niveles[n.nivel].incluye.map((cosa) => (
                      <li key={cosa}>{cosa}</li>
                    ))}
                  </ul>
                </li>
              ))}
          </ul>
        )}

        <p className="mt-5 text-xs leading-relaxed text-sobre-color/65">
          {tx.redondeo} {tx.nota}
        </p>
        <button
          type="button"
          onClick={empezarDeNuevo}
          className="mt-4 min-h-11 text-sm font-semibold text-teal-300 underline-offset-4 hover:underline"
        >
          {tx.ponerAcero}
        </button>
      </section>
    </div>
  );
}
