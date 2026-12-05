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
/** Más lejos que esto no se enseña. */
export const DISTANCIA_MAXIMA_KM = 15;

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

/** Quita los lejanos y los ordena de mejor a peor. */
export function ordenarNegocios(negocios: Negocio[]): Negocio[] {
  return negocios
    .filter((n) => n.distanciaKm === null || n.distanciaKm <= DISTANCIA_MAXIMA_KM)
    .sort((a, b) => puntuacion(b) - puntuacion(a));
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
