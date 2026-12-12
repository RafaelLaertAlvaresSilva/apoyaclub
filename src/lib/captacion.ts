/**
 * Captación de clubes desde el admin (migración 0065, Rafael 12/12/2026).
 *
 * Solo cálculo puro: catálogos, la consulta a Google, sacar el correo y
 * las redes de la web de un club, y los filtros de la lista. Las
 * llamadas viven en `admin/captacion`.
 */
import { nombreParaComparar, sonElMismoNombre } from "./buscar-empresas";
import { DEPORTES } from "./deportes";
import { digitosDelTelefono, type EstadoProspecto } from "./prospectos";

/** Las 50 provincias y las 2 ciudades autónomas, como las escribe Google. */
export const PROVINCIAS_ESPANA = [
  "A Coruña", "Álava", "Albacete", "Alicante", "Almería", "Asturias", "Ávila", "Badajoz", "Barcelona",
  "Burgos", "Cáceres", "Cádiz", "Cantabria", "Castellón", "Ceuta", "Ciudad Real", "Córdoba", "Cuenca",
  "Girona", "Granada", "Guadalajara", "Gipuzkoa", "Huelva", "Huesca", "Illes Balears", "Jaén", "La Rioja",
  "Las Palmas", "León", "Lleida", "Lugo", "Madrid", "Málaga", "Melilla", "Murcia", "Navarra", "Ourense",
  "Palencia", "Pontevedra", "Salamanca", "Santa Cruz de Tenerife", "Segovia", "Sevilla", "Soria",
  "Tarragona", "Teruel", "Toledo", "Valencia", "Valladolid", "Bizkaia", "Zamora", "Zaragoza",
] as const;

/**
 * Cómo se llama Google a algunas provincias en su dirección: «Provincia
 * de Alicante», «Alacant», «Illes Balears»… Se pasa todo al nombre de la
 * lista de arriba para que el filtro no salga con la misma provincia dos
 * veces.
 */
const OTROS_NOMBRES: Record<string, (typeof PROVINCIAS_ESPANA)[number]> = {
  alacant: "Alicante",
  "alicante/alacant": "Alicante",
  castello: "Castellón",
  "castellon/castello": "Castellón",
  valencia: "Valencia",
  "valencia/valencia": "Valencia",
  "la coruna": "A Coruña",
  coruna: "A Coruña",
  araba: "Álava",
  "araba/alava": "Álava",
  vizcaya: "Bizkaia",
  guipuzcoa: "Gipuzkoa",
  "islas baleares": "Illes Balears",
  baleares: "Illes Balears",
  gerona: "Girona",
  lerida: "Lleida",
  orense: "Ourense",
  "region de murcia": "Murcia",
  "comunidad de madrid": "Madrid",
  "principado de asturias": "Asturias",
  "comunidad foral de navarra": "Navarra",
};

function sinTildes(texto: string): string {
  return texto
    .toLocaleLowerCase("es")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim();
}

/** «Provincia de Alicante», «Alacant» o «alicante» → «Alicante». Si no se reconoce, tal cual. */
export function provinciaNormal(valor: string | null | undefined): string | null {
  const limpio = String(valor ?? "").trim().replace(/^provincia de\s+/i, "");
  if (!limpio) return null;
  const clave = sinTildes(limpio);
  const directa = PROVINCIAS_ESPANA.find((p) => sinTildes(p) === clave);
  return directa ?? OTROS_NOMBRES[clave] ?? limpio;
}

/** Lo que Rafael puede elegir como deporte: la lista de la web, o «todos». */
export const DEPORTE_TODOS = "todos";

export function nombreDelDeporte(clave: string): string | null {
  return DEPORTES.find((d) => d.clave === clave)?.nombre ?? null;
}

/**
 * La frase que se busca en Google: «club de balonmano Elche, Alicante».
 * Sin deporte, «club deportivo». Sin ciudad, la provincia sola.
 */
export function consultaDeClubes(opciones: {
  deporte: string;
  provincia: string | null;
  ciudad: string | null;
}): string | null {
  const deporte = opciones.deporte === DEPORTE_TODOS ? null : nombreDelDeporte(opciones.deporte);
  const lugar = [opciones.ciudad?.trim(), opciones.provincia?.trim()].filter(Boolean).join(", ");
  if (!lugar) return null;
  const que = deporte ? `club de ${deporte.toLocaleLowerCase("es")}` : "club deportivo";
  return `${que} ${lugar}`.slice(0, 200);
}

/* ------------------------------------------------------------------ */
/* Correo y redes desde la web del club                                */
/* ------------------------------------------------------------------ */

export type ContactosDeLaWeb = {
  email: string | null;
  instagram: string | null;
  facebook: string | null;
};

