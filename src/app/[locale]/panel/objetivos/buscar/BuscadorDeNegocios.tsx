"use client";

import { BotonInformacion } from "@/components/BotonInformacion";
import { useLocale, useTranslations } from "next-intl";
import { useState, useTransition } from "react";
import { Link } from "@/i18n/navigation";
import {
  DISTANCIA_MAXIMA_KM,
  DISTANCIAS_KM,
  MAXIMO_TIPOS_POR_BUSQUEDA,
  MEZCLA_RECOMENDADA,
  TIPOS_DE_NEGOCIO,
  type DistanciaKm,
  type Negocio,
  type ResultadoPorTipo,
  type TipoDeNegocio,
} from "@/lib/buscar-empresas";
import { buscarEnLaLista, CLASES_ESTADO, type EmpresaDeLaLista, type EstadoProspecto } from "@/lib/prospectos";
import { apuntarNegocioEncontrado } from "../actions";

type Props = {
  /** Si se puede buscar (hay clave de Google o es una prueba). */
  disponible: boolean;
  quedan: number;
  ciudad: string | null;
  /** Lo que el club ya tiene en «A quién escribir», para no repetir. */
  lista?: EmpresaDeLaLista[];
  /** Para la vista previa: otra dirección que devuelva datos de prueba. */
  urlApi?: string;
};

const VISIBLES = 6;

const COLORES = [
  "bg-amber-100 text-amber-900 border-amber-300",
  "bg-sky-100 text-sky-900 border-sky-300",
  "bg-emerald-100 text-emerald-900 border-emerald-300",
  "bg-rose-100 text-rose-900 border-rose-300",
];

