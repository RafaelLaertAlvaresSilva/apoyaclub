import { afterEach, describe, expect, it, vi } from "vitest";
import { parteDelCobro } from "@/lib/comisiones";
import {
  DESCUENTO_FEDERADO,
  PRECIO_FEDERADO,
  PRECIO_FEDERADO_CENTIMOS,
  comisionAnualDeLaFederacion,
  esPriceFederado,
  federacionDeLaCuenta,
  normalizarCodigoFederacion,
  porcentajeDeLaFederacion,
  precioFederadoFormateado,
  priceIdFederado,
  sinIva,
} from "@/lib/federaciones";
import { PLANES, PRECIOS_BRL, planDelPriceId } from "@/lib/planes";

const ACUERDO = { porcentajeBase: 10, porcentajeAlto: 15, clubesParaElAlto: 20 };

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("precio federado", () => {
  it("es 199 €: el 20 % menos que el de temporada, redondeado", () => {
    expect(PRECIO_FEDERADO_CENTIMOS).toBe(19900);
    expect(Math.abs(PRECIO_FEDERADO_CENTIMOS - PLANES.temporada.precioCentimos * 0.8)).toBeLessThan(100);
    expect(precioFederadoFormateado()).toMatch(/^199,00\s€$/);
  });

  it("en Brasil es R$ 590: el 25 % menos que R$ 790, redondeado", () => {
    expect(PRECIO_FEDERADO.BRL).toBe(59000);
    expect(DESCUENTO_FEDERADO.BRL).toBe(25);
    expect(Math.abs(PRECIO_FEDERADO.BRL - PRECIOS_BRL.temporada * 0.75)).toBeLessThan(1000);
    expect(precioFederadoFormateado("pt-BR", "BRL")).toMatch(/^R\$\s590$/);
  });
});

describe("normalizarCodigoFederacion", () => {
  it("limpia espacios, guiones y minúsculas", () => {
    expect(normalizarCodigoFederacion(" fbm-cv ")).toBe("FBMCV");
    expect(normalizarCodigoFederacion("fvb.cv")).toBe("FVBCV");
  });
  it("rechaza lo que no parece un código", () => {
    expect(normalizarCodigoFederacion("ab")).toBeNull();
    expect(normalizarCodigoFederacion("A".repeat(13))).toBeNull();
    expect(normalizarCodigoFederacion("FBM'CV")).toBeNull();
    expect(normalizarCodigoFederacion(null)).toBeNull();
    expect(normalizarCodigoFederacion(42)).toBeNull();
  });
});

describe("federacionDeLaCuenta", () => {
  it("lee el código de app_metadata y nada más", () => {
    expect(federacionDeLaCuenta({ federacion: "FBMCV" })).toBe("FBMCV");
    expect(federacionDeLaCuenta({ federacion: "" })).toBeNull();
    expect(federacionDeLaCuenta({ federacion: true })).toBeNull();
    expect(federacionDeLaCuenta({})).toBeNull();
    expect(federacionDeLaCuenta(null)).toBeNull();
  });
});

describe("parte de la federación", () => {
  it("10 % hasta 19 clubes de pago, 15 % desde 20", () => {
    expect(porcentajeDeLaFederacion(0, ACUERDO)).toBe(10);
    expect(porcentajeDeLaFederacion(19, ACUERDO)).toBe(10);
    expect(porcentajeDeLaFederacion(20, ACUERDO)).toBe(15);
  });

  it("se calcula sin IVA", () => {
    expect(sinIva(12100)).toBe(10000);
    const { porcentaje, baseSinIva, comision } = comisionAnualDeLaFederacion([12100, 12100], ACUERDO);
    expect(porcentaje).toBe(10);
    expect(baseSinIva).toBe(20000);
    expect(comision).toBe(2000);
  });

  it("con 20 clubes de pago pasa al 15 % sobre todos", () => {
    const { porcentaje, comision } = comisionAnualDeLaFederacion(Array(20).fill(12100), ACUERDO);
    expect(porcentaje).toBe(15);
    expect(comision).toBe(30000);
  });

  it("en reales no hay IVA que quitar", () => {
    const { baseSinIva, comision } = comisionAnualDeLaFederacion([59000, 59000], ACUERDO, "BRL");
    expect(baseSinIva).toBe(118000);
    expect(comision).toBe(11800);
  });

  it("sin clubes de pago, nada", () => {
    expect(comisionAnualDeLaFederacion([], ACUERDO).comision).toBe(0);
  });
});

describe("Price de Stripe de los federados", () => {
  it("falla con un mensaje claro si no está configurado", () => {
    vi.stubEnv("STRIPE_PRICE_FEDERADO", "");
    expect(() => priceIdFederado()).toThrow(/STRIPE_PRICE_FEDERADO/);
    expect(esPriceFederado("price_x")).toBe(false);
  });

  it("cuenta como plan de temporada para el resto de la web", () => {
    vi.stubEnv("STRIPE_PRICE_FEDERADO", "price_federado");
    expect(priceIdFederado()).toBe("price_federado");
    expect(esPriceFederado("price_federado")).toBe(true);
    expect(planDelPriceId("price_federado")).toBe("temporada");
  });

  it("en reales, con su propia variable", () => {
    vi.stubEnv("STRIPE_PRICE_FEDERADO_BRL", "");
    expect(() => priceIdFederado("BRL")).toThrow(/STRIPE_PRICE_FEDERADO_BRL/);
    vi.stubEnv("STRIPE_PRICE_FEDERADO_BRL", "price_federado_brl");
    expect(priceIdFederado("BRL")).toBe("price_federado_brl");
    expect(esPriceFederado("price_federado_brl")).toBe(true);
    expect(planDelPriceId("price_federado_brl")).toBe("temporada");
  });
});

describe("comisión del representante con federación", () => {
  const base = { id: "ch_1", clubId: "c1", clubNombre: "Club", fecha: "2027-03-01T10:00:00Z" };

  it("se resta la parte de la federación antes que la de Stripe (ejemplo de Brasil)", () => {
    // R$ 590 sin IVA − 10 % federación (59) − Stripe (24) = 507 → 30 % = 152,10
    const parte = parteDelCobro({ ...base, cobradoCentimos: 59000, stripeCentimos: 2400, conIva: false, porcentajeFederacion: 10 }, 30);
    expect(parte.federacionCentimos).toBe(5900);
    expect(parte.netoCentimos).toBe(50700);
    expect(parte.parteCentimos).toBe(15210);
  });

  it("en euros, la federación cobra sobre el precio sin IVA", () => {
    const parte = parteDelCobro({ ...base, cobradoCentimos: 19900, stripeCentimos: 324, porcentajeFederacion: 10 }, 30);
    expect(parte.ivaCentimos).toBe(3454);
    expect(parte.federacionCentimos).toBe(1645);
  });

  it("sin código de federación no cambia nada", () => {
    const parte = parteDelCobro({ ...base, cobradoCentimos: 59000, stripeCentimos: 2400, conIva: false }, 30);
    expect(parte.federacionCentimos).toBe(0);
    expect(parte.netoCentimos).toBe(56600);
  });
});
