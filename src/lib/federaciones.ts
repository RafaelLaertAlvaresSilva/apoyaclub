/**
 * Códigos de federación (migración 0069). Preparado el 27/12/2026 y
 * apagado: no hace nada hasta que haya una federación con `activa = true`
 * en la tabla `federaciones`.
 *
 * Lo acordado (documento del proyecto «precios-y-federaciones»):
 *   - el club que se registra con el código de su federación tiene 2
 *     meses de prueba (los 6 del piloto si le tocan: gana el más largo) y
 *     el plan anual más barato de por vida: en España un 20 % (199 € en
 *     vez de 249 €), en Brasil un 25 % (R$ 590 en vez de R$ 790);
 *   - solo el anual: el mensual sigue a su precio normal;
 *   - no gasta plazas de Fundador: es un precio aparte, con su propio
 *     Price en Stripe (`STRIPE_PRICE_FEDERADO` y `STRIPE_PRICE_FEDERADO_BRL`);
 *   - la federación recibe el 10 % de lo que pagan sus clubes, sin IVA,
 *     y el 15 % a partir de 20 clubes de pago;
 *   - cada club cuenta para una sola federación: la del código con el que
 *     se registró.
 */

import type { Moneda } from "@/lib/planes";

/**
 * El precio anual de un club federado, en céntimos (los euros con IVA
 * incluido; los reales sin IVA, que en Brasil no hay):
 *   - euros: 199 €, el 20 % menos que los 249 € de temporada, redondeado
 *     (lo que se ha dicho a las federaciones; lo mismo que el Fundador);
 *   - reales: R$ 590, el 25 % menos que los R$ 790 de temporada,
 *     redondeado (lo acordado para la CBHb y las federaciones de Brasil).
 */
export const PRECIO_FEDERADO: Record<Moneda, number> = { EUR: 19900, BRL: 59000 };

/** El descuento que se anuncia, en %. */
export const DESCUENTO_FEDERADO: Record<Moneda, number> = { EUR: 20, BRL: 25 };

/** Compatibilidad: el precio en euros. */
export const PRECIO_FEDERADO_CENTIMOS = PRECIO_FEDERADO.EUR;

/** La variable de entorno con el id del Price anual de los clubes federados. */
export const VARIABLE_PRECIO_FEDERADO = "STRIPE_PRICE_FEDERADO";

/** La variable del Price federado en esa moneda: STRIPE_PRICE_FEDERADO o STRIPE_PRICE_FEDERADO_BRL. */
export function variablePrecioFederado(moneda: Moneda = "EUR"): string {
  return moneda === "BRL" ? `${VARIABLE_PRECIO_FEDERADO}_BRL` : VARIABLE_PRECIO_FEDERADO;
}

/** Los meses de prueba de un club que llega con código de federación. */
export const MESES_DE_PRUEBA_FEDERACION = 2;

export type Federacion = {
  codigo: string;
  nombre: string;
  deporte: string | null;
  pais: string;
  activa: boolean;
  porcentajeBase: number;
  porcentajeAlto: number;
  clubesParaElAlto: number;
};

export type FilaFederacion = {
  codigo: string;
  nombre: string;
  deporte: string | null;
  pais: string;
  activa: boolean;
  porcentaje_base: number | string;
  porcentaje_alto: number | string;
  clubes_para_el_alto: number;
};

export function filaAFederacion(fila: FilaFederacion): Federacion {
  return {
    codigo: fila.codigo,
    nombre: fila.nombre,
    deporte: fila.deporte,
    pais: fila.pais,
    activa: fila.activa,
    porcentajeBase: Number(fila.porcentaje_base),
    porcentajeAlto: Number(fila.porcentaje_alto),
    clubesParaElAlto: fila.clubes_para_el_alto,
  };
}

/**
 * El código tal y como lo escribe el club, limpio: sin espacios ni guiones
 * y en mayúsculas («fbm-cv » → «FBMCV»). null si no parece un código
 * (de 3 a 12 letras o números), para no ir a la base de datos con
 * cualquier cosa.
 */
export function normalizarCodigoFederacion(valor: unknown): string | null {
  if (typeof valor !== "string") return null;
  const limpio = valor.replace(/[\s\-_.]/g, "").toUpperCase();
  return /^[A-Z0-9]{3,12}$/.test(limpio) ? limpio : null;
}

/** El código de federación guardado en la cuenta del club, o null. */
export function federacionDeLaCuenta(appMetadata: Record<string, unknown> | null | undefined): string | null {
  const valor = appMetadata?.federacion;
  return typeof valor === "string" && valor ? valor : null;
}

/** El porcentaje que le toca a la federación según cuántos de sus clubes pagan. */
export function porcentajeDeLaFederacion(
  clubesDePago: number,
  federacion: Pick<Federacion, "porcentajeBase" | "porcentajeAlto" | "clubesParaElAlto">,
): number {
  return clubesDePago >= federacion.clubesParaElAlto ? federacion.porcentajeAlto : federacion.porcentajeBase;
}

/** Quita el IVA español (21 %) de un importe con IVA, en céntimos. */
export function sinIva(centimosConIva: number, tipo = 21): number {
  return Math.round(centimosConIva / (1 + tipo / 100));
}

/**
 * Lo que le corresponde al año a la federación, en céntimos: su
 * porcentaje sobre lo que pagan sus clubes, sin IVA.
 */
export function comisionAnualDeLaFederacion(
  centimosAlAnioConIva: number[],
  federacion: Pick<Federacion, "porcentajeBase" | "porcentajeAlto" | "clubesParaElAlto">,
  moneda: Moneda = "EUR",
): { porcentaje: number; baseSinIva: number; comision: number } {
  const porcentaje = porcentajeDeLaFederacion(centimosAlAnioConIva.length, federacion);
  // En reales no hay IVA dentro: la base es lo que pagan.
  const baseSinIva = centimosAlAnioConIva.reduce(
    (suma, importe) => suma + (moneda === "BRL" ? importe : sinIva(importe)),
    0,
  );
  return { porcentaje, baseSinIva, comision: Math.round((baseSinIva * porcentaje) / 100) };
}

/** El id del Price de Stripe de los clubes federados en esa moneda. Falla si no está configurado. */
export function priceIdFederado(moneda: Moneda = "EUR"): string {
  const variable = variablePrecioFederado(moneda);
  const valor = process.env[variable];
  if (!valor) {
    throw new Error(
      `Falta ${variable}: crea en Stripe el precio anual de los clubes federados (${precioFederadoFormateado(undefined, moneda)} al año) y pon su id en las variables de entorno.`,
    );
  }
  return valor;
}

/** true si el Price es el de los clubes federados, en euros o en reales. */
export function esPriceFederado(priceId: string): boolean {
  return (["EUR", "BRL"] as const).some((moneda) => {
    const configurado = process.env[variablePrecioFederado(moneda)];
    return Boolean(configurado) && configurado === priceId;
  });
}

/** «199,00 €» («€199.00» en inglés, si se pasa `intlLocale`) o «R$ 590». */
export function precioFederadoFormateado(intlLocale = "es-ES", moneda: Moneda = "EUR"): string {
  if (moneda === "BRL") {
    return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(
      PRECIO_FEDERADO.BRL / 100,
    );
  }
  return new Intl.NumberFormat(intlLocale, { style: "currency", currency: "EUR", minimumFractionDigits: 2 }).format(
    PRECIO_FEDERADO.EUR / 100,
  );
}
