"use client";

import Image from "next/image";
import { BotonFavorito } from "@/components/Favoritos";
import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { BotonInformacion } from "@/components/BotonInformacion";
import { useRouter } from "@/i18n/navigation";
import { useEffect, useRef, useState } from "react";
import { filtrosAQueryString, OPCIONES_ORDEN } from "@/lib/buscar-params";
import { CLASES_NIVEL_PATROCINIO, esPorPlazas, plazasLibres } from "@/lib/opportunities";
import { etiquetador } from "@/lib/etiquetas-traducidas";
import { formatoDeValor, textoDelPrecio, tienePrecio } from "@/lib/format";
import { sinLineaDeDatos } from "@/lib/generador-oportunidades";
import type { AppLocale } from "@/i18n/routing";
import { BarraDePlazas } from "@/components/BarraDePlazas";
import { AvisoYInvitacion } from "./AvisoYInvitacion";
import { useEstadoFiltros } from "./EstadoFiltros";
import { ContadorFiltros, contarFiltrosActivos, IconoFiltros } from "./FiltrosBuscador";
import {
  agruparPorClub,
  type FiltrosBusqueda,
  type PaginaBusqueda,
  type ResultadoClub,
  type ResultadoOportunidad,
  type VistaBusqueda,
} from "@/lib/search-types";

const formatoDistancia = (km: number) =>
  km < 10 ? `${km.toFixed(1)} km` : `${Math.round(km)} km`;

