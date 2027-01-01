import { esporteFemininoDeBaseBr } from "./esporte-feminino-de-base";
import { responsabilidadeSocialEsporteDeBaseBr } from "./responsabilidade-social-esporte-de-base";
import { patrocinioEmProdutosOuServicosBr } from "./patrocinio-em-produtos-ou-servicos";
import { patrocinarClubesEmCadaCidadeBr } from "./patrocinar-clubes-em-cada-cidade";
import { comoPatrocinarPassoAPassoBr } from "./como-patrocinar-passo-a-passo";
import { quantoCustaPatrocinarBr } from "./quanto-custa-patrocinar";
import { ideiasParaOSeuNegocioBr } from "./ideias-para-o-seu-negocio";
import { escolherClubeParaPatrocinarBr } from "./escolher-clube-para-patrocinar";
import type { Guia } from "@/lib/guias/tipos";
import { comoConseguirPatrocinio } from "./como-conseguir-patrocinio";
import { leiDeIncentivoAoEsporte } from "./lei-de-incentivo-ao-esporte";
import { midiaKitClubeEsportivo } from "./midia-kit-clube-esportivo";
import { quantoCobrarDePatrocinio } from "./quanto-cobrar-de-patrocinio";
import { ideiasDePatrocinio } from "./ideias-de-patrocinio";

/**
 * Los guias para clubes de Brasil (/br/guias), escritos para el mercado
 * brasileño con sus leyes y fuentes (Rafael, 27/12/2026). No son
 * traducciones de los de España. El más nuevo, arriba.
 */
export const GUIAS_BR: Guia[] = [esporteFemininoDeBaseBr, responsabilidadeSocialEsporteDeBaseBr, patrocinioEmProdutosOuServicosBr, patrocinarClubesEmCadaCidadeBr, comoPatrocinarPassoAPassoBr, quantoCustaPatrocinarBr, ideiasParaOSeuNegocioBr, escolherClubeParaPatrocinarBr, ideiasDePatrocinio, quantoCobrarDePatrocinio, midiaKitClubeEsportivo, comoConseguirPatrocinio, leiDeIncentivoAoEsporte];
