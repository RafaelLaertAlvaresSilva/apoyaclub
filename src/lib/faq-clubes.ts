export type PreguntaFrecuente = { pregunta: string; respuesta: string; clave?: string };

/**
 * Las preguntas frecuentes de los clubes, con la respuesta del precio
 * cambiada mientras dura la campaña de los 6 meses gratis (Rafael,
 * 24/12/2026): decía «El primer mes es gratis» con toda la web
 * anunciando 6 meses. Se cambia la pregunta marcada con
 * `clave: "precio"`; sin campaña, la lista sale tal cual.
 */
export function preguntasConLaCampana(
  preguntas: PreguntaFrecuente[],
  respuestaDeLaCampana: string | null,
): PreguntaFrecuente[] {
  if (!respuestaDeLaCampana) return preguntas;
  return preguntas.map((item) => (item.clave === "precio" ? { ...item, respuesta: respuestaDeLaCampana } : item));
}
