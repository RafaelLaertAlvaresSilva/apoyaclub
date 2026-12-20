"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { useState, useSyncExternalStore } from "react";
import { clasesInput } from "@/app/[locale]/panel/components/SeccionCard";
import { filtrosAQueryString, RADIOS_KM } from "@/lib/buscar-params";
import { etiquetador } from "@/lib/etiquetas-traducidas";
import { simboloDeMoneda } from "@/lib/format";
import {
  CATEGORIAS_NECESIDAD,
  FORMAS_COLABORACION,
  NIVELES_PATROCINIO,
  OBJETIVOS_OPORTUNIDAD,
  PERIODOS_OPORTUNIDAD,
  TIPOS_OPORTUNIDAD,
} from "@/lib/opportunities";
import { BANDERA_DEL_PAIS, PAISES } from "@/lib/paises";
import type { FiltrosBusqueda, VistaBusqueda } from "@/lib/search-types";
import type {
  BudgetPeriod,
  CategoriaNecesidad,
  CollaborationType,
  ObjectiveTag,
  OpportunityType,
  SponsorLevel,
  TeamLevel,
} from "@/lib/types";

const NIVELES_EQUIPO: { id: TeamLevel; etiqueta: string }[] = [
  { id: "primer_equipo", etiqueta: "Primer equipo" },
  { id: "cantera", etiqueta: "Cantera" },
];

function leerListaMarcada<T extends string>(formData: FormData, campo: string): T[] {
  return formData.getAll(campo).map((valor) => String(valor)) as T[];
}

function leerFiltrosDelFormulario(formData: FormData): FiltrosBusqueda {
  const texto = (campo: string) => {
    const valor = String(formData.get(campo) ?? "").trim();
    return valor === "" ? undefined : valor;
  };
  const numero = (campo: string) => {
    const valor = texto(campo);
    if (!valor) return undefined;
    const n = Number.parseFloat(valor);
    return Number.isFinite(n) && n >= 0 ? n : undefined;
  };

  return {
    pais: (texto("pais") as FiltrosBusqueda["pais"]) ?? "todos",
    provincia: texto("provincia"),
    ubicacion: texto("ubicacion"),
    radioKm: numero("radio"),
    deporte: texto("deporte"),
    categoria: texto("categoria"),
    genero: texto("genero"),
    nivelEquipo: texto("nivel") as TeamLevel | undefined,
    tipos: leerListaMarcada<OpportunityType>(formData, "tipo"),
    presupuestoMin: numero("min"),
    presupuestoMax: numero("max"),
    periodo: texto("periodo") as BudgetPeriod | undefined,
    formasColaboracion: leerListaMarcada<CollaborationType>(formData, "forma"),
    objetivos: leerListaMarcada<ObjectiveTag>(formData, "objetivo"),
    niveles: leerListaMarcada<SponsorLevel>(formData, "patrocinio"),
    busca: (texto("busca") as FiltrosBusqueda["busca"]) ?? "todo",
    necesidad: texto("necesidad") as CategoriaNecesidad | undefined,
    orden: (texto("orden") as FiltrosBusqueda["orden"]) ?? "novedad",
  };
}

const OPCIONES_BUSCA: { id: NonNullable<FiltrosBusqueda["busca"]>; etiqueta: string }[] = [
  { id: "todo", etiqueta: "Todo" },
  { id: "patrocinios", etiqueta: "Patrocinios" },
  { id: "necesidades", etiqueta: "Lo que necesitan" },
];

/**
 * En el ordenador, los filtros se pueden ocultar para dar todo el ancho a
 * los resultados (Rafael, 20/12/2026). Se recuerda en este navegador; si
 * no deja guardar (modo privado), se oculta solo en esta visita.
 */
const CLAVE_OCULTOS = "apoyaclub-buscar-filtros-ocultos";

function ocultosAntes(): boolean {
  try {
    return window.localStorage.getItem(CLAVE_OCULTOS) === "1";
  } catch {
    return false;
  }
}

function escucharAlmacen(aviso: () => void) {
  window.addEventListener("storage", aviso);
  return () => window.removeEventListener("storage", aviso);
}