/** Correos que no son del club: los de ejemplo, los de las plantillas web… */
const CORREOS_QUE_NO = /(example|ejemplo|sentry|wixpress|domain|email\.com|\.png|\.jpg|\.webp|\.gif)/i;

/**
 * Busca en el HTML de la web de un club su correo y sus perfiles de
 * Instagram y Facebook. Ante la duda, nada: mejor un hueco que un correo
 * equivocado.
 */
export function contactosDesdeHtml(html: string): ContactosDeLaWeb {
  const texto = html.replace(/&#64;|&#x40;|\[at\]|\(at\)/gi, "@");

  const correos = [
    ...[...texto.matchAll(/mailto:([^"'?\s>]+)/gi)].map((m) => decodeURIComponent(m[1])),
    ...[...texto.matchAll(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g)].map((m) => m[0]),
  ]
    .map((c) => c.trim().toLowerCase())
    .filter((c) => /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(c) && !CORREOS_QUE_NO.test(c));

  const perfil = (red: "instagram" | "facebook") => {
    const dominio = red === "instagram" ? "instagram\\.com" : "(?:facebook|fb)\\.com";
    const encontrados = [...texto.matchAll(new RegExp(`https?://(?:www\\.|m\\.)?${dominio}/([A-Za-z0-9_.\\-/]+)`, "gi"))]
      .map((m) => m[1].replace(/\/+$/, ""))
      .filter((ruta) => {
        const primera = ruta.split("/")[0].toLowerCase();
        // Botones de compartir, enlaces a publicaciones sueltas, la propia red…
        return primera && !["sharer", "sharer.php", "share", "p", "reel", "explore", "tr", "plugins", "dialog", "intent", "hashtag", "watch", "events", "groups"].includes(primera);
      });
    if (encontrados.length === 0) return null;
    // facebook.com/pages/Nombre/123 va entero; lo demás, solo el usuario.
    const ruta = encontrados[0].toLowerCase().startsWith("pages/") ? encontrados[0] : encontrados[0].split("/")[0];
    return red === "instagram" ? `https://www.instagram.com/${ruta}` : `https://www.facebook.com/${ruta}`;
  };

  return { email: correos[0] ?? null, instagram: perfil("instagram"), facebook: perfil("facebook") };
}

/**
 * Una web de verdad para ir a leer: solo http(s), sin direcciones de la
 * red local (que nadie use el admin para asomarse a otros servidores).
 */
export function webSegura(url: string | null | undefined): string | null {
  if (!url) return null;
  try {
    const u = new URL(url);
    if (u.protocol !== "http:" && u.protocol !== "https:") return null;
    const host = u.hostname.toLowerCase();
    if (
      host === "localhost" ||
      host.endsWith(".local") ||
      host.endsWith(".internal") ||
      /^(\d+\.){3}\d+$/.test(host) ||
      host.includes(":")
    ) {
      return null;
    }
    return u.toString();
  } catch {
    return null;
  }
}

/** Si la «web» que da Google es en realidad su Facebook o su Instagram. */
export function redesDesdeLaWeb(url: string | null): Partial<ContactosDeLaWeb> {
  if (!url) return {};
  if (/instagram\.com\//i.test(url)) return { instagram: url };
  if (/(facebook|fb)\.com\//i.test(url)) return { facebook: url };
  return {};
}

/* ------------------------------------------------------------------ */
/* Teléfonos                                                            */
/* ------------------------------------------------------------------ */

/**
 * En España, los móviles empiezan por 6 o 7: solo a esos se les puede
 * escribir por WhatsApp. Un fijo se llama.
 */
export function esMovilEspanol(telefono: string | null | undefined): boolean {
  const nueve = digitosDelTelefono(telefono);
  return nueve !== null && /^[67]/.test(nueve);
}

/* ------------------------------------------------------------------ */
/* La lista                                                             */
/* ------------------------------------------------------------------ */

export type ClubCaptado = {
  id: string;
  nombre: string;
  deporte: string | null;
  ciudad: string | null;
  provincia: string | null;
  direccion: string | null;
  telefono: string | null;
  email: string | null;
  web: string | null;
  instagram: string | null;
  facebook: string | null;
  contactoNombre: string | null;
  googleId: string | null;
  estado: EstadoProspecto;
  notas: string | null;
  proximoPaso: string | null;
  creadoEn: string;
  /** Federación de la que se importó (migración 0066), si viene de ahí. */
  federacion: string | null;
  /** Su número en la web de resultados de la federación. */
  federadoId: string | null;
  /** Equipos inscritos esta temporada, según la federación. */
  equipos: number | null;
};

export type FiltrosDeCaptacion = {
  estado: "todas" | "hoy" | EstadoProspecto;
  federacion: string | null;
  provincia: string | null;
  ciudad: string | null;
  deporte: string | null;
  texto: string;
};

export const FILTROS_VACIOS: FiltrosDeCaptacion = {
  estado: "todas",
  federacion: null,
  provincia: null,
  ciudad: null,
  deporte: null,
  texto: "",
};

function tocaHoy(club: Pick<ClubCaptado, "estado" | "proximoPaso">, hoy: string): boolean {
  return (
    ["pendiente", "contactado", "interesado"].includes(club.estado) &&
    club.proximoPaso !== null &&
    club.proximoPaso <= hoy
  );
}

/** Provincia, ciudad, deporte y texto. Sin el estado: así los contadores cuentan dentro de la zona elegida. */
export function filtrarPorZona(clubes: ClubCaptado[], filtros: FiltrosDeCaptacion): ClubCaptado[] {
  const texto = sinTildes(filtros.texto);
  return clubes.filter(
    (c) =>
      (!filtros.federacion || c.federacion === filtros.federacion) &&
      (!filtros.provincia || c.provincia === filtros.provincia) &&
      (!filtros.ciudad || c.ciudad === filtros.ciudad) &&
      (!filtros.deporte || c.deporte === filtros.deporte) &&
      (!texto ||
        sinTildes([c.nombre, c.ciudad, c.provincia, c.email, c.telefono, c.notas].filter(Boolean).join(" ")).includes(
          texto,
        )),
  );
}

export function filtrarCaptados(clubes: ClubCaptado[], filtros: FiltrosDeCaptacion, hoy: string): ClubCaptado[] {
  const enLaZona = filtrarPorZona(clubes, filtros);
  if (filtros.estado === "todas") return enLaZona;
  if (filtros.estado === "hoy") return enLaZona.filter((c) => tocaHoy(c, hoy));
  return enLaZona.filter((c) => c.estado === filtros.estado);
}

export function contarCaptados(
  clubes: ClubCaptado[],
  hoy: string,
): Record<EstadoProspecto | "hoy" | "total", number> {
  const cuenta = { total: clubes.length, hoy: 0, pendiente: 0, contactado: 0, interesado: 0, acuerdo: 0, descartado: 0 };
  for (const c of clubes) {
    cuenta[c.estado] += 1;
    if (tocaHoy(c, hoy)) cuenta.hoy += 1;
  }
  return cuenta;
}

/** Lo primero, lo que toca hoy; luego lo vivo; al final lo cerrado. Dentro, por provincia y ciudad. */
export function ordenarCaptados(clubes: ClubCaptado[], hoy: string): ClubCaptado[] {
  const prioridad = (c: ClubCaptado) =>
    tocaHoy(c, hoy) ? 0 : ({ interesado: 1, contactado: 2, pendiente: 3, acuerdo: 4, descartado: 5 } as const)[c.estado];
  return [...clubes].sort(
    (a, b) =>
      prioridad(a) - prioridad(b) ||
      (a.provincia ?? "").localeCompare(b.provincia ?? "", "es") ||
      (a.ciudad ?? "").localeCompare(b.ciudad ?? "", "es") ||
      a.nombre.localeCompare(b.nombre, "es"),
  );
}

/** Los valores distintos de una columna, ordenados, para los desplegables. */
export function valoresDistintos(
  clubes: ClubCaptado[],
  campo: "provincia" | "ciudad" | "deporte" | "federacion",
): string[] {
  return [...new Set(clubes.map((c) => c[campo]).filter((v): v is string => Boolean(v)))].sort((a, b) =>
    a.localeCompare(b, "es"),
  );
}

/**
 * Si un club de Google ya está en la lista (mismo sitio de Google, mismo
 * nombre o mismo teléfono) o ya usa ApoyaClub (mismo nombre que un club
 * registrado).
 */
export function yaEnLaLista(
  lista: Pick<ClubCaptado, "nombre" | "telefono" | "googleId" | "estado">[],
  candidato: { nombre: string; telefono: string | null; googleId: string | null },
): Pick<ClubCaptado, "nombre" | "estado"> | null {
  const nombre = nombreParaComparar(candidato.nombre);
  const telefono = digitosDelTelefono(candidato.telefono);
  return (
    lista.find(
      (c) =>
        (candidato.googleId && c.googleId === candidato.googleId) ||
        sonElMismoNombre(nombreParaComparar(c.nombre), nombre) ||
        (telefono !== null && digitosDelTelefono(c.telefono) === telefono),
    ) ?? null
  );
}

export function yaEnApoyaClub(registrados: string[], nombre: string): boolean {
  const buscado = nombreParaComparar(nombre);
  return registrados.some((r) => sonElMismoNombre(nombreParaComparar(r), buscado));
}

/* ------------------------------------------------------------------ */
/* Afinar lo que da Google (Rafael, 12/12/2026)                         */
/* ------------------------------------------------------------------ */

/**
 * Palabras que, en el nombre de un club, dicen su deporte: el nombre y
 * los sinónimos de la web, más cómo se escribe en catalán, valenciano y
 * euskera, y las siglas de siempre (BM, CB, CV…). Las siglas cortas solo
 * cuentan como palabra suelta.
 */
const PALABRAS_DEL_DEPORTE: Record<string, string[]> = {
  balonmano: ["handbol", "bm", "eskubaloi"],
  futbol: ["cf", "fc", "ud", "futbol"],
  futbolSala: ["futbol sala", "fs", "futsal"],
  baloncesto: ["basquet", "basquetbol", "cb", "saskibaloi", "basket"],
  voleibol: ["cv", "volei", "voleibol", "volley"],
  voleyPlaya: ["voley", "volley", "beach"],
  rugby: ["rc", "rugby"],
  hockeyHierba: ["hockey"],
  hockeyPatines: ["hockey", "patin"],
  waterpolo: ["waterpolo", "natacion", "cn"],
  padel: ["padel", "paddle"],
  tenis: ["tenis", "tennis", "ct", "raqueta"],
  tenisMesa: ["tenis de mesa", "tennis taula", "ctm", "ttm", "ping pong"],
  badminton: ["badminton"],
  atletismo: ["atletisme", "atletismo", "atletic", "atletas", "running"],
  running: ["runners", "running", "corredores", "trail", "atletismo", "atletisme"],
  natacion: ["natacio", "natacion", "cn", "swim", "waterpolo"],
  ciclismo: ["ciclista", "ciclisme", "cycling", "bike", "bici", "btt", "mtb"],
  triatlon: ["triatlo", "triatlon", "triathlon"],
  gimnasia: ["gimnastica", "gimnasia", "ritmica"],
  patinaje: ["patinatge", "patinaje", "patin", "skate"],
  artesMarciales: ["judo", "karate", "taekwondo", "jiu", "kickboxing", "boxeo", "kung fu", "aikido", "lucha"],
  airsoft: ["airsoft", "speedsoft"],
  paintball: ["paintball"],
};

function palabrasDe(texto: string): string[] {
  return sinTildes(texto)
    .replace(/[^a-z0-9ñ]+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean);
}

/**
 * Si el nombre del club dice el deporte buscado. Google mezcla en la
 * misma búsqueda clubes de otros deportes y hasta tiendas; esto los
 * aparta. Ante la duda (sin deporte elegido), sí.
 */
export function nombraElDeporte(nombre: string, deporte: string): boolean {
  const datos = DEPORTES.find((d) => d.clave === deporte);
  if (!datos) return true;
  const palabras = palabrasDe(nombre);
  const unidas = ` ${palabras.join(" ")} `;
  // «C.B.» y «B.M.» quedan como letras sueltas: se juntan para compararlas con las siglas.
  const siglas = new Set(palabras.join(" ").match(/\b([a-z]) ([a-z])\b/g)?.map((s) => s.replace(" ", "")) ?? []);
  const buscadas = [datos.nombre, ...datos.sinonimos, ...(PALABRAS_DEL_DEPORTE[deporte] ?? [])].map((p) =>
    palabrasDe(p).join(" "),
  );
  return buscadas.some((p) =>
    p.length <= 3 ? palabras.includes(p) || siglas.has(p) : unidas.includes(` ${p}`),
  );
}

/**
 * Ciudades con dos nombres oficiales: Google a veces da uno y a veces el
 * otro, y el filtro salía con la misma ciudad dos veces.
 */
const CIUDADES_CON_DOS_NOMBRES: Record<string, string> = {
  alacant: "Alicante",
  "alicante/alacant": "Alicante",
  elx: "Elche",
  "elche/elx": "Elche",
  "castello de la plana": "Castellón de la Plana",
  "castellon de la plana/castello de la plana": "Castellón de la Plana",
  "la vila joiosa": "Villajoyosa",
  "villajoyosa/la vila joiosa": "Villajoyosa",
  xabia: "Jávea",
  "javea/xabia": "Jávea",
  "valencia/valencia": "Valencia",
  donostia: "San Sebastián",
  "donostia/san sebastian": "San Sebastián",
  "donostia-san sebastian": "San Sebastián",
  gasteiz: "Vitoria",
  "vitoria-gasteiz": "Vitoria",
  bilbo: "Bilbao",
  iruna: "Pamplona",
  "pamplona/iruna": "Pamplona",
  "palma de mallorca": "Palma",
  "a coruna": "A Coruña",
  "la coruna": "A Coruña",
};

/** «Alacant» → «Alicante», «Elx» → «Elche»… El resto, tal cual. */
export function ciudadNormal(valor: string | null | undefined): string | null {
  const limpio = String(valor ?? "").trim();
  if (!limpio) return null;
  return CIUDADES_CON_DOS_NOMBRES[sinTildes(limpio)] ?? limpio;
}