export function ResultadosBuscador({
  filtros,
  vistaInicial,
  paginaInicial,
}: {
  filtros: FiltrosBusqueda;
  vistaInicial: VistaBusqueda;
  paginaInicial: PaginaBusqueda<ResultadoOportunidad>;
}) {
  const locale = useLocale();
  const E = etiquetador(useTranslations("common.etiquetas"));
  const t = useTranslations("buscar.resultados");
  const router = useRouter();
  const [vista, setVista] = useState<VistaBusqueda>(vistaInicial);
  const [oportunidades, setOportunidades] = useState<ResultadoOportunidad[]>(
    paginaInicial.resultados,
  );
  const [hayMas, setHayMas] = useState(paginaInicial.hayMas);
  const [total, setTotal] = useState(paginaInicial.total);
  const [cargando, setCargando] = useState(false);
  // Con los filtros ocultos (en el ordenador), los resultados ocupan todo
  // el ancho y cada oportunidad enseña su descripción completa.
  const { ocultos, cambiarOcultos } = useEstadoFiltros();
  const tFiltros = useTranslations("buscar.filtros");
  const activos = contarFiltrosActivos(filtros);

  function cambiarVista(nueva: VistaBusqueda) {
    setVista(nueva);
    // Cambia la URL para que se pueda compartir tal cual, pero sin pasar
    // por el servidor: los resultados ya están cargados en el cliente,
    // así que no hace falta otra consulta.
    const url = `/${locale}/buscar?${filtrosAQueryString(filtros, nueva)}`;
    window.history.replaceState(null, "", url);
  }

  function cambiarOrden(orden: FiltrosBusqueda["orden"]) {
    router.push(
      `/buscar?${filtrosAQueryString({ ...filtros, orden }, vista)}`,
      { scroll: false },
    );
  }

  async function cargarMas() {
    setCargando(true);
    try {
      const qs = filtrosAQueryString(filtros, vista);
      const respuesta = await fetch(
        `/api/buscar?${qs}&desde=${oportunidades.length}`,
      );
      if (!respuesta.ok) return;
      const pagina =
        (await respuesta.json()) as PaginaBusqueda<ResultadoOportunidad>;
      setOportunidades((actual) => [...actual, ...pagina.resultados]);
      setHayMas(pagina.hayMas);
      setTotal(pagina.total);
    } finally {
      setCargando(false);
    }
  }

  const clubes = vista === "club" ? agruparPorClub(oportunidades) : [];

  return (
    <div className="min-w-0 flex-1 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
        {ocultos && (
          <button
            type="button"
            onClick={() => cambiarOcultos(false)}
            aria-expanded={false}
            className="hidden items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm transition-colors hover:bg-zinc-50 lg:flex"
          >
            <IconoFiltros />
            {tFiltros("mostrarFiltros")}
            {activos > 0 && <ContadorFiltros n={activos} />}
          </button>
        )}
        <div className="flex items-center gap-1 rounded-lg border border-zinc-200 bg-white p-1">
          <BotonVista
            activo={vista === "oportunidad"}
            onClick={() => cambiarVista("oportunidad")}
          >
            {t("porOportunidad")}
          </BotonVista>
          <BotonVista
            activo={vista === "club"}
            onClick={() => cambiarVista("club")}
          >
            {t("porClub")}
          </BotonVista>
        </div>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <label htmlFor="orden" className="text-zinc-600">
            {t("ordenarPor")}
          </label>
          <select
            id="orden"
            value={filtros.orden ?? "novedad"}
            onChange={(evento) =>
              cambiarOrden(evento.target.value as FiltrosBusqueda["orden"])
            }
            className="rounded-lg border border-zinc-300 px-2 py-1.5 text-sm focus:border-accion-tinta focus:outline-none focus:ring-1 focus:ring-accion-tinta"
          >
            {OPCIONES_ORDEN.map((opcion) => (
              <option key={opcion.id} value={opcion.id}>
                {E.orden(opcion.id)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="text-sm text-zinc-600">
        {total != null
          ? t("cuenta", { total })
          : t("cuentaAproximada", { cantidad: oportunidades.length })}
      </p>

      {oportunidades.length === 0 ? (
        <EstadoVacio filtros={filtros} vista={vista} />
      ) : vista === "oportunidad" ? (
        <ul className="grid gap-3 sm:grid-cols-2">
          {oportunidades.map((oportunidad) => (
            <TarjetaOportunidad
              key={oportunidad.opportunityId}
              oportunidad={oportunidad}
              textoCompleto={ocultos}
            />
          ))}
        </ul>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {clubes.map((club) => (
            <TarjetaClub key={club.clubId} club={club} />
          ))}
        </ul>
      )}

      {hayMas && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={cargarMas}
            disabled={cargando}
            className="rounded-lg border border-zinc-300 bg-white px-6 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 disabled:opacity-50"
          >
            {cargando ? t("cargando") : t("cargarMas")}
          </button>
        </div>
      )}
    </div>
  );
}

function BotonVista({
  activo,
  onClick,
  children,
}: {
  activo: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
        activo
          ? "bg-accion text-sobre-color"
          : "text-zinc-600 hover:bg-zinc-100"
      }`}
    >
      {children}
    </button>
  );
}

function Logo({ url, nombre }: { url: string | null; nombre: string }) {
  return url ? (
    <Image
      src={url}
      alt={nombre}
      width={40}
      height={40}
      className="h-10 w-10 shrink-0 rounded-lg border border-zinc-200 bg-white object-contain p-0.5"
    />
  ) : (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-sm font-bold text-teal-700">
      {nombre.charAt(0).toUpperCase()}
    </div>
  );
}

function Ubicacion({
  ciudad,
  provincia,
  distanceKm,
}: {
  ciudad: string;
  provincia: string | null;
  distanceKm: number | null;
}) {
  const tUbicacion = useTranslations("buscar.resultados");

  return (
    <p className="text-[13px] text-zinc-600">
      {[ciudad, provincia].filter(Boolean).join(", ")}
      {distanceKm != null && (
        <span className="font-medium text-teal-700">
          {tUbicacion("distancia", { distancia: formatoDistancia(distanceKm) })}
        </span>
      )}
    </p>
  );
}

function TarjetaOportunidad({
  oportunidad,
  textoCompleto = false,
}: {
  oportunidad: ResultadoOportunidad;
  /** Con los filtros ocultos hay sitio: la descripción entera (solo en el ordenador). */
  textoCompleto?: boolean;
}) {
  const E = etiquetador(useTranslations("common.etiquetas"));
  // En la moneda del club: reales si es de Brasil, euros si no.
  const precio = formatoDeValor(useLocale() as AppLocale, oportunidad.clubCountry);
  const tTarjeta = useTranslations("buscar.resultados");
  const tPrecio = useTranslations("common.precio");
  const etiquetas = [
    E.tipoOportunidad(oportunidad.opportunityType),
    oportunidad.period ? E.periodo(oportunidad.period) : null,
    oportunidad.collaborationType
      ? E.formaColaboracion(oportunidad.collaborationType)
      : null,
  ].filter((etiqueta): etiqueta is string => !!etiqueta);
  const descripcion = oportunidad.description ? sinLineaDeDatos(oportunidad.description, oportunidad.clubName) : "";

  return (
    <li className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-4">
      <div className="flex items-start gap-3">
        <Logo url={oportunidad.clubLogoUrl} nombre={oportunidad.clubName} />
        <div className="min-w-0 flex-1">
          <Link
            href={`/club/${oportunidad.clubSlug}`}
            className="text-sm font-medium text-zinc-700 hover:underline"
          >
            {oportunidad.clubName}
          </Link>
          <Ubicacion
            ciudad={oportunidad.clubCity}
            provincia={oportunidad.clubProvince}
            distanceKm={oportunidad.distanceKm}
          />
        </div>
        <BotonFavorito
          tipo="oportunidad"
          id={oportunidad.opportunityId}
          nombre={oportunidad.title}
        />
      </div>

      {/* La miniatura, cuando la hay (migración 0052). Nada de marco
          gris cuando no: casi ninguna oportunidad tendrá foto al
          principio, y veinte huecos vacíos seguidos se ven peor que la
          lista de texto que había. */}
      {oportunidad.foto && (
        <Image
          src={oportunidad.foto}
          alt=""
          width={600}
          height={300}
          // Que la sirva Next a su tamaño: era la foto original del club
          // (1600 px o más) para una miniatura del listado.
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="aspect-[2/1] w-full rounded-lg border border-zinc-200 bg-zinc-50 object-contain"
        />
      )}

      {/* `flex-1`: si la tarjeta de al lado es más alta (lleva foto),
          esta se estira y la descripción ocupa ese hueco. */}
      <div className="flex flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-semibold text-zinc-900">{oportunidad.title}</p>
          {/* La oportunidad al revés: el club necesita esto y da
              visibilidad a cambio (migración 0038). */}
          {oportunidad.esNecesidad && (
            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
              Lo necesitan
              {oportunidad.categoriaNecesidad
                ? ` · ${E.categoriaNecesidad(oportunidad.categoriaNecesidad)}`
                : ""}
            </span>
          )}
          {oportunidad.sponsorLevel !== "libre" && (
            <span
              className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                CLASES_NIVEL_PATROCINIO[oportunidad.sponsorLevel]
              }`}
            >
              {E.nivelPatrocinio(oportunidad.sponsorLevel)}
            </span>
          )}
        </div>
        {oportunidad.teamLabel && (
          <p className="mt-0.5 text-[13px] text-zinc-600">
            {oportunidad.teamLabel}
          </p>
        )}
        {/* Sin la línea de cifras del club: repetida en cada tarjeta del
            mismo club no aporta nada (se ve en la ficha). */}
        {descripcion && (
          <>
            <DescripcionQueLlena
              texto={descripcion}
              className={textoCompleto ? "lg:hidden" : ""}
            />
            {/* En el ordenador, con los filtros ocultos: entera, y lo
                que recibe la empresa («• …») en una lista. */}
            {textoCompleto && <DescripcionCompleta texto={descripcion} />}
          </>
        )}
        {oportunidad.exclusivity && (
          <p className="mt-1 text-xs font-medium text-accion-tinta">
            {tTarjeta("exclusiva", { sector: oportunidad.exclusivity })}
          </p>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {etiquetas.map((etiqueta) => (
          <span
            key={etiqueta}
            className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600"
          >
            {etiqueta}
          </span>
        ))}
        {oportunidad.objectives.map((objetivo) => (
          <span
            key={objetivo}
            className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-700"
          >
            {E.objetivo(objetivo)}
          </span>
        ))}
      </div>

      {esPorPlazas(oportunidad) && (
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-accion-tinta">
            {tTarjeta("plazas", {
              libres: plazasLibres(oportunidad),
              total: oportunidad.slotsTotal ?? 0,
            })}
          </p>
          <BarraDePlazas
            slotsTotal={oportunidad.slotsTotal}
            slotsTaken={oportunidad.slotsTaken}
            etiqueta={oportunidad.esNecesidad ? "colaboradores" : "plazas"}
          />
        </div>
      )}

      <div className="mt-auto flex items-center justify-between pt-1">
        <p className={`font-bold ${tienePrecio(oportunidad) ? "text-lg text-teal-700" : "text-sm text-zinc-700"}`}>
          {textoDelPrecio(oportunidad, precio, { necesidad: tPrecio("necesidad"), aConvenir: tPrecio("aConvenir") })}
          {esPorPlazas(oportunidad) && tienePrecio(oportunidad) && (
            <span className="ml-1 text-[13px] font-medium text-zinc-600">
              {tTarjeta("porEmpresa")}
            </span>
          )}
          {/* Nota del IVA (Rafael, 22/12/2026): cada club pone su precio
              y no se sabe si lleva IVA. */}
          {tienePrecio(oportunidad) && (
            <span className="ml-1 align-middle font-normal">
              <BotonInformacion texto={tPrecio("notaIva")} />
            </span>
          )}
        </p>
        <span className="flex flex-wrap items-center gap-2">
          {/* Directa al detalle del acuerdo: qué recibe la empresa,
              quién hace cada cosa y con qué condiciones. Desde el
              buscador, lo que se está mirando es ESTA oportunidad, no
              el club entero; obligar a pasar por su ficha completa para
              volver a buscarla es un paso de más. */}
          <Link
            href={`/club/${oportunidad.clubSlug}/oportunidad/${oportunidad.opportunityId}`}
            className="rounded-lg border border-teal-700 px-3 py-1.5 text-xs font-medium text-teal-800 transition-colors hover:bg-teal-50"
          >
            {tTarjeta("verFicha")}
          </Link>
          <Link
            href={`/club/${oportunidad.clubSlug}`}
            className="rounded-lg bg-accion px-3 py-1.5 text-xs font-medium text-sobre-color transition-colors hover:bg-accion-fuerte"
          >
            {tTarjeta("verClub")}
          </Link>
        </span>
      </div>
    </li>
  );
}

/**
 * La descripción de la tarjeta, que ocupa todo el hueco que tiene.
 *
 * Rafael, 20/12/2026: una tarjeta sin foto al lado de otra con foto queda
 * igual de alta (está bien), pero enseñaba dos líneas y «…» con medio
 * hueco vacío. Ahora el texto va en una caja que crece con la tarjeta y
 * se cortan las líneas que quepan en ella; como mínimo, dos.
 */
function DescripcionQueLlena({ texto, className = "" }: { texto: string; className?: string }) {
  const caja = useRef<HTMLDivElement>(null);
  const [lineas, setLineas] = useState(2);

  useEffect(() => {
    const elemento = caja.current;
    if (!elemento) return;
    const medir = () => {
      const parrafo = elemento.firstElementChild as HTMLElement | null;
      const alto = Number.parseFloat(getComputedStyle(parrafo ?? elemento).lineHeight) || 20;
      setLineas(Math.max(2, Math.floor(elemento.clientHeight / alto)));
    };
    medir();
    const observador = new ResizeObserver(medir);
    observador.observe(elemento);
    return () => observador.disconnect();
  }, []);

  return (
    <div ref={caja} className={`relative mt-1 min-h-10 flex-1 ${className}`}>
      <p
        className="absolute inset-x-0 top-0 overflow-hidden text-sm leading-5 text-zinc-600"
        style={{ display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: lineas }}
      >
        {texto}
      </p>
    </div>
  );
}

/**
 * La descripción entera de una oportunidad. Las que salen del generador
 * llevan lo que recibe la empresa como «• uno. • otro.» seguido: aquí se
 * pone cada cosa en su línea, que se lee de un vistazo.
 */
function DescripcionCompleta({ texto }: { texto: string }) {
  const [inicio, ...puntos] = texto.split(/\s*•\s*/);
  // Lo que va detrás del último punto («Las condiciones concretas se
  // acuerdan con el club.») no es parte de la lista: va aparte.
  let cierre = "";
  if (puntos.length > 0) {
    const ultimo = puntos[puntos.length - 1];
    const corte = ultimo.search(/\.\s+[A-ZÁÉÍÓÚÑ]/);
    if (corte !== -1) {
      puntos[puntos.length - 1] = ultimo.slice(0, corte + 1);
      cierre = ultimo.slice(corte + 1).trim();
    }
  }
  return (
    <div className="mt-2 hidden space-y-2 text-sm leading-relaxed text-zinc-600 lg:block">
      {inicio && <p>{inicio}</p>}
      {puntos.length > 0 && (
        <ul className="space-y-1">
          {puntos.filter(Boolean).map((punto) => (
            <li key={punto} className="flex gap-2">
              <span aria-hidden="true" className="mt-[7px] size-1.5 shrink-0 rounded-full bg-accion" />
              <span>{punto}</span>
            </li>
          ))}
        </ul>
      )}
      {cierre && <p>{cierre}</p>}
    </div>
  );
}

function TarjetaClub({ club }: { club: ResultadoClub }) {
  const E = etiquetador(useTranslations("common.etiquetas"));
  const precio = formatoDeValor(useLocale() as AppLocale, club.clubCountry);
  const tClub = useTranslations("buscar.resultados");
  const tPrecio = useTranslations("common.precio");
  // Sin ninguna oportunidad con precio (solo necesidades o sin cifra),
  // nada de "0,00 €": lo que se ofrece a cambio es visibilidad.
  const rango =
    club.maxValue <= 0
      ? tPrecio("necesidad")
      : club.minValue === club.maxValue
        ? precio.format(club.minValue)
        : `${precio.format(club.minValue)} – ${precio.format(club.maxValue)}`;

  return (
    <li className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-4">
      <div className="flex items-start gap-3">
        <Logo url={club.clubLogoUrl} nombre={club.clubName} />
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-zinc-900">{club.clubName}</p>
          <Ubicacion
            ciudad={club.clubCity}
            provincia={club.clubProvince}
            distanceKm={club.distanceKm}
          />
        </div>
        <BotonFavorito tipo="club" id={club.clubId} nombre={club.clubName} />
      </div>

      <div className="flex flex-wrap gap-1.5">
        {club.opportunityTypes.map((tipo) => (
          <span
            key={tipo}
            className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600"
          >
            {E.tipoOportunidad(tipo)}
          </span>
        ))}
      </div>

      <p className="text-sm text-zinc-600">
        {tClub("oportunidadesDelClub", {
          total: club.opportunitiesCount,
          rango,
        })}
      </p>

      <Link
        href={`/club/${club.clubSlug}`}
        className="mt-auto rounded-lg bg-accion px-3 py-2 text-center text-sm font-medium text-sobre-color transition-colors hover:bg-accion-fuerte"
      >
        {tClub("verPaginaDelClub")}
      </Link>
    </li>
  );
}

function EstadoVacio({
  filtros,
  vista,
}: {
  filtros: FiltrosBusqueda;
  vista: VistaBusqueda;
}) {
  const tVacio = useTranslations("buscar.resultados");
  const router = useRouter();
  // El orden y la pestaña de "qué buscas" no son filtros: vienen
  // puestos de casa. Contarlos hacía que, entrando al buscador limpio,
  // saliera "prueba a quitar algún filtro" sin haber puesto ninguno.
  // Con pocos clubes todavía, ese es el primer mensaje que ve una
  // empresa: un callejón sin salida que además no es verdad.
  // El país tampoco: viene puesto por la web por la que se entra.
  const NO_SON_FILTROS = new Set(["orden", "busca", "vista", "pais"]);
  const conPais = !!filtros.pais && filtros.pais !== "todos";
  const tieneFiltros = Object.entries(filtros).some(([nombre, valor]) => {
    if (NO_SON_FILTROS.has(nombre)) return false;
    if (Array.isArray(valor)) return valor.length > 0;
    return valor != null && valor !== "" && valor !== "todo";
  });

  // La zona en palabras, para "Avísame cuando haya clubes en …".
  const tFiltros = useTranslations("buscar.filtros");
  const E = etiquetador(useTranslations("common.etiquetas"));
  const nombrePais = conPais ? tFiltros(`paises.${filtros.pais}` as never) : null;
  const nombreDeporte = filtros.deporte ? E.deporte(filtros.deporte).toLowerCase() : null;
  const zona = filtros.provincia
    ? [filtros.provincia, nombreDeporte].filter(Boolean).join(" · ")
    : [nombreDeporte, nombrePais ?? tVacio("tuZona")].filter(Boolean).join(" · ");

  // Con provincia (o radio) en un país, lo primero es ver todo ese país:
  // a una empresa de Alicante le sirve antes un club de Valencia que uno
  // de Brasil (pedido por Rafael el 7-11-2026).
  const conZona = !!filtros.provincia || !!filtros.radioKm;
  const verTodoElPais = conPais && conZona;

  return (
    <div className="rounded-xl border border-dashed border-zinc-300 bg-white p-6 text-center sm:p-8">
      <p className="font-medium text-zinc-900">
        {tieneFiltros ? tVacio("vacioTitulo") : tVacio("vacioSinFiltrosTitulo")}
      </p>
      <p className="mx-auto mt-1 max-w-md text-sm text-zinc-600">
        {!tieneFiltros
          ? tVacio("vacioSinFiltrosTexto")
          : filtros.radioKm
            ? tVacio("vacioConRadio")
            : tVacio("vacioSinRadio")}
      </p>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {verTodoElPais && (
          <button
            type="button"
            onClick={() =>
              router.push(
                `/buscar?${filtrosAQueryString({ ...filtros, provincia: undefined, radioKm: undefined }, vista)}`,
              )
            }
            className="rounded-lg bg-accion px-4 py-2 text-sm font-medium text-sobre-color hover:bg-accion-fuerte"
          >
            {tVacio("verTodoElPais", { pais: nombrePais ?? "" })}
          </button>
        )}
        {filtros.radioKm && (
          <button
            type="button"
            onClick={() =>
              router.push(
                `/buscar?${filtrosAQueryString({ ...filtros, radioKm: filtros.radioKm! * 2 }, vista)}`,
              )
            }
            className={
              verTodoElPais
                ? "rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
                : "rounded-lg bg-accion px-4 py-2 text-sm font-medium text-sobre-color hover:bg-accion-fuerte"
            }
          >
            {tVacio("ampliarRadio", { km: filtros.radioKm! * 2 })}
          </button>
        )}
        {/* Otros países, después: con pocos clubes en algunos países, lo
            normal es que esté vacío. */}
        {conPais && (
          <button
            type="button"
            onClick={() => router.push(`/buscar?${filtrosAQueryString({ ...filtros, pais: "todos", provincia: undefined, radioKm: undefined }, vista)}`)}
            className={
              verTodoElPais || filtros.radioKm
                ? "rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
                : "rounded-lg bg-accion px-4 py-2 text-sm font-medium text-sobre-color hover:bg-accion-fuerte"
            }
          >
            {tVacio("verTodosLosPaises")}
          </button>
        )}
        {tieneFiltros ? (
          <button
            type="button"
            onClick={() => router.push("/buscar")}
            className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
          >
            {tVacio("quitarFiltros")}
          </button>
        ) : (
          <Link
            href="/servicios"
            className="rounded-lg bg-accion px-4 py-2 text-sm font-medium text-sobre-color hover:bg-accion-fuerte"
          >
            {tVacio("verQueNecesitan")}
          </Link>
        )}
      </div>

      <AvisoYInvitacion
        zona={zona}
        pais={conPais ? (filtros.pais ?? null) : null}
        provincia={filtros.provincia ?? null}
        deporte={filtros.deporte ?? null}
      />
    </div>
  );
}
