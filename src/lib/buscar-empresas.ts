/**
 * Buscar negocios cerca del club (Rafael, 3/12/2026).
 *
 * El club elige tipos de negocio (cafeterías, talleres, ópticas…) y le
 * salen los de su zona con teléfono y nota de Google, para hacer el
 * primer contacto llamando o pasándose por el local. No es una lista de
 * correos: la LSSI limita el correo comercial no pedido, así que aquí
 * solo hay teléfono, dirección y el enlace a Google Maps.
 *
 * Los datos salen de Google Places en el momento (ver
 * `google-places.ts`) y no se guardan. Aquí solo hay cálculo puro: los
 * tipos, la distancia, el orden y unos datos de prueba para enseñar la
 * pantalla sin clave de Google.
 */

export const TIPOS_DE_NEGOCIO = [
  { id: "cafeterias", icono: "☕" },
  { id: "bares", icono: "🍺" },
  { id: "restaurantes", icono: "🍽️" },
  { id: "pizzerias", icono: "🍕" },
  { id: "opticas", icono: "👓" },
  { id: "talleres", icono: "🔧" },
  { id: "inmobiliarias", icono: "🏠" },
  { id: "constructoras", icono: "🏗️" },
  { id: "gimnasios", icono: "💪" },
  { id: "fisioterapia", icono: "🩺" },
  { id: "peluquerias", icono: "💇" },
  { id: "supermercados", icono: "🛒" },
] as const;

export type TipoDeNegocio = (typeof TIPOS_DE_NEGOCIO)[number]["id"];

/** Lo que se marca con «Mezcla recomendada». */
export const MEZCLA_RECOMENDADA: TipoDeNegocio[] = ["cafeterias", "restaurantes", "talleres", "opticas"];

/** Como mucho tantos tipos en una búsqueda (cada tipo es una consulta a Google). */
export const MAXIMO_TIPOS_POR_BUSQUEDA = 4;
/** Y tantas consultas al mes por club. */
export const BUSQUEDAS_AL_MES = 12;
/** Más lejos que esto no se enseña (si el club no elige otra distancia). */
export const DISTANCIA_MAXIMA_KM = 15;

/**
 * Las distancias que puede elegir el club (Rafael, 12/12/2026: «¿se
 * podría ampliar la búsqueda?»). Toda España no: Google da como mucho 20
 * negocios por consulta y el patrocinio de base es local. 50 km es lo
 * más que admite Google para "cerca de".
 */
export const DISTANCIAS_KM = [5, 15, 30, 50] as const;
export type DistanciaKm = (typeof DISTANCIAS_KM)[number];

export function esDistancia(valor: unknown): valor is DistanciaKm {
  return DISTANCIAS_KM.some((km) => km === valor);
}

/** "Otra localidad": lo que escribe el club, limpio y con un largo razonable. */
export function limpiarLocalidad(valor: unknown): string | null {
  if (typeof valor !== "string") return null;
  const limpio = valor.replace(/\s+/g, " ").trim().slice(0, 80);
  return limpio.length >= 2 ? limpio : null;
}

export function esTipoDeNegocio(valor: unknown): valor is TipoDeNegocio {
  return TIPOS_DE_NEGOCIO.some((tipo) => tipo.id === valor);
}

export type Negocio = {
  id: string;
  nombre: string;
  direccion: string | null;
  telefono: string | null;
  web: string | null;
  nota: number | null;
  resenas: number;
  /** Kilómetros al club, si se saben las dos posiciones. */
  distanciaKm: number | null;
  enlaceMapa: string | null;
  /**
   * Si ya patrocina: "vuestro" si es patrocinador del propio club,
   * "otro" si lo es de otro club de ApoyaClub (sin decir de cuál).
   */
  patrocina?: "vuestro" | "otro" | null;
};

export type ResultadoPorTipo = { tipo: TipoDeNegocio; negocios: Negocio[] };

export type Coordenadas = { lat: number; lng: number };

