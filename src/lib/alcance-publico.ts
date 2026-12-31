import {
  MINIMO_PARA_VENDER,
  MINIMO_SEGUIDORES,
  calcularAlcance,
  cifraQueSuma,
  cifrasDelInforme,
  resumenLlano,
  type CifraDeAlcance,
  type TraducirAlcance,
} from "@/lib/alcance";
import type { ClubProfile, SocialLinks } from "@/lib/types";

/**
 * «¿A cuánta gente llega tu club?» (Rafael, 31/12/2026): herramienta
 * gratuita y sin cuenta. Usa la misma cuenta que el panel (`alcance.ts`),
 * así que lo que el club ve aquí es lo que luego le sale dentro.
 *
 * Es una muestra: aquí todo es «declarado». Contar el público partido a
 * partido, y que las cifras vayan solas al dossier, es de dentro.
 */
export type RedSocial = keyof SocialLinks;
export const REDES: RedSocial[] = ["instagram", "facebook", "tiktok", "youtube", "twitter"];

export type DatosPublicos = {
  jugadores: number | null;
  familias: number | null;
  socios: number | null;
  publico: number | null;
  red: RedSocial;
  seguidores: number | null;
};

/** El mayor número que se acepta: más es un error al escribir. */
const TOPE = 10_000_000;

function numero(valor: string | undefined): number | null {
  if (valor == null) return null;
  const limpio = valor.replace(/[.\s]/g, "").trim();
  if (!/^\d+$/.test(limpio)) return null;
  const n = Number(limpio);
  return n > 0 && n <= TOPE ? n : null;
}

/** Lo que llega en la dirección (formulario GET), ya comprobado. */
export function leerDatos(busqueda: Partial<Record<keyof DatosPublicos, string>>): DatosPublicos {
  const red = REDES.includes(busqueda.red as RedSocial) ? (busqueda.red as RedSocial) : "instagram";
  return {
    jugadores: numero(busqueda.jugadores),
    familias: numero(busqueda.familias),
    socios: numero(busqueda.socios),
    publico: numero(busqueda.publico),
    red,
    seguidores: numero(busqueda.seguidores),
  };
}

export function hayDatos(datos: DatosPublicos): boolean {
  return [datos.jugadores, datos.familias, datos.socios, datos.publico, datos.seguidores].some((n) => n != null);
}

export type CifraRevisada = {
  cifra: CifraDeAlcance;
  /** Si llega al mínimo para ponerla delante de una empresa. */
  suma: boolean;
  /** El mínimo, para decírselo al club si no llega. */
  minimo: number | null;
};

export type InformePublico = {
  frases: string[];
  personasDistintas: CifraDeAlcance | null;
  cifras: CifraRevisada[];
};

/**
 * La ficha mínima que lee `calcularAlcance`. Solo lleva lo que el club
 * escribe aquí; el resto de la ficha no se usa en la cuenta.
 */
function fichaDeLaMuestra(datos: DatosPublicos): ClubProfile {
  return {
    youthPlayersCount: datos.jugadores,
    youthFamiliesCount: datos.familias,
    membersCount: datos.socios,
    averageAttendance: datos.publico,
    followersByNetwork: datos.seguidores ? { [datos.red]: datos.seguidores } : {},
    youthTeamsCount: null,
    estimatedReach: null,
  } as unknown as ClubProfile;
}

const ORDEN = ["publicoMedio", "jugadores", "familias", "socios"];

export function informePublico(datos: DatosPublicos, t: TraducirAlcance, intlLocale = "es-ES"): InformePublico {
  const informe = calcularAlcance({ perfil: fichaDeLaMuestra(datos), equipos: [], partidos: [] }, t, intlLocale);
  const todas = cifrasDelInforme(informe);
  const personasDistintas = todas.find((c) => c.id === "personasDistintas") ?? null;
  const posicion = (c: CifraDeAlcance) => {
    const i = ORDEN.indexOf(c.id);
    return i === -1 ? ORDEN.length : i;
  };
  const cifras = todas
    .filter((c) => ORDEN.includes(c.id) || c.id.startsWith("seguidores-"))
    .sort((a, b) => posicion(a) - posicion(b))
    .map((cifra) => ({
      cifra,
      suma: cifraQueSuma(cifra),
      minimo: cifra.id.startsWith("seguidores-") ? MINIMO_SEGUIDORES : (MINIMO_PARA_VENDER[cifra.id] ?? null),
    }));
  // Las frases, solo con las cifras que llegan al mínimo: si no, se le
  // daría al club una frase que justo debajo le decimos que no destaque.
  const informeQueSuma = {
    ...informe,
    bloques: informe.bloques.map((bloque) => ({ ...bloque, cifras: bloque.cifras.filter(cifraQueSuma) })),
  };
  return { frases: resumenLlano(informeQueSuma, t, intlLocale), personasDistintas, cifras };
}
