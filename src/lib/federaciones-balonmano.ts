/**
 * Clubes federados de balonmano (migración 0066, Rafael 12/12/2026).
 *
 * La RFEBM publica en su web de resultados (iSquad) el listado de clubes
 * de cada federación territorial, con su web, su presidente, su pabellón
 * y sus equipos. Aquí solo se leen esas páginas (cálculo puro); las
 * llamadas viven en `admin/captacion/federacion`.
 *
 * El teléfono y el correo no se toman de allí: la web no los enseña.
 * La web limita las peticiones seguidas (responde 429), así que se va
 * de una en una y despacio.
 */
import { provinciaNormal } from "./captacion";

export const WEB_DE_RESULTADOS = "https://resultadosbalonmano.isquad.es";

/** Las 19 federaciones territoriales, con el número que usa la web de resultados. */
export const FEDERACIONES_BALONMANO = [
  { id: 26, nombre: "Andalucía" },
  { id: 27, nombre: "Aragón" },
  { id: 28, nombre: "Asturias" },
  { id: 29, nombre: "Illes Balears" },
  { id: 37, nombre: "Canarias" },
  { id: 35, nombre: "Cantabria" },
  { id: 16, nombre: "Castilla-La Mancha" },
  { id: 36, nombre: "Castilla y León" },
  { id: 17, nombre: "Cataluña" },
  { id: 24, nombre: "Ceuta" },
  { id: 33, nombre: "Comunitat Valenciana" },
  { id: 19, nombre: "Extremadura" },
  { id: 20, nombre: "Galicia" },
  { id: 32, nombre: "La Rioja" },
  { id: 21, nombre: "Madrid" },
  { id: 25, nombre: "Melilla" },
  { id: 22, nombre: "Región de Murcia" },
  { id: 31, nombre: "Navarra" },
  { id: 18, nombre: "País Vasco" },
] as const;

export type FederacionBalonmano = (typeof FEDERACIONES_BALONMANO)[number];

export function federacionPorId(id: number): FederacionBalonmano | null {
  return FEDERACIONES_BALONMANO.find((f) => f.id === id) ?? null;
}

/** Comunidades de una sola provincia: la provincia sale de la federación. */
const PROVINCIA_UNICA: Record<number, string> = {
  28: "Asturias",
  29: "Illes Balears",
  35: "Cantabria",
  24: "Ceuta",
  32: "La Rioja",
  21: "Madrid",
  25: "Melilla",
  22: "Murcia",
  31: "Navarra",
};

/** Cómo llama la web de resultados a algunas provincias. */
const AMBITOS: Record<string, string> = {
  guipuzcoana: "Gipuzkoa",
  vizcaina: "Bizkaia",
  alavesa: "Álava",
  "la coruna": "A Coruña",
  orense: "Ourense",
  castellon: "Castellón",
  "gran canaria": "Las Palmas",
  lanzarote: "Las Palmas",
  fuerteventura: "Las Palmas",
  tenerife: "Santa Cruz de Tenerife",
  "la palma": "Santa Cruz de Tenerife",
  "la gomera": "Santa Cruz de Tenerife",
  "el hierro": "Santa Cruz de Tenerife",
  mallorca: "Illes Balears",
  menorca: "Illes Balears",
  "ibiza y formentera": "Illes Balears",
  ibiza: "Illes Balears",
};

export function urlDelListado(federacion: number, ambito?: string | null): string {
  const extra = ambito && ambito !== "0" ? `&id_ambito=${encodeURIComponent(ambito)}` : "";
  return `${WEB_DE_RESULTADOS}/listado_clubs.php?id_territorial=${federacion}&id_superficie=1${extra}`;
}

export function urlDelClub(id: string): string {
  return `${WEB_DE_RESULTADOS}/club.php?id=${encodeURIComponent(id)}&id_superficie=1`;
}

function sinEtiquetas(html: string): string {
  return html
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&acute;|&#180;/g, "´")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function sinTildes(texto: string): string {
  return texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();
}

