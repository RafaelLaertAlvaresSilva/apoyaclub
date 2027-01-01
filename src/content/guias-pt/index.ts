import { desportoFemininoFormacaoPt } from "./desporto-feminino-formacao";
import { rscDesportoDeFormacaoPt } from "./rsc-desporto-de-formacao";
import { patrocinioEmEspeciePt } from "./patrocinio-em-especie";
import { patrocinarClubesEmCadaCidadePt } from "./patrocinar-clubes-em-cada-cidade";
import { comoPatrocinarPassoAPassoPt } from "./como-patrocinar-passo-a-passo";
import { quantoCustaPatrocinarPt } from "./quanto-custa-patrocinar";
import { ideiasParaOSeuNegocioPt } from "./ideias-para-o-seu-negocio";
import { escolherClubeParaPatrocinarPt } from "./escolher-clube-para-patrocinar";
import type { Guia } from "@/lib/guias/tipos";
import { comoConseguirPatrocinioPt } from "./como-conseguir-patrocinio";
import { mecenatoDesportivo } from "./mecenato-desportivo";
import { dossierDePatrocinioPt } from "./dossier-de-patrocinio";
import { quantoCobrarPorUmPatrocinio } from "./quanto-cobrar-por-um-patrocinio";
import { ideiasDePatrocinioPt } from "./ideias-de-patrocinio";

/**
 * Los guias para clubes de Portugal (/pt/guias), en portugués de
 * Portugal y con las leyes portuguesas (Rafael, 27/12/2026). No son
 * traducciones de los de España ni de Brasil. El más nuevo, arriba.
 */
export const GUIAS_PT: Guia[] = [desportoFemininoFormacaoPt, rscDesportoDeFormacaoPt, patrocinioEmEspeciePt, patrocinarClubesEmCadaCidadePt, comoPatrocinarPassoAPassoPt, quantoCustaPatrocinarPt, ideiasParaOSeuNegocioPt, escolherClubeParaPatrocinarPt, ideiasDePatrocinioPt, quantoCobrarPorUmPatrocinio, dossierDePatrocinioPt, comoConseguirPatrocinioPt, mecenatoDesportivo];
