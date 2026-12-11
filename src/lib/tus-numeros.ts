import type { InformeDeAlcance } from "@/lib/alcance";
import type { ClubProfile } from "@/lib/types";

/** Lo que enseña la tarjeta «Tus números» (Alcance y paso 3 del asistente). */
export type ValoresTusNumeros = {
  equipos: number | null;
  jugadores: number | null;
  familias: number | null;
  socios: number | null;
  publico: number | null;
  /** Si el club apunta sus partidos, la media sale de ellos. */
  publicoContado: { media: number; partidos: number } | null;
  seguidores: Partial<Record<"instagram" | "facebook" | "tiktok" | "twitter" | "youtube", number | null>>;
};

/**
 * Los valores de «Tus números» a partir del informe de alcance: jugadores
 * y equipos, la cifra que sale en el dossier (la mayor entre la ficha y
 * el total escrito), para que coincidan.
 */
export function valoresTusNumeros(informe: InformeDeAlcance, perfil: ClubProfile | null): ValoresTusNumeros {
  const cifra = (id: string) => informe.bloques.flatMap((bloque) => bloque.cifras).find((c) => c.id === id) ?? null;
  const publico = cifra("publicoMedio");
  return {
    equipos: cifra("equipos")?.valor ?? perfil?.youthTeamsCount ?? null,
    jugadores: cifra("jugadores")?.valor ?? perfil?.youthPlayersCount ?? null,
    familias: perfil?.youthFamiliesCount ?? null,
    socios: perfil?.membersCount ?? null,
    publico: perfil?.averageAttendance ?? null,
    publicoContado:
      publico && publico.origen === "contado"
        ? { media: publico.valor, partidos: cifra("partidosApuntados")?.valor ?? 0 }
        : null,
    seguidores: perfil?.followersByNetwork ?? {},
  };
}
