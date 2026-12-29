import { describe, expect, it } from "vitest";
import { destinoEn } from "@/lib/destino-idioma";

// 29/12/2026: desde una guía, el selector llevaba a la misma dirección en
// otro idioma, que no existe (cada país tiene sus guías): 404.
describe("a dónde lleva el selector de idioma", () => {
  it("desde una guía, el otro idioma lleva a su lista de guías", () => {
    expect(destinoEn("br", "pt", "/guias/mecenato-desportivo-donativos-clubes", "/guias/mecenato-desportivo-donativos-clubes")).toBe("/guias");
    expect(destinoEn("pt", "es", "/guias/como-crear-un-club-deportivo", "/guias/como-crear-un-club-deportivo")).toBe("/guias");
  });
  it("el idioma actual se queda en la misma guía", () => {
    expect(destinoEn("pt", "pt", "/guias/mecenato-desportivo-donativos-clubes", "/guias/mecenato-desportivo-donativos-clubes")).toBe(
      "/guias/mecenato-desportivo-donativos-clubes",
    );
  });
  it("en el resto de páginas, la misma página con sus filtros", () => {
    expect(destinoEn("br", "es", "/buscar", "/buscar?provincia=madrid")).toBe("/buscar?provincia=madrid");
    expect(destinoEn("br", "es", "/guias", "/guias?tema=clubes")).toBe("/guias?tema=clubes");
  });
});
