import { describe, expect, it } from "vitest";
import { sonLasUltimasPlazas, ULTIMAS_PLAZAS } from "@/lib/piloto";

describe("«Plazas limitadas» o «Últimas plazas»", () => {
  it("con muchas plazas libres no se dice el número", () => {
    expect(sonLasUltimasPlazas(15)).toBe(false);
    expect(sonLasUltimasPlazas(ULTIMAS_PLAZAS + 1)).toBe(false);
  });
  it("con 5 o menos son las últimas", () => {
    expect(sonLasUltimasPlazas(ULTIMAS_PLAZAS)).toBe(true);
    expect(sonLasUltimasPlazas(1)).toBe(true);
  });
  it("sin plazas no son «las últimas»", () => {
    expect(sonLasUltimasPlazas(0)).toBe(false);
  });
});
