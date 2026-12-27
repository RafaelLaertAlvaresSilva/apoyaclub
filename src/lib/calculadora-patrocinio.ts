/**
 * Calculadora de patrocinio (Rafael, 27/12/2026): «¿cuánto pido a cada
 * patrocinador?». Es una herramienta gratuita, sin cuenta, para atraer
 * clubes desde Google.
 *
 * No usa precios de mercado inventados: parte de los números del club
 * (lo que cuesta la temporada y lo que ya ingresa), y reparte lo que
 * falta entre tres niveles de patrocinador. El reparto por defecto
 * (40 % el principal, 35 % los oficiales, 25 % los colaboradores) es una
 * propuesta para empezar, y el club la puede cambiar.
 */

export type Nivel = "principal" | "oficial" | "colaborador";

export const NIVELES: Nivel[] = ["principal", "oficial", "colaborador"];

export type Reparto = Record<Nivel, number>;

/** El reparto que se propone de entrada, en %. Suma 100. */
export const REPARTO_INICIAL: Reparto = { principal: 40, oficial: 35, colaborador: 25 };

/** Cuántos patrocinadores de cada nivel se proponen de entrada. */
export const CUANTOS_INICIAL: Record<Nivel, number> = { principal: 1, oficial: 3, colaborador: 6 };

export type DatosCalculadora = {
  /** Gastos de la temporada, en unidades de la moneda (euros o reales). */
  gastos: number[];
  /** Lo que el club ya tiene: cuotas, subvenciones, otros. */
  ingresos: number[];
  /** Qué parte de lo que falta quiere cubrir con patrocinio, en %. */
  porcentajeACubrir: number;
  cuantos: Record<Nivel, number>;
  reparto: Reparto;
};

export type ResultadoNivel = {
  nivel: Nivel;
  cuantos: number;
  /** Lo que aporta el nivel entero. */
  total: number;
  /** Lo que se pide a cada patrocinador del nivel, redondeado. */
  porPatrocinador: number;
};

export type ResultadoCalculadora = {
  gastos: number;
  ingresos: number;
  /** Lo que falta: gastos menos ingresos, nunca negativo. */
  falta: number;
  /** Lo que se quiere conseguir con patrocinio. */
  objetivo: number;
  niveles: ResultadoNivel[];
  /** Lo que suman los precios redondeados de todos los patrocinadores. */
  totalConRedondeo: number;
};

/**
 * Un importe válido y no negativo; lo demás cuenta como 0. Se escribe en
 * euros o reales enteros: «1.500», «1500» o «1.500,90» valen 1500 (los
 * puntos son de miles y lo que va tras la coma se ignora).
 */
export function importe(valor: unknown): number {
  const n =
    typeof valor === "number" ? valor : Number(String(valor ?? "").split(",")[0].replace(/[^\d]/g, "") || "0");
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/**
 * Redondea hacia arriba a una cifra fácil de decir: de 10 en 10 por
 * debajo de 500, de 50 en 50 hasta 2.000 y de 100 en 100 por encima.
 */
export function redondearPrecio(valor: number): number {
  if (valor <= 0) return 0;
  const paso = valor < 500 ? 10 : valor < 2000 ? 50 : 100;
  return Math.ceil(valor / paso) * paso;
}

/** Reparto normalizado: si no suma 100, se ajusta en proporción; los niveles sin patrocinadores no cuentan. */
export function repartoEfectivo(reparto: Reparto, cuantos: Record<Nivel, number>): Reparto {
  const activos = NIVELES.filter((n) => Math.floor(importe(cuantos[n])) > 0 && importe(reparto[n]) > 0);
  const suma = activos.reduce((s, n) => s + importe(reparto[n]), 0);
  const resultado: Reparto = { principal: 0, oficial: 0, colaborador: 0 };
  if (suma === 0) return resultado;
  for (const n of activos) resultado[n] = (importe(reparto[n]) / suma) * 100;
  return resultado;
}

export function calcular(datos: DatosCalculadora): ResultadoCalculadora {
  const gastos = datos.gastos.reduce((s, v) => s + importe(v), 0);
  const ingresos = datos.ingresos.reduce((s, v) => s + importe(v), 0);
  const falta = Math.max(0, gastos - ingresos);
  const porcentaje = Math.min(100, importe(datos.porcentajeACubrir));
  const objetivo = (falta * porcentaje) / 100;
  const reparto = repartoEfectivo(datos.reparto, datos.cuantos);

  const niveles = NIVELES.map((nivel): ResultadoNivel => {
    const cuantos = Math.floor(importe(datos.cuantos[nivel]));
    const total = (objetivo * reparto[nivel]) / 100;
    return { nivel, cuantos, total, porPatrocinador: cuantos > 0 ? redondearPrecio(total / cuantos) : 0 };
  });

  return {
    gastos,
    ingresos,
    falta,
    objetivo,
    niveles,
    totalConRedondeo: niveles.reduce((s, n) => s + n.porPatrocinador * n.cuantos, 0),
  };
}
