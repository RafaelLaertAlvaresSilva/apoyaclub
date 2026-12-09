import type { Partido } from "@/lib/publico-partidos";
import { ETIQUETA_RED_SOCIAL, type CifraDeAlcance, type InformeDeAlcance } from "@/lib/alcance";
import type { ClubProfile, ClubSponsor, ClubTeam, DossierSectionKey, SocialLinks } from "@/lib/types";
import { normalizarDeporte } from "@/lib/deportes";

/**
 * Constantes y helpers del dossier PDF (Fase 9), compartidos por el
 * panel (selector de secciones) y el generador de PDF.
 */

/**
 * Las secciones del dossier, y dónde se rellena cada una.
 *
 * `donde` existe para que una sección vacía no sea un callejón sin
 * salida. Antes, la que no tenía datos salía en gris con un "todavía no
 * has añadido datos" y ahí se acababa: el club tenía que adivinar en
 * qué pestaña del panel se rellenaba eso. Ahora se pulsa y lleva.
 */
export const SECCIONES_DOSSIER: {
  id: DossierSectionKey;
  etiqueta: string;
  descripcion: string;
  donde: string;
}[] = [
  {
    id: "identidad",
    etiqueta: "Identidad",
    descripcion: "Quiénes somos, ubicación y contacto.",
    donde: "/panel/perfil#identidad",
  },
  {
    id: "historia",
    etiqueta: "Historia",
    descripcion: "Año de fundación e hitos.",
    donde: "/panel/perfil#historia",
  },
  {
    id: "equipos",
    etiqueta: "Equipos",
    descripcion: "Deporte, categoría y nivel de cada equipo.",
    donde: "/panel/perfil#equipos",
  },
  {
    id: "cantera",
    etiqueta: "Cantera",
    descripcion: "Equipos, jugadores y familias (datos agregados).",
    donde: "/panel/perfil#cantera",
  },
  {
    id: "audiencia",
    etiqueta: "Audiencia",
    descripcion: "A cuánta gente llegas, con el origen de cada cifra y sin sumar unas con otras.",
    donde: "/panel/perfil#audiencia",
  },
  {
    id: "instalaciones",
    etiqueta: "Instalaciones",
    descripcion: "Descripción de las instalaciones del club.",
    donde: "/panel/perfil#instalaciones",
  },
  {
    id: "patrocinadores",
    etiqueta: "Patrocinadores actuales",
    descripcion: "Marcas que ya confían en el club.",
    donde: "/panel/patrocinadores",
  },
];

export const ETIQUETA_SECCION_DOSSIER: Record<DossierSectionKey, string> = SECCIONES_DOSSIER.reduce(
  (acumulado, seccion) => ({ ...acumulado, [seccion.id]: seccion.etiqueta }),
  {} as Record<DossierSectionKey, string>,
);

/**
 * Qué secciones tienen contenido real que mostrar, con el mismo
 * criterio que la página pública del club (`club/[slug]/page.tsx`): no
 * se ofrece incluir una sección vacía en el dossier.
 */
export function seccionesConContenido(
  perfil: ClubProfile,
  equipos: ClubTeam[],
  patrocinadores: ClubSponsor[],
  partidos: Partido[] = [],
): Set<DossierSectionKey> {
  const disponibles = new Set<DossierSectionKey>();

  if (perfil.description || perfil.photoUrls.length > 0 || perfil.website || perfil.videoUrl) {
    disponibles.add("identidad");
  }
  if (perfil.foundingYear != null || perfil.milestones.length > 0) {
    disponibles.add("historia");
  }
  if (equipos.length > 0) {
    disponibles.add("equipos");
  }
  if (
    perfil.youthTeamsCount != null ||
    perfil.youthPlayersCount != null ||
    perfil.youthFamiliesCount != null
  ) {
    disponibles.add("cantera");
  }
  // La audiencia ya no depende solo de lo que el club escriba en su
  // ficha: un club que solo apunta el público de sus partidos tiene la
  // mejor cifra de todas y antes se quedaba sin sección.
  if (
    partidos.length > 0 ||
    perfil.membersCount != null ||
    perfil.estimatedReach != null ||
    perfil.averageAttendance != null ||
    Object.values(perfil.followersByNetwork).some((valor) => valor != null)
  ) {
    disponibles.add("audiencia");
  }
  if (perfil.facilities) {
    disponibles.add("instalaciones");
  }
  if (patrocinadores.length > 0) {
    disponibles.add("patrocinadores");
  }

  return disponibles;
}

