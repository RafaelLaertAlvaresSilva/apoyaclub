import { describe, expect, it } from "vitest";
import { claveDeCache, paisesDeBusqueda } from "@/lib/geocoding";

// Antes Nominatim buscaba siempre solo en España: un club de Tarauacá
// (Brasil) se quedaba sin coordenadas, y una ciudad con el mismo nombre
// en España se habría tomado por buena (26/12/2026).
describe("geocodificación por país", () => {
  it("busca en el país del club", () => {
    expect(paisesDeBusqueda("ES")).toBe("es");
    expect(paisesDeBusqueda("PT")).toBe("pt");
    expect(paisesDeBusqueda("BR")).toBe("br");
  });

  it("sin país, España, como antes; «todos», en los tres", () => {
    expect(paisesDeBusqueda(undefined)).toBe("es");
    expect(paisesDeBusqueda(null)).toBe("es");
    expect(paisesDeBusqueda("todos")).toBe("es,pt,br");
  });

  it("España conserva la clave de caché de siempre", () => {
    expect(claveDeCache("  Benidorm,  Alicante ", "ES")).toBe("benidorm, alicante");
    expect(claveDeCache("Benidorm, Alicante", undefined)).toBe("benidorm, alicante");
  });

  it("la misma ciudad en otro país no comparte caché", () => {
    expect(claveDeCache("Valença", "PT")).toBe("pt|valença");
    expect(claveDeCache("Valença", "BR")).toBe("br|valença");
    expect(claveDeCache("Valença", "BR")).not.toBe(claveDeCache("Valença", "ES"));
  });
});
