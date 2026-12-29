/**
 * A dónde lleva cada idioma. Lo normal, la misma página en el otro
 * idioma. Excepción, una guía (29/12/2026): cada país tiene sus propias
 * guías, con otra dirección, así que la misma dirección en otro idioma
 * daba «página no encontrada» (o devolvía al español). Desde una guía,
 * el otro idioma lleva a su lista de guías.
 */
export function destinoEn(locale: string, actual: string, ruta: string, destinoActual: string): string {
  if (locale !== actual && /^\/guias\/[^/]+\/?$/.test(ruta)) return "/guias";
  return destinoActual;
}
