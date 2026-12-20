"use client";

import { createContext, useContext, useState, useSyncExternalStore, type ReactNode } from "react";

/**
 * Si los filtros del buscador están ocultos en el ordenador (Rafael,
 * 20/12/2026).
 *
 * Lo comparten los filtros (que desaparecen) y los resultados (que ponen
 * el botón «Mostrar filtros» en su barra, ocupan todo el ancho y enseñan
 * la descripción completa de cada oportunidad). Se recuerda en este
 * navegador; si no deja guardar (modo privado), vale solo para esta
 * visita. En el móvil no cambia nada: allí los filtros ya van en un panel
 * que se abre y se cierra.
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

type EstadoFiltros = { ocultos: boolean; cambiarOcultos: (valor: boolean) => void };

const Contexto = createContext<EstadoFiltros>({ ocultos: false, cambiarOcultos: () => {} });

export function ProveedorEstadoFiltros({ children }: { children: ReactNode }) {
  // En el servidor no hay almacenamiento: los filtros salen, y en el
  // navegador se esconden si ya se habían ocultado antes.
  const guardado = useSyncExternalStore(escucharAlmacen, ocultosAntes, () => false);
  const [ahora, setAhora] = useState<boolean | null>(null);
  const ocultos = ahora ?? guardado;

  function cambiarOcultos(valor: boolean) {
    setAhora(valor);
    try {
      window.localStorage.setItem(CLAVE_OCULTOS, valor ? "1" : "0");
    } catch {
      // Sin almacenamiento: vale solo para esta visita.
    }
  }

  return <Contexto.Provider value={{ ocultos, cambiarOcultos }}>{children}</Contexto.Provider>;
}

export function useEstadoFiltros(): EstadoFiltros {
  return useContext(Contexto);
}
