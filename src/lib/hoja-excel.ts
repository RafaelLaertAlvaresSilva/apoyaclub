import { strToU8, zipSync } from "fflate";

/**
 * Un Excel (.xlsx) de una sola hoja, hecho a mano.
 *
 * Para exportar listas sencillas (la de A quién escribir) no hace falta
 * una librería de 20 MB: un .xlsx es un zip con unos pocos XML. Aquí
 * solo lo que usamos: una fila de títulos en negrita y con filtro, la
 * primera fila fija al bajar, anchos de columna y celdas de texto.
 *
 * Todo va como texto (también los teléfonos), para que Excel no se coma
 * el cero de delante ni convierta un «+34» en un número.
 */

export type ColumnaExcel = { titulo: string; ancho: number };

/** Lo que no puede ir en un XML (caracteres de control) se quita. */
function limpiar(texto: string): string {
  // eslint-disable-next-line no-control-regex
  return texto.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F￾￿]/g, "");
}

function escaparXml(texto: string): string {
  return limpiar(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Excel interpreta como fórmula lo que empieza por = + - @ si se abre
 * como CSV; en .xlsx con celdas de texto no pasa, pero por si el club lo
 * guarda luego como CSV, se protege igual (inyección de fórmulas).
 * Los teléfonos con «+34» se dejan tal cual: «+» seguido solo de
 * números, espacios y guiones no es peligroso.
 */
export function textoSeguroParaExcel(texto: string): string {
  if (/^[=@]/.test(texto) || (/^[+-]/.test(texto) && !/^[+-][\d\s().-]*$/.test(texto))) {
    return `'${texto}`;
  }
  return texto;
}

/** A, B, …, Z, AA… */
export function letraDeColumna(indice: number): string {
  let n = indice + 1;
  let letras = "";
  while (n > 0) {
    const resto = (n - 1) % 26;
    letras = String.fromCharCode(65 + resto) + letras;
    n = Math.floor((n - 1) / 26);
  }
  return letras;
}

function celda(referencia: string, valor: string, estilo: number): string {
  if (!valor) return estilo ? `<c r="${referencia}" s="${estilo}"/>` : "";
  return `<c r="${referencia}" t="inlineStr"${estilo ? ` s="${estilo}"` : ""}><is><t xml:space="preserve">${escaparXml(
    textoSeguroParaExcel(valor),
  )}</t></is></c>`;
}

export function generarHojaExcel({
  nombreHoja,
  columnas,
  filas,
}: {
  nombreHoja: string;
  columnas: ColumnaExcel[];
  filas: (string | null)[][];
}): Uint8Array {
  const ultima = letraDeColumna(columnas.length - 1);
  const totalFilas = filas.length + 1;

  const cabecera = `<row r="1">${columnas
    .map((columna, i) => celda(`${letraDeColumna(i)}1`, columna.titulo, 1))
    .join("")}</row>`;
  const cuerpo = filas
    .map((fila, f) => {
      const r = f + 2;
      return `<row r="${r}">${fila
        .map((valor, i) => celda(`${letraDeColumna(i)}${r}`, valor ?? "", 2))
        .join("")}</row>`;
    })
    .join("");

  const hoja = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>
<sheetFormatPr defaultRowHeight="15"/>
<cols>${columnas
    .map((columna, i) => `<col min="${i + 1}" max="${i + 1}" width="${columna.ancho}" customWidth="1"/>`)
    .join("")}</cols>
<sheetData>${cabecera}${cuerpo}</sheetData>
<autoFilter ref="A1:${ultima}${totalFilas}"/>
</worksheet>`;

  // Nombre de hoja: máximo 31 caracteres y sin : \ / ? * [ ]
  const nombre = escaparXml(nombreHoja.replace(/[:\\/?*[\]]/g, " ").slice(0, 31) || "Hoja1");

  const archivos: Record<string, Uint8Array> = {
    "[Content_Types].xml": strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`),
    "_rels/.rels": strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`),
    "xl/workbook.xml": strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
<sheets><sheet name="${nombre}" sheetId="1" r:id="rId1"/></sheets>
<definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="0" hidden="1">'${nombre.replace(/'/g, "''")}'!$A$1:$${ultima}$${totalFilas}</definedName></definedNames>
</workbook>`),
    "xl/_rels/workbook.xml.rels": strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`),
    // Estilos: 0 normal, 1 título (negrita, fondo verde azulado claro),
    // 2 texto normal con ajuste de línea y alineado arriba.
    "xl/styles.xml": strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FF134E4A"/><name val="Calibri"/></font></fonts>
<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFCCFBF1"/><bgColor indexed="64"/></patternFill></fill></fills>
<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left/><right/><top/><bottom style="thin"><color rgb="FF5EEAD4"/></bottom><diagonal/></border></borders>
<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
<cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="49" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyNumberFormat="1"/><xf numFmtId="49" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf></cellXfs>
<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`),
    "xl/worksheets/sheet1.xml": strToU8(hoja),
  };

  return zipSync(archivos, { level: 6 });
}