/** Cuántos filtros hay puestos, para decirlo en el botón cuando están ocultos. */
export function contarFiltrosActivos(f: FiltrosBusqueda): number {
  const sueltos = [f.provincia, f.ubicacion, f.deporte, f.categoria, f.genero, f.nivelEquipo, f.periodo, f.necesidad];
  return (
    sueltos.filter((valor) => valor !== undefined && valor !== "").length +
    (f.presupuestoMin !== undefined ? 1 : 0) +
    (f.presupuestoMax !== undefined ? 1 : 0) +
    (f.busca && f.busca !== "todo" ? 1 : 0) +
    (f.tipos?.length ?? 0) +
    (f.formasColaboracion?.length ?? 0) +
    (f.objetivos?.length ?? 0) +
    (f.niveles?.length ?? 0)
  );
}

const clasesEtiquetaGrupo = "mb-2 block text-sm font-medium text-zinc-700";
const clasesCheckbox =
  "flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 text-sm text-zinc-700 has-checked:border-teal-500 has-checked:bg-teal-50 has-checked:text-teal-800";

export function FiltrosBuscador({
  filtrosIniciales,
  vistaInicial,
  opcionesEquipo,
  provincias,
}: {
  filtrosIniciales: FiltrosBusqueda;
  vistaInicial: VistaBusqueda;
  opcionesEquipo: { deportes: string[]; categorias: string[]; generos: string[] };
  provincias: string[];
}) {
  const t = useTranslations("buscar.filtros");
  const E = etiquetador(useTranslations("common.etiquetas"));
  const router = useRouter();
  const [abiertoEnMovil, setAbiertoEnMovil] = useState(false);
  // En el servidor no hay almacenamiento: los filtros salen, y en el
  // navegador se esconden si ya se habían ocultado antes.
  const ocultosGuardado = useSyncExternalStore(escucharAlmacen, ocultosAntes, () => false);
  const [ocultosAhora, setOcultosAhora] = useState<boolean | null>(null);
  const ocultos = ocultosAhora ?? ocultosGuardado;
  const activos = contarFiltrosActivos(filtrosIniciales);

  function cambiarOcultos(valor: boolean) {
    setOcultosAhora(valor);
    try {
      window.localStorage.setItem(CLAVE_OCULTOS, valor ? "1" : "0");
    } catch {
      // Sin almacenamiento: vale solo para esta visita.
    }
  }
  // La moneda del presupuesto: la del país elegido (reales en Brasil).
  // Con todos los países mezclados, euros.
  const moneda = simboloDeMoneda(filtrosIniciales.pais === "todos" ? null : filtrosIniciales.pais);

  // El formulario se renderiza dos veces (cajón en móvil, barra lateral
  // en escritorio) para poder mostrar solo uno según el tamaño de
  // pantalla, así que cada manejador recibe su propio `<form>` desde el
  // evento en vez de depender de una única ref compartida entre ambas
  // instancias.
  function aplicar(formulario: HTMLFormElement) {
    const filtros = leerFiltrosDelFormulario(new FormData(formulario));
    router.push(`/buscar?${filtrosAQueryString(filtros, vistaInicial)}`, { scroll: false });
    setAbiertoEnMovil(false);
  }

  function limpiar() {
    router.push("/buscar", { scroll: false });
    setAbiertoEnMovil(false);
  }

  const contenido = (
    <form
      onSubmit={(evento) => {
        evento.preventDefault();
        aplicar(evento.currentTarget);
      }}
      className="space-y-5"
    >
      {/* Lo primero, porque parte la búsqueda en dos mundos que no se
          parecen en nada: la empresa que viene a gastar presupuesto de
          marketing no quiere ver "necesitamos un fisio" entre las
          lonas, y el fisio no quiere ver las lonas. */}
      <div>
        <p className={clasesEtiquetaGrupo}>{t("queBuscas")}</p>
        <div className="grid grid-cols-3 overflow-hidden rounded-lg border border-zinc-300">
          {OPCIONES_BUSCA.map((opcion) => (
            <label
              key={opcion.id}
              className="cursor-pointer border-r border-zinc-200 px-2 py-2 text-center text-xs font-medium text-zinc-600 last:border-r-0 has-checked:bg-accion has-checked:text-sobre-color"
            >
              <input
                type="radio"
                name="busca"
                value={opcion.id}
                defaultChecked={(filtrosIniciales.busca ?? "todo") === opcion.id}
                // Se aplica al pulsarlo, como los desplegables de abajo.
                // Sin esto, en el ordenador —donde no había botón de
                // buscar— pulsar "Lo que necesitan" no hacía nada, y el
                // filtro por tipo de servicio, que solo aparece dentro de
                // esa pestaña, era inalcanzable.
                onChange={(evento) => aplicar(evento.currentTarget.form!)}
                className="sr-only"
              />
              {E.busca(opcion.id)}
            </label>
          ))}
        </div>

        {/* Solo tiene sentido dentro de las necesidades. Se deja
            siempre en el DOM para que el valor no se pierda al cambiar
            de pestaña sin querer, pero oculto cuando no toca. */}
        <div className={(filtrosIniciales.busca ?? "todo") === "necesidades" ? "mt-2" : "hidden"}>
          <select
            name="necesidad"
            defaultValue={filtrosIniciales.necesidad ?? ""}
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900"
          >
            <option value="">{t("cualquierServicio")}</option>
            {CATEGORIAS_NECESIDAD.map((categoria) => (
              <option key={categoria.id} value={categoria.id}>
                {E.categoriaNecesidad(categoria.id)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <p className={clasesEtiquetaGrupo}>{t("ubicacion")}</p>
        <div className="space-y-2">
          {/* El país primero: por defecto, el de la web por la que se
              entra; se cambia aquí para ver otro o todos. Al cambiarlo
              se quita la provincia, que es de otro país. */}
          <select
            name="pais"
            aria-label={t("pais")}
            defaultValue={filtrosIniciales.pais ?? "todos"}
            onChange={(evento) => {
              const formulario = evento.currentTarget.form!;
              const provincia = formulario.elements.namedItem("provincia");
              if (provincia instanceof HTMLSelectElement) provincia.value = "";
              aplicar(formulario);
            }}
            className={clasesInput}
          >
            {PAISES.map((pais) => (
              <option key={pais} value={pais}>
                {BANDERA_DEL_PAIS[pais]} {t(`paises.${pais}`)}
              </option>
            ))}
            <option value="todos">{t("paises.todos")}</option>
          </select>
          <select
            name="provincia" aria-label={t("ubicacion")}
            defaultValue={filtrosIniciales.provincia ?? ""}
            onChange={(evento) => aplicar(evento.currentTarget.form!)}
            className={clasesInput}
          >
            <option value="">{t("todaEspana")}</option>
            {provincias.map((provincia) => (
              <option key={provincia} value={provincia}>
                {provincia}
              </option>
            ))}
          </select>
          <input
            name="ubicacion" aria-label={t("ubicacionPlaceholder")}
            placeholder={t("ubicacionPlaceholder")}
            defaultValue={filtrosIniciales.ubicacion ?? ""}
            className={clasesInput}
          />
          <select name="radio" aria-label={t("radioEtiqueta")} defaultValue={filtrosIniciales.radioKm ?? ""} onChange={(evento) => aplicar(evento.currentTarget.form!)} className={clasesInput}>
            <option value="">{t("sinRadio")}</option>
            {RADIOS_KM.map((km) => (
              <option key={km} value={km}>
                {t("radio", { km })}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div>
          <p className={clasesEtiquetaGrupo}>{t("deporte")}</p>
          <select name="deporte" aria-label={t("deporte")} defaultValue={filtrosIniciales.deporte ?? ""} onChange={(evento) => aplicar(evento.currentTarget.form!)} className={clasesInput}>
            <option value="">{t("cualquiera")}</option>
            {opcionesEquipo.deportes.map((deporte) => (
              <option key={deporte} value={deporte}>
                {E.deporte(deporte)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <p className={clasesEtiquetaGrupo}>{t("categoria")}</p>
          <select name="categoria" aria-label={t("categoria")} defaultValue={filtrosIniciales.categoria ?? ""} onChange={(evento) => aplicar(evento.currentTarget.form!)} className={clasesInput}>
            <option value="">{t("cualquiera")}</option>
            {opcionesEquipo.categorias.map((categoria) => (
              <option key={categoria} value={categoria}>
                {categoria}
              </option>
            ))}
          </select>
        </div>
        <div>
          <p className={clasesEtiquetaGrupo}>{t("genero")}</p>
          <select name="genero" aria-label={t("genero")} defaultValue={filtrosIniciales.genero ?? ""} onChange={(evento) => aplicar(evento.currentTarget.form!)} className={clasesInput}>
            <option value="">{t("cualquiera")}</option>
            {opcionesEquipo.generos.map((genero) => (
              <option key={genero} value={genero}>
                {genero}
              </option>
            ))}
          </select>
        </div>
        <div>
          <p className={clasesEtiquetaGrupo}>{t("nivel")}</p>
          <select name="nivel" aria-label={t("nivel")} defaultValue={filtrosIniciales.nivelEquipo ?? ""} onChange={(evento) => aplicar(evento.currentTarget.form!)} className={clasesInput}>
            <option value="">{t("cualquiera")}</option>
            {NIVELES_EQUIPO.map((nivel) => (
              <option key={nivel.id} value={nivel.id}>
                {E.nivelEquipo(nivel.id)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <p className={clasesEtiquetaGrupo}>{t("presupuesto")}</p>
        <div className="grid grid-cols-2 gap-2">
          <input
            name="min" aria-label={t("desde", { moneda })}
            type="number"
            min={0}
            placeholder={t("desde", { moneda })}
            defaultValue={filtrosIniciales.presupuestoMin ?? ""}
            className={clasesInput}
          />
          <input
            name="max" aria-label={t("hasta", { moneda })}
            type="number"
            min={0}
            placeholder={t("hasta", { moneda })}
            defaultValue={filtrosIniciales.presupuestoMax ?? ""}
            className={clasesInput}
          />
        </div>
        <select
          name="periodo" aria-label={t("cualquierPeriodo")}
          defaultValue={filtrosIniciales.periodo ?? ""}
          onChange={(evento) => aplicar(evento.currentTarget.form!)}
          className={`${clasesInput} mt-2`}
        >
          <option value="">{t("cualquierPeriodo")}</option>
          {PERIODOS_OPORTUNIDAD.map((periodo) => (
            <option key={periodo.id} value={periodo.id}>
              {E.periodo(periodo.id)}
            </option>
          ))}
        </select>
      </div>

      <div>
        <p className={clasesEtiquetaGrupo}>{t("formaColaboracion")}</p>
        <div className="grid grid-cols-2 gap-2">
          {FORMAS_COLABORACION.map((forma) => (
            <label key={forma.id} className={clasesCheckbox}>
              <input
                type="checkbox"
                name="forma"
                value={forma.id}
                defaultChecked={filtrosIniciales.formasColaboracion?.includes(forma.id) ?? false}
                onChange={(evento) => aplicar(evento.currentTarget.form!)}
                className="rounded border-zinc-300 text-teal-600 focus:ring-accion-tinta"
              />
              {E.formaColaboracion(forma.id)}
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className={clasesEtiquetaGrupo}>{t("nivelPatrocinador")}</p>
        <div className="grid grid-cols-1 gap-2">
          {NIVELES_PATROCINIO.map((nivel) => (
            <label key={nivel.id} className={clasesCheckbox} title={E.nivelPatrocinioAyuda(nivel.id)}>
              <input
                type="checkbox"
                name="patrocinio"
                value={nivel.id}
                defaultChecked={filtrosIniciales.niveles?.includes(nivel.id) ?? false}
                onChange={(evento) => aplicar(evento.currentTarget.form!)}
                className="rounded border-zinc-300 text-teal-600 focus:ring-accion-tinta"
              />
              {E.nivelPatrocinio(nivel.id)}
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className={clasesEtiquetaGrupo}>{t("tipoOportunidad")}</p>
        <div className="grid grid-cols-1 gap-2">
          {TIPOS_OPORTUNIDAD.map((tipo) => (
            <label key={tipo.id} className={clasesCheckbox}>
              <input
                type="checkbox"
                name="tipo"
                value={tipo.id}
                defaultChecked={filtrosIniciales.tipos?.includes(tipo.id) ?? false}
                onChange={(evento) => aplicar(evento.currentTarget.form!)}
                className="rounded border-zinc-300 text-teal-600 focus:ring-accion-tinta"
              />
              {E.tipoOportunidad(tipo.id)}
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className={clasesEtiquetaGrupo}>{t("objetivo")}</p>
        <div className="grid grid-cols-1 gap-2">
          {OBJETIVOS_OPORTUNIDAD.map((objetivo) => (
            <label key={objetivo.id} className={clasesCheckbox}>
              <input
                type="checkbox"
                name="objetivo"
                value={objetivo.id}
                defaultChecked={filtrosIniciales.objetivos?.includes(objetivo.id) ?? false}
                onChange={(evento) => aplicar(evento.currentTarget.form!)}
                className="rounded border-zinc-300 text-teal-600 focus:ring-accion-tinta"
              />
              {E.objetivo(objetivo.id)}
            </label>
          ))}
        </div>
      </div>

      {/* El orden vive en la barra de resultados (OPCIONES_ORDEN se reexporta desde aquí para que ambos usen la misma lista), pero el valor seleccionado se manda con este mismo formulario. */}
      <input type="hidden" name="orden" value={filtrosIniciales.orden ?? "novedad"} />

      {/* El botón de buscar, en todos los tamaños. Estaba solo en móvil
          (`lg:hidden`), y en el ordenador quedaban sin aplicar la
          localidad y el presupuesto, que son campos de escribir: la
          única forma de aplicarlos era saber que hay que pulsar Intro. */}
      <div className="flex gap-2">
        <button
          type="submit"
          className="flex-1 rounded-lg bg-accion px-4 py-2.5 text-sm font-medium text-sobre-color transition-colors hover:bg-accion-fuerte"
        >
          {t("verResultados")}
        </button>
        <button
          type="button"
          onClick={limpiar}
          className="rounded-lg border border-zinc-300 px-4 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
        >
          {t("limpiar")}
        </button>
      </div>
    </form>
  );

  return (
    <>
      {/* Móvil: botón que abre el panel de filtros en un cajón desplegable. */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setAbiertoEnMovil(true)}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700"
        >
          <IconoFiltros />
          {t("titulo")}
          {activos > 0 && <ContadorFiltros n={activos} />}
        </button>

        {abiertoEnMovil && (
          <div className="fixed inset-0 z-40 flex">
            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => setAbiertoEnMovil(false)}
              aria-hidden
            />
            <div className="relative ml-auto flex h-full w-full max-w-sm flex-col overflow-y-auto bg-white p-4 shadow-xl">
              <div className="mb-4 flex items-center justify-between">
                <p className="font-semibold text-zinc-900">{t("titulo")}</p>
                <button
                  type="button"
                  onClick={() => setAbiertoEnMovil(false)}
                  className="rounded-lg px-2 py-1 text-sm text-zinc-500 hover:bg-zinc-100"
                >
                  {t("cerrar")}
                </button>
              </div>
              {contenido}
            </div>
          </div>
        )}
      </div>

      {/* Escritorio: panel fijo en la barra lateral, que se puede
          ocultar para que los resultados ocupen todo el ancho. */}
      {ocultos ? (
        <button
          type="button"
          onClick={() => cambiarOcultos(false)}
          aria-expanded={false}
          className="hidden shrink-0 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 shadow-sm transition-colors hover:bg-zinc-50 lg:flex"
        >
          <IconoFiltros />
          {t("mostrarFiltros")}
          {activos > 0 && <ContadorFiltros n={activos} />}
        </button>
      ) : (
        <aside className="hidden w-72 shrink-0 rounded-xl border border-zinc-200 bg-white p-5 lg:block">
          <div className="mb-4 flex items-center justify-between border-b border-zinc-100 pb-3">
            <p className="flex items-center gap-2 font-semibold text-zinc-900">
              <IconoFiltros />
              {t("titulo")}
            </p>
            <button
              type="button"
              onClick={() => cambiarOcultos(true)}
              aria-expanded={true}
              className="flex items-center gap-1 rounded-lg px-2 py-1 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
            >
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
              </svg>
              {t("ocultar")}
            </button>
          </div>
          {contenido}
        </aside>
      )}
    </>
  );
}

/** Las rayas con deslizadores de "Filtros" (Lucide, licencia ISC). */
function IconoFiltros() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0" />
      <circle cx="16" cy="6" r="2" />
      <circle cx="10" cy="12" r="2" />
      <circle cx="18" cy="18" r="2" />
    </svg>
  );
}

function ContadorFiltros({ n }: { n: number }) {
  return (
    <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-accion px-1.5 text-xs font-bold text-sobre-color">
      {n}
    </span>
  );
}
