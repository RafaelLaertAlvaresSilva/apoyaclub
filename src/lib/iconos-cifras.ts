/**
 * Los iconos de las cifras del club (Rafael, 8/12/2026: "un símbolo para
 * cada cifra"). Trazos de 24×24 al estilo de Lucide (licencia ISC).
 *
 * Solo los datos: los dibuja el dossier en PDF (`lib/dossier-iconos.tsx`,
 * con las piezas de react-pdf) y la página "Alcance" del panel (SVG
 * normal), así las dos enseñan el mismo símbolo para la misma cifra.
 */

export type NombreDeIcono = "equipos" | "jugadores" | "familias" | "socios" | "publico" | "record" | "seguidores";

export type TrazoDeIcono =
  | { tipo: "path"; d: string }
  | { tipo: "circle"; cx: number; cy: number; r: number }
  | { tipo: "rect"; x: number; y: number; width: number; height: number; rx: number };

const camino = (d: string): TrazoDeIcono => ({ tipo: "path", d });
const circulo = (cx: number, cy: number, r: number): TrazoDeIcono => ({ tipo: "circle", cx, cy, r });

export const TRAZOS_DE_ICONO: Record<NombreDeIcono, TrazoDeIcono[]> = {
  equipos: [
    camino(
      "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
    ),
  ],
  jugadores: [circulo(12, 7, 4), camino("M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2")],
  familias: [
    camino("M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"),
    circulo(9, 7, 4),
    camino("M22 21v-2a4 4 0 0 0-3-3.87"),
    camino("M16 3.13a4 4 0 0 1 0 7.75"),
  ],
  socios: [
    { tipo: "rect", x: 2, y: 5, width: 20, height: 14, rx: 2 },
    circulo(9, 11, 2),
    camino("M6.17 16a3 3 0 0 1 5.66 0"),
    camino("M15 10h3"),
    camino("M15 14h3"),
  ],
  // Una entrada: el público que va a los partidos.
  publico: [
    camino("M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"),
    camino("M13 5v2"),
    camino("M13 17v2"),
    camino("M13 11v2"),
  ],
  record: [
    camino("M6 9H4.5a2.5 2.5 0 0 1 0-5H6"),
    camino("M18 9h1.5a2.5 2.5 0 0 0 0-5H18"),
    camino("M4 22h16"),
    camino("M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"),
    camino("M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"),
    camino("M18 2H6v7a6 6 0 0 0 12 0V2Z"),
  ],
  seguidores: [
    circulo(18, 5, 3),
    circulo(6, 12, 3),
    circulo(18, 19, 3),
    camino("M8.59 13.51 15.42 17.49"),
    camino("M15.41 6.51 8.59 10.49"),
  ],
};

/** Qué icono lleva cada cifra del alcance (`lib/alcance.ts`). */
export function iconoDeCifra(id: string): NombreDeIcono {
  if (id === "equipos") return "equipos";
  if (id === "jugadores") return "jugadores";
  if (id === "familias") return "familias";
  if (id === "socios") return "socios";
  if (id === "mejorPartido") return "record";
  if (id.startsWith("seguidores")) return "seguidores";
  return "publico";
}

/** Color y siglas de cada red, para su insignia (no su logo: son marcas registradas). */
export const INSIGNIA_DE_RED: Record<string, { color: string; siglas: string }> = {
  instagram: { color: "#D6336C", siglas: "IG" },
  facebook: { color: "#1877F2", siglas: "FB" },
  tiktok: { color: "#111111", siglas: "TT" },
  twitter: { color: "#111111", siglas: "X" },
  youtube: { color: "#E02424", siglas: "YT" },
  web: { color: "#0F766E", siglas: "WEB" },
};