/** «CLUB BALONMANO  EON ALICANTE» → «Club Balonmano Eon Alicante». Las siglas cortas con puntos se quedan. */
export function nombreBonito(nombre: string): string {
  const pequenas = new Set(["de", "del", "la", "las", "los", "el", "y", "i", "d", "l"]);
  return nombre
    .replace(/\s+/g, " ")
    .trim()
    .toLocaleLowerCase("es")
    .split(" ")
    .map((palabra, i) => {
      if (/^([a-zñ]\.)+[a-zñ]?\.?$/i.test(palabra)) return palabra.toLocaleUpperCase("es");
      if (i > 0 && pequenas.has(palabra)) return palabra;
      // «l'alfas», «d´irta»
      return palabra.replace(/(^|['´’-])([a-zà-ÿñç])/g, (_, antes: string, letra: string) => antes + letra.toLocaleUpperCase("es"));
    })
    .join(" ");
}

export type ListadoDeClubes = {
  /** Las provincias (o delegaciones) que ofrece la federación, sin «mostrar todo». */
  ambitos: { id: string; nombre: string }[];
  clubes: { id: string; nombre: string }[];
};

/** Lee la página del listado de clubes de una federación. */
export function leerListado(html: string): ListadoDeClubes {
  const selectAmbito = html.match(/<select[^>]*id=['"]provincial_club['"][^>]*>([\s\S]*?)<\/select>/i)?.[1] ?? "";
  const ambitos = [...selectAmbito.matchAll(/<option[^>]*value=['"]([^'"]*)['"][^>]*>([\s\S]*?)<\/option>/gi)]
    .map((m) => ({ id: m[1], nombre: sinEtiquetas(m[2]) }))
    .filter((a) => a.id !== "0" && a.id !== "" && !/federaci/i.test(a.nombre));

  const vistos = new Map<string, string>();
  for (const m of html.matchAll(/<a[^>]+href=['"][^'"]*club\.php\?id=(\d+)[^'"]*['"][^>]*>([\s\S]*?)<\/a>/gi)) {
    const nombre = sinEtiquetas(m[2]);
    if (nombre && !vistos.has(m[1])) vistos.set(m[1], nombre);
  }
  return { ambitos, clubes: [...vistos].map(([id, nombre]) => ({ id, nombre })) };
}

/** La provincia de una delegación del listado: «ALICANTE» → «Alicante», «GUIPUZCOANA» → «Gipuzkoa». */
export function provinciaDelAmbito(federacion: number, ambito: string | null): string | null {
  if (PROVINCIA_UNICA[federacion]) return PROVINCIA_UNICA[federacion];
  if (!ambito) return null;
  return AMBITOS[sinTildes(ambito)] ?? provinciaNormal(ambito.toLocaleLowerCase("es"));
}

export type FichaDeClubFederado = {
  web: string | null;
  presidente: string | null;
  pabellon: string | null;
  ciudad: string | null;
  equipos: number;
};

/**
 * Lee la ficha de un club en la web de resultados. Lo que la web tiene
 * comentado (oculto) no se lee: se quitan los comentarios antes de nada.
 */
export function leerFichaDeClub(html: string): FichaDeClubFederado {
  const visible = html.replace(/<!--[\s\S]*?-->/g, " ");
  const caja = (clase: string) =>
    visible.match(new RegExp(`class=['"]cajadatos ${clase}['"][\\s\\S]*?class=['"]etiqueta_negra['"]>([\\s\\S]*?)</div>`, "i"))?.[1] ??
    null;

  const cajaWeb = caja("web");
  const href = cajaWeb?.match(/href=['"]([^'"]*)['"]/i)?.[1]?.trim() ?? "";
  const limpia = href.replace(/^\/\//, "https://").replace(/^(?!https?:\/\/)/i, "https://");
  const web = /^https?:\/\/[^/\s]+\.[a-z]{2,}/i.test(limpia) ? limpia : null;

  const presidente = caja("responsable") ? sinEtiquetas(caja("responsable")!) || null : null;
  const pabellon = caja("pabellon") ? sinEtiquetas(caja("pabellon")!) || null : null;

  // El mapa lleva «dirección, CIUDAD» en la consulta.
  const consulta = visible.match(/google\.com\/maps\?q=([^&"']+)/i)?.[1];
  let ciudad: string | null = null;
  if (consulta) {
    const texto = decodeURIComponent(consulta.replace(/\+/g, " "));
    const ultimo = texto.split(",").pop()?.trim() ?? "";
    ciudad = ultimo && !/\d/.test(ultimo) ? nombreBonito(ultimo) : null;
  }

  const tabla = visible.match(/id=['"]equipos['"][\s\S]*?<tbody>([\s\S]*?)<\/tbody>/i)?.[1] ?? "";
  const equipos = (tabla.match(/<tr\b/gi) ?? []).length;

  return {
    web,
    presidente: presidente ? nombreBonito(presidente) : null,
    pabellon: pabellon ? nombreBonito(pabellon) : null,
    ciudad,
    equipos,
  };
}
