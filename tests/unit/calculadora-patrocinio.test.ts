import { describe, expect, it } from "vitest";
import { CUANTOS_INICIAL, REPARTO_INICIAL, calcular, importe, redondearPrecio, repartoEfectivo } from "@/lib/calculadora-patrocinio";

describe("importe", () => {
  it("lee los importes como los escribe un club", () => {
    expect(importe("1.500")).toBe(1500);
    expect(importe("1500")).toBe(1500);
    expect(importe("1.500,90")).toBe(1500);
    expect(importe("  800 € ")).toBe(800);
    expect(importe(250)).toBe(250);
  });
  it("lo que no es un importe cuenta como 0", () => {
    expect(importe("")).toBe(0);
    expect(importe("abc")).toBe(0);
    expect(importe(-30)).toBe(0);
    expect(importe(undefined)).toBe(0);
  });
});

describe("redondearPrecio", () => {
  it("redondea hacia arriba a cifras fáciles de decir", () => {
    expect(redondearPrecio(0)).toBe(0);
    expect(redondearPrecio(233.3)).toBe(240);
    expect(redondearPrecio(1234)).toBe(1250);
    expect(redondearPrecio(3201)).toBe(3300);
  });
});

describe("repartoEfectivo", () => {
  it("si un nivel no tiene patrocinadores, su parte se reparte entre los demás", () => {
    const r = repartoEfectivo(REPARTO_INICIAL, { principal: 0, oficial: 3, colaborador: 6 });
    expect(r.principal).toBe(0);
    expect(r.oficial + r.colaborador).toBeCloseTo(100);
    expect(r.oficial / r.colaborador).toBeCloseTo(35 / 25);
  });
  it("si el reparto no suma 100, se ajusta en proporción", () => {
    const r = repartoEfectivo({ principal: 50, oficial: 50, colaborador: 50 }, CUANTOS_INICIAL);
    expect(r.principal).toBeCloseTo(100 / 3);
  });
});

describe("calcular", () => {
  it("reparte lo que falta entre los niveles", () => {
    const r = calcular({
      gastos: [6000, 4000],
      ingresos: [3000, 1000],
      porcentajeACubrir: 100,
      cuantos: CUANTOS_INICIAL,
      reparto: REPARTO_INICIAL,
    });
    expect(r.falta).toBe(6000);
    expect(r.objetivo).toBe(6000);
    const [principal, oficial, colaborador] = r.niveles;
    expect(principal.porPatrocinador).toBe(2400);
    expect(oficial.porPatrocinador).toBe(700);
    expect(colaborador.porPatrocinador).toBe(250);
    // Con el redondeo hacia arriba, nunca se queda corto.
    expect(r.totalConRedondeo).toBeGreaterThanOrEqual(r.objetivo);
  });

  it("si los ingresos ya cubren los gastos, no hace falta pedir nada", () => {
    const r = calcular({ gastos: [1000], ingresos: [1500], porcentajeACubrir: 100, cuantos: CUANTOS_INICIAL, reparto: REPARTO_INICIAL });
    expect(r.falta).toBe(0);
    expect(r.niveles.every((n) => n.porPatrocinador === 0)).toBe(true);
  });

  it("cubre solo la parte que el club quiere", () => {
    const r = calcular({ gastos: [10000], ingresos: [], porcentajeACubrir: 50, cuantos: CUANTOS_INICIAL, reparto: REPARTO_INICIAL });
    expect(r.objetivo).toBe(5000);
  });
});
