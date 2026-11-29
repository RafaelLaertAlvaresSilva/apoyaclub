import { describe, expect, it } from "vitest";
import { calcularRentabilidad } from "@/app/[locale]/components/CalculadoraRentabilidad";

describe("calculadora de rentabilidad para la empresa", () => {
  it("500 € de patrocinio, 30 € por compra, 40 % de margen y 10 % de descuento en 10 meses", () => {
    const r = calcularRentabilidad({ coste: 500, ticket: 30, margen: 40, descuento: 10, meses: 10, familias: 250 });
    // Cada compra deja 30 × 0,40 − 30 × 0,10 = 9 €; 500 / 9 = 55,6 → 56 compras; 56 / 10 → 6 al mes.
    expect(r?.porCompra).toBeCloseTo(9);
    expect(r?.compras).toBe(56);
    expect(r?.clientesAlMes).toBe(6);
    expect(r?.porcentajeFamilias).toBeCloseTo(2.4);
  });

  it("sin descuento ni familias", () => {
    const r = calcularRentabilidad({ coste: 500, ticket: 30, margen: 40, descuento: 0, meses: 10 });
    expect(r?.porCompra).toBeCloseTo(12);
    expect(r?.compras).toBe(42);
    expect(r?.clientesAlMes).toBe(5);
    expect(r?.porcentajeFamilias).toBeNull();
  });

  it("no da resultado si el descuento se come el margen o faltan datos", () => {
    expect(calcularRentabilidad({ coste: 500, ticket: 30, margen: 20, descuento: 20, meses: 10 })).toBeNull();
    expect(calcularRentabilidad({ coste: Number.NaN, ticket: 30, margen: 40, descuento: 0, meses: 10 })).toBeNull();
    expect(calcularRentabilidad({ coste: 500, ticket: 30, margen: 140, descuento: 0, meses: 10 })).toBeNull();
  });
});
