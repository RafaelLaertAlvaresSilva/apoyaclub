import { ESTADOS, esEstadoValido, type EstadoProspecto } from "@/lib/prospectos";

/**
 * Lo que el administrador ve de las empresas de cada club (Rafael,
 * 12/12/2026: «tener un control de a qué empresa ya ha escrito, quién
 * aún no, quién ha contestado y si ya es patrocinador»).
 *
 * Solo el nombre de la empresa, su estado y la fecha del último cambio:
 * ni contactos, ni teléfonos, ni notas. La lista es del club; Rafael la
 * mira para saber a quién ayudar, no para escribir él a esas empresas.
 */
export type EmpresaDelClub = { nombre: string; estado: EstadoProspecto; actualizado: string };

export type ResumenEmpresasDelClub = {
  /** Búsquedas de «Buscar empresas» este mes (cada tipo cuenta una). */
  busquedasMes: number;
  total: number;
  porEstado: Record<EstadoProspecto, number>;
  /** Ordenadas: acuerdos, interesadas, contactadas, por contactar y las que dijeron que no. */
  empresas: EmpresaDelClub[];
};

const ORDEN: EstadoProspecto[] = ["acuerdo", "interesado", "contactado", "pendiente", "descartado"];

export function resumenVacio(): ResumenEmpresasDelClub {
  return {
    busquedasMes: 0,
    total: 0,
    porEstado: Object.fromEntries(ESTADOS.map((estado) => [estado.id, 0])) as Record<EstadoProspecto, number>,
    empresas: [],
  };
}

/** Agrupa las filas de `club_prospects` y las búsquedas del mes por club. */
export function resumirEmpresasPorClub(
  filas: { club_id: string; name: string; status: string; updated_at: string }[],
  busquedas: { club_id: string }[],
): Map<string, ResumenEmpresasDelClub> {
  const porClub = new Map<string, ResumenEmpresasDelClub>();
  const de = (clubId: string) => {
    let resumen = porClub.get(clubId);
    if (!resumen) {
      resumen = resumenVacio();
      porClub.set(clubId, resumen);
    }
    return resumen;
  };
  for (const fila of filas) {
    const estado: EstadoProspecto = esEstadoValido(fila.status) ? fila.status : "pendiente";
    const resumen = de(fila.club_id);
    resumen.total += 1;
    resumen.porEstado[estado] += 1;
    resumen.empresas.push({ nombre: fila.name, estado, actualizado: fila.updated_at });
  }
  for (const busqueda of busquedas) de(busqueda.club_id).busquedasMes += 1;
  for (const resumen of porClub.values()) {
    resumen.empresas.sort(
      (a, b) => ORDEN.indexOf(a.estado) - ORDEN.indexOf(b.estado) || b.actualizado.localeCompare(a.actualizado),
    );
  }
  return porClub;
}
