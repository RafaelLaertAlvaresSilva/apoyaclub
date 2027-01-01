import type { Bloque, CategoriaDeGuia, Guia } from "./tipos";
import { comoConseguirPatrocinadores } from "@/content/guias/como-conseguir-patrocinadores";
import { comoHacerUnDossierDePatrocinio } from "@/content/guias/como-hacer-un-dossier-de-patrocinio";
import { GUIAS_DE_DEPORTE } from "@/content/guias/deportes";
import { ideasDePatrocinio } from "@/content/guias/ideas-de-patrocinio";
import { contratoDePatrocinio } from "@/content/guias/contrato-de-patrocinio";
import { patrocinioDonacionMecenazgo } from "@/content/guias/patrocinio-donacion-mecenazgo";
import { cuantoCobrarPatrocinio } from "@/content/guias/cuanto-cobrar-patrocinio";
import { queElPatrocinadorRenueve } from "@/content/guias/que-el-patrocinador-renueve";
import { pedirPatrocinioPorCorreo } from "@/content/guias/pedir-patrocinio-por-correo";
import { porQuePatrocinarUnClub, ventajasFiscalesDelPatrocinio } from "@/content/guias/para-empresas";
import { retornoDelPatrocinio } from "@/content/guias/retorno-del-patrocinio";
import { elegirClubParaPatrocinar } from "@/content/guias/elegir-club-para-patrocinar";
import { ideasParaTuNegocio } from "@/content/guias/ideas-para-tu-negocio";
import { cuantoCuestaPatrocinar } from "@/content/guias/cuanto-cuesta-patrocinar";
import { comoPatrocinarPasoAPaso } from "@/content/guias/como-patrocinar-paso-a-paso";
import { patrocinarClubesEnCadaCiudad } from "@/content/guias/patrocinar-clubes-en-cada-ciudad";
import { patrocinioEnEspecie } from "@/content/guias/patrocinio-en-especie";
import { responsabilidadSocialDeporteBase } from "@/content/guias/responsabilidad-social-deporte-base";
import { deporteFemeninoBase } from "@/content/guias/deporte-femenino-base";
import { tiposDePatrocinio } from "@/content/guias/tipos-de-patrocinio";
import { promocionarUnClub } from "@/content/guias/promocionar-un-club";
import { subvencionesParaClubes } from "@/content/guias/subvenciones-para-clubes";
import { crearUnClubDeportivo } from "@/content/guias/crear-un-club-deportivo";
import { organizarUnTorneo } from "@/content/guias/organizar-un-torneo";

import { GUIAS_BR } from "@/content/guias-br";
import { GUIAS_PT } from "@/content/guias-pt";
import { TEXTOS_GUIAS, type IdiomaDeGuia } from "./textos";

export type { Bloque, CategoriaDeGuia, Guia } from "./tipos";
export { TEXTOS_GUIAS, type IdiomaDeGuia } from "./textos";

/** Las guías publicadas, de la más nueva a la más antigua. Una guía
 * nueva se añade aquí arriba. */
export const GUIAS: Guia[] = [
  deporteFemeninoBase,
  responsabilidadSocialDeporteBase,
  patrocinioEnEspecie,
  patrocinarClubesEnCadaCiudad,
  comoPatrocinarPasoAPaso,
  cuantoCuestaPatrocinar,
  ideasParaTuNegocio,
  elegirClubParaPatrocinar,
  organizarUnTorneo,
  crearUnClubDeportivo,
  subvencionesParaClubes,
  promocionarUnClub,
  tiposDePatrocinio,
  retornoDelPatrocinio,
  comoHacerUnDossierDePatrocinio,
  comoConseguirPatrocinadores,
  pedirPatrocinioPorCorreo,
  contratoDePatrocinio,
  patrocinioDonacionMecenazgo,
  cuantoCobrarPatrocinio,
  queElPatrocinadorRenueve,
  ideasDePatrocinio,
  porQuePatrocinarUnClub,
  ventajasFiscalesDelPatrocinio,
  ...GUIAS_DE_DEPORTE,
];

/** Las guías de Brasil, escritas para clubes brasileños (no son
 * traducciones). */
export { GUIAS_BR, GUIAS_PT };

/** Los idiomas que tienen guías. Desde inglés (/en) se va a las de
 * España. */
export const IDIOMAS_DE_GUIAS = ["es", "br", "pt"] as const;

