import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { LEGAL_VERSIONS_PAIS, formatearFechaLegal } from "@/lib/legal";

// Los textos de Portugal y Brasil son propios de su ley (27/12/2026):
// estas pruebas comprueban que citan lo que esa ley pide y que no se
// cuela lo del otro país.
const pt = readFileSync("src/components/legal/TextosLegalesPt.tsx", "utf8");
const br = readFileSync("src/components/legal/TextosLegalesBr.tsx", "utf8");

describe("textos legales de Portugal", () => {
  it("citan la ley portuguesa y la CNPD", () => {
    expect(pt).toContain("Lei n.º 58/2019");
    expect(pt).toContain("Lei n.º 41/2004");
    expect(pt).toContain("CNPD");
  });
  it("usan los precios de España, en euros", () => {
    expect(pt).toContain("29,90 €/mês");
    expect(pt).toContain("249 €/ano");
    expect(pt).not.toContain("R$");
  });
  it("no hablan de la ley brasileña", () => {
    expect(pt).not.toMatch(/LGPD|ANPD|Marco Civil/);
  });
});

describe("textos legales de Brasil", () => {
  it("citan la LGPD, la ANPD, el Marco Civil y el CDC", () => {
    expect(br).toContain("LGPD");
    expect(br).toContain("ANPD");
    expect(br).toContain("Marco Civil da Internet");
    expect(br).toContain("art. 49 do Código de Defesa do Consumidor");
  });
  it("dan el canal de atención en lugar de encarregado", () => {
    expect(br).toContain("Resolução CD/ANPD nº 2/2022");
    expect(br).toContain("canal de atendimento");
  });
  it("ofrecen el foro brasileño", () => {
    expect(br).toContain("foro brasileiro");
  });
  it("usan los precios en reales", () => {
    expect(br).toContain("R$ 89/mês");
    expect(br).not.toContain("€");
  });
});

describe("fechas de los textos de cada país", () => {
  it("se escriben en el portugués de cada país", () => {
    expect(formatearFechaLegal(LEGAL_VERSIONS_PAIS.pt.terms, "pt-PT")).toBe("27 de dezembro de 2026");
    expect(formatearFechaLegal(LEGAL_VERSIONS_PAIS.br.terms, "pt-BR")).toBe("27 de dezembro de 2026");
  });
});
