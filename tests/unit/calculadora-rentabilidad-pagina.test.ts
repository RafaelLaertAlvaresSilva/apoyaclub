import { describe, expect, it } from "vitest";
import { calcularRentabilidad } from "@/lib/calculadora-rentabilidad";
import { TEXTOS_RENTABILIDAD, hayRentabilidadEn } from "@/lib/calculadora-rentabilidad-textos";

/**
 * Los ejemplos escritos en la página tienen que salir igual que la cuenta
 * de la calculadora: si alguien cambia la cuenta o un número del texto,
 * esto avisa.
 */
describe("página de la calculadora de rentabilidad", () => {
  it("existe en España, Portugal y Brasil, no en inglés", () => {
    expect(hayRentabilidadEn("es")).toBe(true);
    expect(hayRentabilidadEn("pt")).toBe(true);
    expect(hayRentabilidadEn("br")).toBe(true);
    expect(hayRentabilidadEn("en")).toBe(false);
  });

  it("el ejemplo en euros (España y Portugal) da 9 por compra, 56 compras y 6 clientes al mes", () => {
    const r = calcularRentabilidad({ coste: 500, ticket: 30, margen: 40, descuento: 10, meses: 10 });
    expect(r).toMatchObject({ porCompra: 9, compras: 56, clientesAlMes: 6 });
    for (const idioma of ["es", "pt"] as const) {
      const texto = TEXTOS_RENTABILIDAD[idioma].ejemplo.join(" ");
      for (const cifra of ["500 €", "30 €", "40 %", "10 %", "9 €", "56", "6 clientes"]) expect(texto).toContain(cifra);
    }
  });

  it("el ejemplo en reales (Brasil) da 18 por compra, 84 compras y 9 clientes al mes", () => {
    const r = calcularRentabilidad({ coste: 1500, ticket: 60, margen: 40, descuento: 10, meses: 10 });
    expect(r).toMatchObject({ porCompra: 18, compras: 84, clientesAlMes: 9 });
    const texto = TEXTOS_RENTABILIDAD.br.ejemplo.join(" ");
    for (const cifra of ["R$ 1.500", "R$ 60", "R$ 18", "84 compras", "9 clientes"]) expect(texto).toContain(cifra);
  });

  it("las descripciones para Google tienen un largo razonable", () => {
    for (const tx of Object.values(TEXTOS_RENTABILIDAD)) {
      expect(tx.metaTitulo.length).toBeLessThanOrEqual(70);
      expect(tx.metaDescripcion.length).toBeGreaterThanOrEqual(110);
      expect(tx.metaDescripcion.length).toBeLessThanOrEqual(165);
    }
  });
});