/** Selección por defecto la primera vez que un club abre el dossier:
 * todas las secciones que ya tienen contenido. */
export function seccionesPorDefecto(disponibles: Set<DossierSectionKey>): DossierSectionKey[] {
  return SECCIONES_DOSSIER.map((seccion) => seccion.id).filter((id) => disponibles.has(id));
}

/** Igual que `deportesDelClub` en `app/club/[slug]/data.ts`: no hay un
 * campo "deporte" a nivel de club, así que se calcula a partir de los
 * deportes de sus equipos. Se duplica aquí (helper puro, sin datos) para
 * no importar código de `app/` desde `lib/`. */
export function deportesDelClub(equipos: ClubTeam[]): string[] {
  // Normalizados: "voley" y "Voleibol" son el mismo deporte (`lib/deportes.ts`).
  return Array.from(
    new Set(equipos.map((equipo) => equipo.sport.trim()).filter(Boolean).map(normalizarDeporte)),
  );
}

/** Las redes en el orden en que se enseñan en el dossier. */
const ORDEN_REDES: (keyof SocialLinks)[] = ["instagram", "facebook", "tiktok", "youtube", "twitter"];

export type RedDelClub = {
  red: keyof SocialLinks;
  nombre: string;
  /** La dirección sin "https://", para que se lea entera. */
  direccion: string | null;
  seguidores: number | null;
};

/**
 * Las redes del club para el apartado "Redes sociales" del dossier: cada
 * una con su dirección y sus seguidores juntos. Antes las direcciones
 * iban en una línea suelta debajo de "Quiénes somos" y los seguidores
 * por otro lado, entre las cifras de audiencia.
 */
export function redesDelClub(perfil: ClubProfile): RedDelClub[] {
  return ORDEN_REDES.map((red) => ({
    red,
    nombre: ETIQUETA_RED_SOCIAL[red],
    direccion: perfil.socialLinks[red] ? limpiarDireccion(perfil.socialLinks[red]!) : null,
    seguidores: perfil.followersByNetwork[red] ?? null,
  })).filter((red) => red.direccion || red.seguidores != null);
}

/** "https://www.club.es/" → "www.club.es". */
export function limpiarDireccion(url: string): string {
  return url.trim().replace(/^https?:\/\//, "").replace(/\/$/, "");
}

/**
 * Las cifras de audiencia que se enseñan en el dossier, en una sola
 * rejilla y sin tecnicismos: las contadas y las que da el club. Se
 * quedan fuera las deducidas (cuentas hechas con las otras, que
 * costaba entender) y los seguidores, que van con su red en "Redes
 * sociales". Tampoco el número de equipos, que ya tiene su apartado.
 */
export function cifrasSencillasDeAudiencia(informe: InformeDeAlcance): CifraDeAlcance[] {
  return informe.bloques
    .filter((bloque) => bloque.id !== "deducido")
    .flatMap((bloque) => bloque.cifras)
    .filter((cifra) => !cifra.id.startsWith("seguidores-"))
    // Cuántos equipos tiene el club ya lo dice el apartado "Equipos".
    .filter((cifra) => cifra.unidad !== "equipos");
}

/**
 * La sección "Nuestra audiencia" del dossier (Rafael, 8/12/2026): antes
 * eran dos ("Cantera" y "Audiencia en cifras") con cifras que se
 * contradecían y tres bloques que costaba entender. Ahora, dos grupos
 * y nada más:
 *
 *   - El club: equipos, jugadores, familias y socios.
 *   - En los partidos: el público medio y el récord de público.
 *
 * Los seguidores van en "Redes sociales", con el enlace a cada red.
 */
export function audienciaDelDossier(informe: InformeDeAlcance): {
  club: CifraDeAlcance[];
  partidos: CifraDeAlcance[];
} {
  const todas = informe.bloques.flatMap((bloque) => bloque.cifras);
  const porIds = (ids: string[]) =>
    ids.map((id) => todas.find((cifra) => cifra.id === id)).filter((cifra): cifra is CifraDeAlcance => !!cifra);
  return {
    club: porIds(["equipos", "jugadores", "familias", "socios"]),
    partidos: porIds(["publicoMedio", "mejorPartido"]),
  };
}
