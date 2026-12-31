/**
 * La cuenta de la calculadora de rentabilidad para empresas
 * (`CalculadoraRentabilidad`), aparte para poder probarla sin cargar el
 * componente.
 */
export type Resultado = {
  porCompra: number;
  compras: number;
  clientesAlMes: number;
  porcentajeFamilias: number | null;
};

/** La cuenta, aparte para poder probarla. */
export function calcularRentabilidad(d: {
  coste: number;
  ticket: number;
  margen: number;
  descuento: number;
  meses: number;
  familias?: number | null;
}): Resultado | null {
  const { coste, ticket, margen, descuento, meses } = d;
  if (![coste, ticket, margen, descuento, meses].every(Number.isFinite)) return null;
  if (coste <= 0 || ticket <= 0 || margen <= 0 || margen > 100 || descuento < 0 || meses < 1) return null;
  // Lo que deja una compra: el margen menos lo que se regala con el
  // descuento (el descuento sale del precio, así que sale del margen).
  const porCompra = ticket * (margen / 100) - ticket * (descuento / 100);
  if (porCompra <= 0) return null;
  const compras = Math.ceil(coste / porCompra);
  const clientesAlMes = Math.ceil(compras / Math.round(meses));
  const familias = d.familias && d.familias > 0 ? d.familias : null;
  const porcentajeFamilias = familias ? (clientesAlMes / familias) * 100 : null;
  return { porCompra, compras, clientesAlMes, porcentajeFamilias };
}