/** Distancia en línea recta, en km (fórmula del haversine). */
export function distanciaKm(a: Coordenadas, b: Coordenadas): number {
  const radianes = (grados: number) => (grados * Math.PI) / 180;
  const dLat = radianes(b.lat - a.lat);
  const dLng = radianes(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(radianes(a.lat)) * Math.cos(radianes(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

/**
 * Lo bien que encaja un negocio para el primer contacto: buena nota,
 * bastantes reseñas (que es conocido) y cerca del club. Las reseñas
 * cuentan poco a poco (logaritmo) para que un restaurante de turistas
 * con 3.000 reseñas no tape al bar del barrio con 150.
 */
export function puntuacion(negocio: Pick<Negocio, "nota" | "resenas" | "distanciaKm">): number {
  const nota = negocio.nota ?? 3.5;
  const conocido = Math.log10(1 + Math.max(0, negocio.resenas));
  const cerca = negocio.distanciaKm === null ? 1 : 1 / (1 + negocio.distanciaKm / 2);
  return nota * (1 + conocido) * cerca;
}

/**
 * Quita los lejanos y los ordena de mejor a peor. `maximoKm` null = no
 * quitar ninguno (búsqueda en otra localidad: ahí la distancia al club
 * se enseña, pero no manda).
 */
export function ordenarNegocios(negocios: Negocio[], maximoKm: number | null = DISTANCIA_MAXIMA_KM): Negocio[] {
  return negocios
    .filter((n) => maximoKm === null || n.distanciaKm === null || n.distanciaKm <= maximoKm)
    // Los que ya patrocinan a otro club, primero: suelen decir que sí.
    .sort((a, b) => Number(b.patrocina === "otro") - Number(a.patrocina === "otro") || puntuacion(b) - puntuacion(a));
}

/**
 * El nombre de una empresa, para compararlo: sin mayúsculas, acentos,
 * signos ni la forma jurídica ("S.L.", "S.A.", "SLU", "Lda", "Ltda",
 * "ME", "EIRELI"). Así "Panadería La Espiga, S.L." y "PANADERIA LA
 * ESPIGA" son la misma.
 */
export function nombreParaComparar(nombre: string): string {
  return nombre
    .toLocaleLowerCase("es")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9ñ ]+/g, " ")
    .replace(/\b(s ?l ?u?|s ?a ?u?|s ?c ?p?|c ?b|sll|lda|ltda|me|eireli|unipessoal)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Si dos nombres (ya pasados por `nombreParaComparar`) son la misma
 * empresa: iguales, o uno empieza por el otro si el más corto tiene al
 * menos 12 letras. Mejor quedarse corto que confundir dos negocios.
 */
export function sonElMismoNombre(uno: string, otro: string): boolean {
  if (uno.length < 3 || otro.length < 3) return false;
  if (uno === otro) return true;
  const [corto, largo] = uno.length <= otro.length ? [uno, otro] : [otro, uno];
  return corto.length >= 12 && largo.startsWith(`${corto} `);
}

/**
 * Marca los negocios que ya patrocinan a un club de ApoyaClub (Rafael,
 * 12/12/2026). Google no sabe quién patrocina a quién; ApoyaClub sí,
 * porque cada club apunta sus patrocinadores en su página pública.
 *
 * Mismo nombre (comparado con `nombreParaComparar`), o uno empieza por
 * el otro si el más corto tiene al menos 12 letras: "La Espiga" no
 * marcaría a "Bar La Espiga del Puerto", pero "Taller Hermanos Ruiz" sí
 * a "Taller Hermanos Ruiz Benidorm". Mejor quedarse corto que marcar a
 * quien no es.
 */
export function marcarPatrocinadores(
  negocios: Negocio[],
  patrocinadores: { nombre: string; propio: boolean }[],
): Negocio[] {
  const conocidos = patrocinadores
    .map((p) => ({ nombre: nombreParaComparar(p.nombre), propio: p.propio }))
    .filter((p) => p.nombre.length >= 3);
  if (conocidos.length === 0) return negocios;
  return negocios.map((negocio) => {
    const nombre = nombreParaComparar(negocio.nombre);
    const coincide = (otro: string) => sonElMismoNombre(otro, nombre);
    const propios = conocidos.filter((p) => p.propio && coincide(p.nombre));
    if (propios.length > 0) return { ...negocio, patrocina: "vuestro" };
    const deOtros = conocidos.filter((p) => !p.propio && coincide(p.nombre));
    return deOtros.length > 0 ? { ...negocio, patrocina: "otro" } : negocio;
  });
}

/** Cuántas consultas le quedan al club este mes. */
export function busquedasQueQuedan(hechasEsteMes: number): number {
  return Math.max(0, BUSQUEDAS_AL_MES - hechasEsteMes);
}

/** El primer día del mes en curso (UTC), para contar las búsquedas. */
export function inicioDelMes(ahora = new Date()): string {
  return new Date(Date.UTC(ahora.getUTCFullYear(), ahora.getUTCMonth(), 1)).toISOString();
}

/**
 * Negocios de prueba para enseñar la pantalla sin clave de Google (solo
 * fuera de producción). Nombres inventados y marcados como ejemplo.
 */
export function negociosDePrueba(tipo: TipoDeNegocio, nombreDelTipo: string): Negocio[] {
  const base = TIPOS_DE_NEGOCIO.findIndex((t) => t.id === tipo) + 1;
  const calles = ["C/ Mayor", "Av. del Deporte", "C/ del Mar", "Plaza de la Iglesia", "C/ Valencia", "Av. Europa"];
  return Array.from({ length: 6 }, (_, i) => ({
    id: `prueba-${tipo}-${i}`,
    nombre: `${nombreDelTipo} de ejemplo ${i + 1}`,
    direccion: `${calles[i % calles.length]}, ${10 + i * 7}`,
    telefono: `+34 965 ${String(100 + base * 11 + i).slice(-3)} ${String(10 + i * 13).padStart(2, "0")} ${String(20 + base).slice(-2)}`,
    web: null,
    nota: Math.round((4.9 - ((i * 0.17 + base * 0.03) % 0.9)) * 10) / 10,
    resenas: [312, 148, 76, 540, 29, 201][i % 6],
    distanciaKm: Math.round((0.3 + i * 0.6 + base * 0.05) * 10) / 10,
    enlaceMapa: null,
  }));
}

/**
 * Sin clave de Google y fuera de producción se enseñan los datos de
 * prueba. En producción sin clave, la pantalla dice que aún no está
 * activado.
 */
export function hayModoDePrueba(): boolean {
  return !process.env.GOOGLE_PLACES_API_KEY && process.env.NODE_ENV !== "production";
}

/** Si la búsqueda se puede usar (con clave de Google o en pruebas). */
export function busquedaDisponible(): boolean {
  return Boolean(process.env.GOOGLE_PLACES_API_KEY) || hayModoDePrueba();
}