function Estrellas({ nota }: { nota: number }) {
  return (
    <span className="inline-flex items-center gap-1 font-semibold text-zinc-800">
      <span aria-hidden className="text-amber-500">
        ★
      </span>
      {nota.toLocaleString("es-ES", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
    </span>
  );
}

/**
 * La última búsqueda, en la memoria de la pestaña (Rafael, 9/12/2026:
 * buscaba, se iba a Tareas, volvía y la búsqueda había desaparecido).
 *
 * Vive en el propio módulo, no en el navegador ni en la base de datos:
 * se mantiene mientras el club se mueve por el panel y se pierde al
 * recargar o cerrar la pestaña. Así no se guarda ningún dato de Google
 * (sus condiciones no lo permiten) y el club tampoco gasta otra
 * búsqueda por haber mirado sus tareas.
 */
type MemoriaDeLaBusqueda = {
  elegidos: TipoDeNegocio[];
  distancia: DistanciaKm;
  localidad: string;
  resultados: ResultadoPorTipo[] | null;
  prueba: boolean;
  quedan: number;
  /** Los negocios ya apuntados en "A quién escribir", por su id. */
  apuntados: Set<string>;
};
let memoria: MemoriaDeLaBusqueda | null = null;
function guardarEnMemoria(nueva: MemoriaDeLaBusqueda) {
  memoria = nueva;
}

function TarjetaNegocio({
  negocio,
  sector,
  lista,
}: {
  negocio: Negocio;
  sector: string;
  lista: EmpresaDeLaLista[];
}) {
  const t = useTranslations("panel.buscarEmpresas");
  const tObjetivos = useTranslations("panel.objetivos");
  const [estado, setEstado] = useState<"nada" | "apuntado" | "error">(() =>
    memoria?.apuntados.has(negocio.id) ? "apuntado" : "nada",
  );
  // Si ya estaba en la lista del club: cuando se pintó la página, o lo
  // que contesta el servidor al intentar apuntarla.
  const [yaEstaba, setYaEstaba] = useState<EstadoProspecto | null>(
    () => buscarEnLaLista(lista, { nombre: negocio.nombre, telefono: negocio.telefono })?.estado ?? null,
  );
  const [pendiente, empezar] = useTransition();
  const enLista = yaEstaba !== null && estado !== "apuntado";

  return (
    <li
      className={`flex flex-col gap-3 rounded-xl border bg-white p-4 shadow-sm ${
        enLista ? "border-zinc-300 bg-zinc-50" : "border-zinc-200"
      }`}
    >
      <div>
        {enLista && (
          <p className="mb-2 flex flex-wrap items-center gap-1.5 text-xs font-bold text-zinc-700">
            {t("enTuLista")}
            <span className={`rounded-full px-2 py-0.5 ${CLASES_ESTADO[yaEstaba]}`}>
              {tObjetivos(`estados.${yaEstaba}`)}
            </span>
          </p>
        )}
        {negocio.patrocina && (
          <p
            title={negocio.patrocina === "otro" ? t("patrocina.otroAyuda") : undefined}
            className={`mb-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${
              negocio.patrocina === "otro" ? "bg-amber-100 text-amber-900" : "bg-teal-100 text-teal-900"
            }`}
          >
            <span aria-hidden>★</span>
            {negocio.patrocina === "otro" ? t("patrocina.otro") : t("patrocina.vuestro")}
          </p>
        )}
        <p className="font-bold leading-tight text-zinc-900">{negocio.nombre}</p>
        <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-600">
          {negocio.nota !== null && (
            <span>
              <Estrellas nota={negocio.nota} />{" "}
              <span className="text-zinc-500">({t("resenas", { n: negocio.resenas })})</span>
            </span>
          )}
          {negocio.distanciaKm !== null && (
            <span>{t("distancia", { km: negocio.distanciaKm.toLocaleString("es-ES") })}</span>
          )}
        </p>
        {negocio.direccion && <p className="mt-1 text-sm text-zinc-500">{negocio.direccion}</p>}
      </div>
      <div className="mt-auto flex flex-wrap gap-2">
        {negocio.telefono && (
          <a
            href={`tel:${negocio.telefono.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-accion px-3 py-1.5 text-sm font-semibold text-sobre-color hover:bg-accion-fuerte"
          >
            📞 {negocio.telefono}
          </a>
        )}
        {enLista ? (
          <Link
            href="/panel/objetivos"
            className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm font-semibold text-zinc-700 hover:border-zinc-400"
          >
            {t("verEnTuLista")}
          </Link>
        ) : (
          <button
            type="button"
            disabled={pendiente || estado === "apuntado"}
            onClick={() =>
              empezar(async () => {
                const r = await apuntarNegocioEncontrado({
                  nombre: negocio.nombre,
                  sector,
                  telefono: negocio.telefono,
                  direccion: negocio.direccion,
                });
                if ("yaEstaba" in r) {
                  setYaEstaba(r.yaEstaba);
                  return;
                }
                const bien = "ok" in r;
                if (bien) memoria?.apuntados.add(negocio.id);
                setEstado(bien ? "apuntado" : "error");
              })
            }
            className="rounded-lg border border-teal-300 bg-teal-50 px-3 py-1.5 text-sm font-semibold text-teal-800 hover:bg-teal-100 disabled:opacity-70"
          >
            {estado === "apuntado" ? t("apuntado") : t("apuntar")}
          </button>
        )}
        {negocio.enlaceMapa && (
          <a
            href={negocio.enlaceMapa}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-semibold text-zinc-700 hover:border-zinc-400"
          >
            {t("verMapa")}
          </a>
        )}
      </div>
      {estado === "error" && <p className="text-xs text-red-700">{t("errores.apuntar")}</p>}
    </li>
  );
}

function GrupoDeNegocios({
  resultado,
  color,
  lista,
}: {
  resultado: ResultadoPorTipo;
  color: string;
  lista: EmpresaDeLaLista[];
}) {
  const t = useTranslations("panel.buscarEmpresas");
  const [todos, setTodos] = useState(false);
  const icono = TIPOS_DE_NEGOCIO.find((x) => x.id === resultado.tipo)?.icono;
  const nombre = t(`tipos.${resultado.tipo}.nombre`);
  const visibles = todos ? resultado.negocios : resultado.negocios.slice(0, VISIBLES);

  return (
    <section>
      <h3 className="flex items-center gap-3 text-lg font-bold text-zinc-900">
        <span className={`flex size-9 items-center justify-center rounded-lg border text-lg ${color}`}>{icono}</span>
        {nombre}
        <span className="text-sm font-medium text-zinc-500">{t("encontrados", { n: resultado.negocios.length })}</span>
      </h3>
      {resultado.negocios.length === 0 ? (
        <p className="mt-3 text-sm text-zinc-600">{t("ninguno")}</p>
      ) : (
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visibles.map((negocio) => (
            <TarjetaNegocio key={negocio.id} negocio={negocio} sector={nombre} lista={lista} />
          ))}
        </ul>
      )}
      {!todos && resultado.negocios.length > VISIBLES && (
        <button
          type="button"
          onClick={() => setTodos(true)}
          className="mt-3 text-sm font-semibold text-teal-800 underline"
        >
          {t("verMas", { n: resultado.negocios.length - VISIBLES })}
        </button>
      )}
    </section>
  );
}

/**
 * La pantalla de «Buscar negocios cerca de mi club» (Rafael, 3/12/2026).
 * Ver `lib/buscar-empresas.ts`.
 */
export function BuscadorDeNegocios({ disponible, quedan: quedanAlEmpezar, ciudad, lista = [], urlApi }: Props) {
  const t = useTranslations("panel.buscarEmpresas");
  const locale = useLocale();
  const [elegidos, setElegidos] = useState<TipoDeNegocio[]>(() => memoria?.elegidos ?? []);
  const [distancia, setDistancia] = useState<DistanciaKm>(() => memoria?.distancia ?? DISTANCIA_MAXIMA_KM);
  const [localidad, setLocalidad] = useState(() => memoria?.localidad ?? "");
  const otraLocalidad = localidad.trim().length >= 2 ? localidad.trim() : null;
  const [resultados, setResultados] = useState<ResultadoPorTipo[] | null>(() => memoria?.resultados ?? null);
  const [prueba, setPrueba] = useState(() => memoria?.prueba ?? false);
  // Lo que dice el servidor manda; la memoria solo si es más baja (una
  // búsqueda que el servidor aún no había contado al pintar la página).
  const [quedan, setQuedan] = useState(() => Math.min(quedanAlEmpezar, memoria?.quedan ?? quedanAlEmpezar));
  const [error, setError] = useState<string | null>(null);
  const [buscando, setBuscando] = useState(false);

  function alternar(tipo: TipoDeNegocio) {
    setElegidos((actuales) =>
      actuales.includes(tipo)
        ? actuales.filter((x) => x !== tipo)
        : actuales.length >= MAXIMO_TIPOS_POR_BUSQUEDA
          ? actuales
          : [...actuales, tipo],
    );
  }

  async function buscar() {
    setBuscando(true);
    setError(null);
    try {
      const respuesta = await fetch(urlApi ?? `/${locale}/panel/objetivos/buscar/api`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tipos: elegidos, distancia, localidad: otraLocalidad }),
      });
      const datos = (await respuesta.json()) as {
        resultados?: ResultadoPorTipo[];
        quedan?: number;
        prueba?: boolean;
        error?: string;
      };
      if (!respuesta.ok || !datos.resultados) {
        setError(datos.error ?? t("errores.google"));
      } else {
        setResultados(datos.resultados);
        setPrueba(Boolean(datos.prueba));
        guardarEnMemoria({
          elegidos,
          distancia,
          localidad,
          resultados: datos.resultados,
          prueba: Boolean(datos.prueba),
          quedan: typeof datos.quedan === "number" ? datos.quedan : quedan,
          apuntados: new Set(),
        });
      }
      if (typeof datos.quedan === "number") setQuedan(datos.quedan);
    } catch {
      setError(t("errores.google"));
    } finally {
      setBuscando(false);
    }
  }

  if (!disponible) {
    return (
      <div className="rounded-xl border-2 border-amber-300 bg-amber-50 p-5 text-amber-900">
        <p className="font-bold">{t("pronto.titulo")}</p>
        <p className="mt-1 text-sm">{t("pronto.texto")}</p>
      </div>
    );
  }

  const llenos = elegidos.length >= MAXIMO_TIPOS_POR_BUSQUEDA;

  return (
    <div className="flex flex-col gap-8">
      <section className="tonal tonal-auto rounded-xl border border-(--tono-borde) border-l-[6px] border-l-(--tono-fuerte) bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-bold text-zinc-900">
          {t("elige.titulo")}{" "}
          <BotonInformacion
            texto={t("elige.texto", { maximo: MAXIMO_TIPOS_POR_BUSQUEDA, ciudad: ciudad ?? t("tuZona") })}
          />
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {TIPOS_DE_NEGOCIO.map((tipo) => {
            const activo = elegidos.includes(tipo.id);
            return (
              <button
                key={tipo.id}
                type="button"
                aria-pressed={activo}
                disabled={!activo && llenos}
                onClick={() => alternar(tipo.id)}
                className={`inline-flex items-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-semibold transition-colors disabled:opacity-40 ${
                  activo
                    ? "border-teal-600 bg-teal-600 text-sobre-color"
                    : "border-zinc-200 bg-white text-zinc-800 hover:border-zinc-300"
                }`}
              >
                <span aria-hidden>{tipo.icono}</span>
                {t(`tipos.${tipo.id}.nombre`)}
              </button>
            );
          })}
        </div>
        {/* Hasta dónde (12/12/2026): la distancia, u otra localidad. */}
        <div className="mt-5 flex flex-col gap-3 rounded-lg bg-zinc-50 p-3 sm:flex-row sm:items-center sm:gap-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-zinc-700">{t("zona.hasta")}</span>
            <div role="group" aria-label={t("zona.hasta")} className="inline-flex overflow-hidden rounded-lg border border-zinc-300 bg-white">
              {DISTANCIAS_KM.map((km) => {
                const activa = !otraLocalidad && distancia === km;
                return (
                  <button
                    key={km}
                    type="button"
                    aria-pressed={activa}
                    disabled={Boolean(otraLocalidad)}
                    onClick={() => setDistancia(km)}
                    className={`px-3 py-1.5 text-sm font-semibold transition-colors disabled:opacity-40 ${
                      activa ? "bg-teal-600 text-sobre-color" : "text-zinc-700 hover:bg-zinc-100"
                    }`}
                  >
                    {t("zona.km", { n: km })}
                  </button>
                );
              })}
            </div>
          </div>
          <label className="flex flex-1 flex-wrap items-center gap-2 text-sm font-semibold text-zinc-700">
            {t("zona.otraLocalidad")}
            <input
              value={localidad}
              onChange={(evento) => setLocalidad(evento.target.value)}
              placeholder={t("zona.ejemplo")}
              maxLength={80}
              className="min-w-40 flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm font-normal text-zinc-900"
            />
          </label>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={buscar}
            disabled={elegidos.length === 0 || buscando || quedan < elegidos.length}
            className="rounded-lg bg-accion px-5 py-2.5 font-semibold text-sobre-color hover:bg-accion-fuerte disabled:opacity-50"
          >
            {buscando ? t("buscando") : otraLocalidad ? t("buscarEn", { lugar: otraLocalidad }) : t("buscar")}
          </button>
          <button
            type="button"
            onClick={() => setElegidos([...MEZCLA_RECOMENDADA])}
            className="rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-700 hover:border-zinc-400"
          >
            ✨ {t("mezcla")}
          </button>
          <span className="text-sm text-zinc-500">{t("quedan", { n: quedan })}</span>
        </div>
        {error && <p className="mt-3 text-sm font-semibold text-red-700">{error}</p>}
      </section>

      {resultados && (
        <div className="flex flex-col gap-8">
          {prueba && (
            <p className="rounded-lg bg-zinc-100 px-4 py-2 text-sm font-semibold text-zinc-700">{t("datosDePrueba")}</p>
          )}
          <div className="rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-900">
            <p className="font-bold">{t("consejo.titulo")}</p>
            <p className="mt-1">{t("consejo.texto")}</p>
            <p className="mt-2">
              <Link href="/panel/dossier" className="font-semibold underline">
                {t("consejo.dossier")}
              </Link>
            </p>
          </div>
          {resultados.map((resultado, i) => (
            <GrupoDeNegocios
              key={resultado.tipo}
              resultado={resultado}
              color={COLORES[i % COLORES.length]}
              lista={lista}
            />
          ))}
          <p className="text-xs text-zinc-500">{t("fuente")}</p>
        </div>
      )}
    </div>
  );
}