export function hayGuiasEn(idioma: string): idioma is IdiomaDeGuia {
  return (IDIOMAS_DE_GUIAS as readonly string[]).includes(idioma);
}

/** Las guías de un idioma, de la más nueva a la más antigua. */
export function guiasDe(idioma: IdiomaDeGuia): Guia[] {
  return idioma === "br" ? GUIAS_BR : idioma === "pt" ? GUIAS_PT : GUIAS;
}

/** El nombre del tema en español (para el resto de idiomas, `TEXTOS_GUIAS`). */
export const NOMBRE_CATEGORIA: Record<CategoriaDeGuia, string> = TEXTOS_GUIAS.es.categorias;

export function guiaPorSlug(slug: string, idioma: IdiomaDeGuia = "es"): Guia | undefined {
  return guiasDe(idioma).find((g) => g.slug === slug);
}

export function guiasRelacionadas(guia: Guia, idioma: IdiomaDeGuia = "es"): Guia[] {
  const elegidas = guia.relacionadas
    .map((slug) => guiaPorSlug(slug, idioma))
    .filter((g): g is Guia => g !== undefined && g.slug !== guia.slug);
  // Si aún no hay bastantes, se completa con las más recientes.
  for (const otra of guiasDe(idioma)) {
    if (elegidas.length >= 3) break;
    if (otra.slug !== guia.slug && !elegidas.includes(otra)) elegidas.push(otra);
  }
  return elegidas.slice(0, 3);
}

/** Los apartados de la guía, para el índice. */
export function indiceDe(guia: Guia): { id: string; titulo: string }[] {
  return guia.cuerpo
    .filter((b): b is Extract<Bloque, { tipo: "apartado" }> => b.tipo === "apartado")
    .map((b) => ({ id: b.id, titulo: b.titulo }));
}

/** El texto sin marcas: para contar palabras y para la descripción. */
export function textoPlano(texto: string): string {
  return texto.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[(.+?)\]\((.+?)\)/g, "$1");
}

function textosDe(bloque: Bloque): string[] {
  switch (bloque.tipo) {
    case "parrafo":
      return [bloque.texto];
    case "apartado":
    case "subtitulo":
      return [bloque.titulo];
    case "lista":
      return bloque.elementos;
    case "tarjetas":
      return bloque.elementos.flatMap((e) => [e.titulo, e.texto]);
    case "tabla":
      return bloque.filas.flat();
    case "consejo":
    case "error":
    case "llamada":
      return [bloque.titulo, bloque.texto];
    case "ejemplo":
      return [bloque.titulo, ...bloque.lineas];
    case "checklist":
      return [bloque.titulo, ...bloque.elementos];
  }
}

export function palabrasDe(guia: Guia): number {
  const textos = [
    guia.titulo,
    guia.entradilla,
    ...guia.resumen,
    ...guia.cuerpo.flatMap(textosDe),
    ...guia.preguntas.flatMap((p) => [p.pregunta, p.respuesta]),
  ];
  return textos.map(textoPlano).join(" ").split(/\s+/).filter(Boolean).length;
}

/** Minutos de lectura, a 220 palabras por minuto. */
export function minutosDeLectura(guia: Guia): number {
  return Math.max(1, Math.round(palabrasDe(guia) / 220));
}

/** "24 de noviembre de 2026" ("24 de novembro de 2026" en Brasil). */
export function fechaLarga(fecha: string, idioma: IdiomaDeGuia = "es"): string {
  return new Intl.DateTimeFormat(TEXTOS_GUIAS[idioma].intl, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${fecha}T00:00:00Z`),
  );
}

/** Un texto de guía partido en sus marcas: **negrita** y [enlace](href). */
export type Trozo =
  | { tipo: "texto"; texto: string }
  | { tipo: "negrita"; texto: string }
  | { tipo: "enlace"; texto: string; href: string };

const MARCAS = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;

export function trozosDe(texto: string): Trozo[] {
  const trozos: Trozo[] = [];
  let desde = 0;
  for (const m of texto.matchAll(MARCAS)) {
    const inicio = m.index ?? 0;
    if (inicio > desde) trozos.push({ tipo: "texto", texto: texto.slice(desde, inicio) });
    if (m[1] !== undefined) trozos.push({ tipo: "negrita", texto: m[1] });
    else trozos.push({ tipo: "enlace", texto: m[2], href: m[3] });
    desde = inicio + m[0].length;
  }
  if (desde < texto.length) trozos.push({ tipo: "texto", texto: texto.slice(desde) });
  return trozos;
}
