import { AlignmentType, BorderStyle, Document, Footer, ImageRun, Packer, Paragraph, TextRun } from "docx";
import type { ContenidoContrato } from "@/lib/contrato-patrocinio";
import { encajarEn, type ImagenDescargada } from "@/lib/imagenes-remotas";

/**
 * El modelo de contrato en Word, para que el club (con su abogado o su
 * gestor) lo revise y lo cambie antes de mandarlo. Ver
 * `contrato-patrocinio.ts`.
 */

const NAVY = "14304F";
const AMBAR = "92400E";
const FONDO_AVISO = "FEF3C7";
const GRIS_TENUE = "71717A";

function parrafo(texto: string, opciones: { negrita?: boolean; espacioDespues?: number; justificado?: boolean } = {}) {
  return new Paragraph({
    alignment: opciones.justificado === false ? AlignmentType.LEFT : AlignmentType.JUSTIFIED,
    spacing: { after: opciones.espacioDespues ?? 140, line: 300 },
    children: [new TextRun({ text: texto, bold: opciones.negrita, size: 22 })],
  });
}

function titulo(texto: string) {
  return new Paragraph({
    spacing: { before: 260, after: 120 },
    keepNext: true,
    children: [new TextRun({ text: texto, bold: true, size: 23, color: NAVY })],
  });
}

/** Medidas máximas del escudo, en puntos: cabe uno alto o uno apaisado. */
export const ESCUDO_ANCHO = 110;
export const ESCUDO_ALTO = 70;

export async function generarContratoWord(contenido: ContenidoContrato, escudo?: ImagenDescargada | null): Promise<Buffer> {
  const cuerpo: Paragraph[] = [];

  // El escudo del club, arriba a la derecha (Rafael, 2/12/2026).
  if (escudo) {
    const { ancho, alto } = encajarEn(escudo, ESCUDO_ANCHO, ESCUDO_ALTO);
    cuerpo.push(
      new Paragraph({
        alignment: AlignmentType.RIGHT,
        spacing: { after: 200 },
        children: [new ImageRun({ type: escudo.tipo, data: escudo.data, transformation: { width: ancho, height: alto } })],
      }),
    );
  }

  // El aviso, en un recuadro amarillo arriba del todo.
  const bordeAviso = { style: BorderStyle.SINGLE, size: 12, color: "F59E0B", space: 6 };
  contenido.aviso.forEach((linea, i) => {
    cuerpo.push(
      new Paragraph({
        shading: { fill: FONDO_AVISO },
        border: {
          top: i === 0 ? bordeAviso : undefined,
          bottom: i === contenido.aviso.length - 1 ? bordeAviso : undefined,
          left: bordeAviso,
          right: bordeAviso,
        },
        spacing: { after: i === contenido.aviso.length - 1 ? 360 : 60 },
        children: [new TextRun({ text: linea, bold: i === 0, size: i === 0 ? 22 : 20, color: AMBAR })],
      }),
    );
  });

  cuerpo.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 320 },
      children: [new TextRun({ text: contenido.titulo.toUpperCase(), bold: true, size: 28, color: NAVY })],
    }),
  );

  cuerpo.push(parrafo(contenido.lugarYFecha, { espacioDespues: 240, justificado: false }));

  cuerpo.push(titulo(contenido.apartados.reunidos));
  for (const linea of contenido.reunidos) cuerpo.push(parrafo(linea));

  cuerpo.push(titulo(contenido.apartados.exponen));
  for (const linea of contenido.exponen) cuerpo.push(parrafo(linea));

  cuerpo.push(titulo(contenido.apartados.clausulas));
  for (const clausula of contenido.clausulas) {
    cuerpo.push(titulo(clausula.titulo));
    for (const linea of clausula.parrafos) cuerpo.push(parrafo(linea));
    for (const punto of clausula.lista ?? []) {
      cuerpo.push(
        new Paragraph({
          bullet: { level: 0 },
          spacing: { after: 80 },
          children: [new TextRun({ text: punto, size: 22 })],
        }),
      );
    }
  }

  // Las firmas, una debajo de otra con su raya.
  for (const firma of [contenido.firmaClub, contenido.firmaEmpresa]) {
    cuerpo.push(new Paragraph({ spacing: { before: 600, after: 0 }, children: [new TextRun({ text: "" })] }));
    cuerpo.push(
      new Paragraph({
        border: { top: { style: BorderStyle.SINGLE, size: 6, color: "A1A1AA", space: 4 } },
        spacing: { after: 60 },
        children: firma.split("\n").flatMap((linea, i) => [
          ...(i > 0 ? [new TextRun({ text: "", break: 1 })] : []),
          new TextRun({ text: linea, size: 20, bold: i === 0 }),
        ]),
      }),
    );
  }

  const documento = new Document({
    title: contenido.titulo,
    styles: { default: { document: { run: { font: "Calibri", size: 22, color: "18181B" } } } },
    sections: [
      {
        properties: { page: { margin: { top: 1000, right: 1100, bottom: 1000, left: 1100 } } },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [new TextRun({ text: contenido.pie, size: 15, color: GRIS_TENUE })],
              }),
            ],
          }),
        },
        children: cuerpo,
      },
    ],
  });

  return Packer.toBuffer(documento);
}
