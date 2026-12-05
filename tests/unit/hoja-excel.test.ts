import { strFromU8, unzipSync } from "fflate";
import { describe, expect, it } from "vitest";
import { generarHojaExcel, letraDeColumna, textoSeguroParaExcel } from "@/lib/hoja-excel";

function hojaDe(excel: Uint8Array): string {
  return strFromU8(unzipSync(excel)["xl/worksheets/sheet1.xml"]);
}

describe("hoja-excel", () => {
  it("es un .xlsx con todas sus piezas", () => {
    const excel = generarHojaExcel({
      nombreHoja: "A quién escribir",
      columnas: [{ titulo: "Empresa", ancho: 30 }],
      filas: [["Bar Paco"]],
    });
    expect(Object.keys(unzipSync(excel)).sort()).toEqual([
      "[Content_Types].xml",
      "_rels/.rels",
      "xl/_rels/workbook.xml.rels",
      "xl/styles.xml",
      "xl/workbook.xml",
      "xl/worksheets/sheet1.xml",
    ]);
    expect(strFromU8(unzipSync(excel)["xl/workbook.xml"])).toContain('name="A quién escribir"');
  });

  it("escapa lo que rompería el XML y deja vacías las celdas sin dato", () => {
    const hoja = hojaDe(
      generarHojaExcel({
        nombreHoja: "Hoja",
        columnas: [
          { titulo: "Empresa", ancho: 30 },
          { titulo: "Notas", ancho: 30 },
        ],
        filas: [["Café & Copas <Sol>", null]],
      }),
    );
    expect(hoja).toContain("Café &amp; Copas &lt;Sol&gt;");
    expect(hoja).toContain('<c r="B2" s="2"/>');
    expect(hoja).toContain('<autoFilter ref="A1:B2"/>');
  });

  it("guarda los teléfonos como texto, con su + y su cero", () => {
    const hoja = hojaDe(
      generarHojaExcel({
        nombreHoja: "Hoja",
        columnas: [{ titulo: "Teléfono", ancho: 20 }],
        filas: [["+34 965 12 34 56"], ["0034965123456"]],
      }),
    );
    expect(hoja).toContain(">+34 965 12 34 56<");
    expect(hoja).toContain(">0034965123456<");
  });

  it("no deja colar fórmulas", () => {
    expect(textoSeguroParaExcel("=HYPERLINK(\"x\")")).toBe("'=HYPERLINK(\"x\")");
    expect(textoSeguroParaExcel("+SUM(A1)")).toBe("'+SUM(A1)");
    expect(textoSeguroParaExcel("@algo")).toBe("'@algo");
    expect(textoSeguroParaExcel("+34 600 000 000")).toBe("+34 600 000 000");
    expect(textoSeguroParaExcel("Bar Paco")).toBe("Bar Paco");
  });

  it("nombra las columnas como Excel", () => {
    expect(letraDeColumna(0)).toBe("A");
    expect(letraDeColumna(8)).toBe("I");
    expect(letraDeColumna(25)).toBe("Z");
    expect(letraDeColumna(26)).toBe("AA");
  });
});
