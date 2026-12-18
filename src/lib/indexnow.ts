/**
 * IndexNow (Rafael, 18/12/2026, recomendación de Bing Webmaster Tools):
 * avisar a Bing (y a los demás buscadores que lo usan, como Yandex o
 * Seznam) de las páginas nuevas o cambiadas, sin esperar a que pasen a
 * mirar el mapa del sitio.
 *
 * La clave no es secreta: es la prueba de que la web es nuestra y se
 * publica en `public/<clave>.txt`, que es donde IndexNow la busca.
 */
export const CLAVE_INDEXNOW = "819e6271ce8859e44ed02662576a5fe5";

export const ENDPOINT_INDEXNOW = "https://api.indexnow.org/indexnow";

/** IndexNow admite hasta 10.000 direcciones por envío. */
const MAXIMO_POR_ENVIO = 10_000;

type Entrada = { url: string; lastModified?: string | Date };

/**
 * Las direcciones del mapa del sitio que han cambiado en las últimas
 * `horas`. Las que llevan como fecha «ahora» (páginas sin fecha propia,
 * que el mapa del sitio fecha en el momento de generarse) no cuentan:
 * no han cambiado de verdad y avisar de ellas cada día sería ruido.
 */
export function direccionesCambiadas(entradas: Entrada[], ahora: Date, horas = 26): string[] {
  const desde = ahora.getTime() - horas * 3_600_000;
  // Un minuto de margen: lo que lleva la fecha de la generación del mapa.
  const hasta = ahora.getTime() - 60_000;
  const urls = entradas
    .filter((entrada) => {
      if (!entrada.lastModified) return false;
      const fecha = new Date(entrada.lastModified).getTime();
      return Number.isFinite(fecha) && fecha >= desde && fecha <= hasta;
    })
    .map((entrada) => entrada.url);
  return [...new Set(urls)].slice(0, MAXIMO_POR_ENVIO);
}

/** El cuerpo que espera IndexNow para un envío de varias direcciones. */
export function cuerpoIndexNow(sitio: string, urls: string[]) {
  const { host } = new URL(sitio);
  return {
    host,
    key: CLAVE_INDEXNOW,
    keyLocation: `${sitio}/${CLAVE_INDEXNOW}.txt`,
    urlList: urls.filter((url) => new URL(url).host === host),
  };
}
