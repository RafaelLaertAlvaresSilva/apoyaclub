import { describe, expect, it } from "vitest";
import { hayDatos, informePublico, leerDatos } from "@/lib/alcance-publico";
import { TEXTOS_ALCANCE, hayAlcancePublicoEn } from "@/lib/alcance-publico-textos";
import { traductorDePrueba } from "./traductor-de-prueba";

const t = traductorDePrueba("es", "panel", "alcance.informe");

describe("«¿A cuánta gente llega tu club?»", () => {
  it("lee los números de la dirección y descarta lo que no es un número", () => {
    const datos = leerDatos({ jugadores: "150", familias: "1.200", socios: "abc", publico: "-5", red: "fax", seguidores: "0" });
    expect(datos).toEqual({ jugadores: 150, familias: 1200, socios: null, publico: null, red: "instagram", seguidores: null });
    expect(hayDatos(datos)).toBe(true);
    expect(hayDatos(leerDatos({}))).toBe(false);
  });

  it("no suma los grupos: las personas distintas son el grupo mayor, sin seguidores", () => {
    const datos = leerDatos({ jugadores: "150", familias: "120", socios: "320", publico: "200", red: "instagram", seguidores: "5000" });
    const informe = informePublico(datos, t);
    expect(informe.personasDistintas?.valor).toBe(320);
  });

  it("da las frases del dossier, con la red elegida", () => {
    const datos = leerDatos({ publico: "200", jugadores: "150", red: "tiktok", seguidores: "2400" });
    const frases = informePublico(datos, t).frases.join(" ");
    expect(frases).toContain("200 personas");
    expect(frases).toContain("150 jugadores");
    expect(frases).toContain("TikTok");
  });

  it("avisa de las cifras que se quedan cortas para una empresa, con su mínimo", () => {
    const datos = leerDatos({ jugadores: "12", publico: "300", seguidores: "80" });
    const porId = Object.fromEntries(informePublico(datos, t).cifras.map((c) => [c.cifra.id, c]));
    expect(porId.jugadores).toMatchObject({ suma: false, minimo: 20 });
    expect(porId.publicoMedio).toMatchObject({ suma: true });
    expect(porId["seguidores-instagram"]).toMatchObject({ suma: false, minimo: 500 });
  });

  it("las frases no usan las cifras que se quedan cortas", () => {
    const frases = informePublico(leerDatos({ jugadores: "12", publico: "300", seguidores: "80" }), t).frases.join(" ");
    expect(frases).toContain("300 personas");
    expect(frases).not.toContain("12 jugadores");
    expect(frases).not.toContain("Instagram");
  });

  it("existe en España, Portugal y Brasil, no en inglés, con descripciones de largo razonable", () => {
    expect(hayAlcancePublicoEn("en")).toBe(false);
    for (const tx of Object.values(TEXTOS_ALCANCE)) {
      expect(tx.metaTitulo.length).toBeLessThanOrEqual(70);
      expect(tx.metaDescripcion.length).toBeGreaterThanOrEqual(110);
      expect(tx.metaDescripcion.length).toBeLessThanOrEqual(165);
    }
  });
});
