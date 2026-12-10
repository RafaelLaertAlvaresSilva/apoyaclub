import { describe, expect, it } from "vitest";
import { duracionDeLaVuelta, modoDeLaFranja } from "@/lib/franja-de-escudos";

describe("modoDeLaFranja", () => {
  it("no sale con menos de 4 clubes", () => {
    expect(modoDeLaFranja(0)).toBe("nada");
    expect(modoDeLaFranja(3)).toBe("nada");
  });

  it("con 4 clubes es una fila quieta", () => {
    expect(modoDeLaFranja(4)).toBe("fila");
  });

  it("a partir de 5 clubes gira como una vitrina", () => {
    expect(modoDeLaFranja(5)).toBe("vitrina");
    expect(modoDeLaFranja(40)).toBe("vitrina");
  });
});

describe("duracionDeLaVuelta", () => {
  it("da unos 3 segundos por escudo y nunca menos de 20", () => {
    expect(duracionDeLaVuelta(5)).toBe(20);
    expect(duracionDeLaVuelta(10)).toBe(30);
  });
});
