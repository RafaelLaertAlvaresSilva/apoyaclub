/**
 * Cómo sale en la portada la franja «Clubes que ya usan ApoyaClub».
 *
 * - Con menos de `MINIMO_DE_CLUBES` no sale: queda pobre.
 * - Hasta `MAXIMO_EN_FILA`, una fila quieta.
 * - A partir de ahí, una vitrina que gira sola, con los clubes más nuevos
 *   primero, para que los que entran se vean enseguida.
 */
export const MINIMO_DE_CLUBES = 4;
export const MAXIMO_EN_FILA = 4;
/** Tope de escudos que se leen; más ya no aporta y alarga la vuelta. */
export const MAXIMO_EN_VITRINA = 40;

export type ModoDeLaFranja = "nada" | "fila" | "vitrina";

export function modoDeLaFranja(clubes: number): ModoDeLaFranja {
  if (clubes < MINIMO_DE_CLUBES) return "nada";
  if (clubes <= MAXIMO_EN_FILA) return "fila";
  return "vitrina";
}

/** Segundos que tarda una vuelta: unos 3 por escudo, para que se puedan
 * leer los nombres, y nunca menos de 20. */
export function duracionDeLaVuelta(clubes: number): number {
  return Math.max(20, clubes * 3);
}
