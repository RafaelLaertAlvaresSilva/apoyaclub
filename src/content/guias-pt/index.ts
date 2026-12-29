import type { Guia } from "@/lib/guias/tipos";
import { comoConseguirPatrocinioPt } from "./como-conseguir-patrocinio";
import { mecenatoDesportivo } from "./mecenato-desportivo";
import { dossierDePatrocinioPt } from "./dossier-de-patrocinio";
import { quantoCobrarPorUmPatrocinio } from "./quanto-cobrar-por-um-patrocinio";

/**
 * Los guias para clubes de Portugal (/pt/guias), en portugués de
 * Portugal y con las leyes portuguesas (Rafael, 27/12/2026). No son
 * traducciones de los de España ni de Brasil. El más nuevo, arriba.
 */
export const GUIAS_PT: Guia[] = [quantoCobrarPorUmPatrocinio, dossierDePatrocinioPt, comoConseguirPatrocinioPt, mecenatoDesportivo];
