import { describe, expect, it } from "vitest";
import { IDEAS } from "@/lib/catalogo-ideas";
import { IDEAS_POR_VEZ, IDEAS_PUBLICAS_POR_CATEGORIA, categoriasParaDeporte, cincoIdeas, esDeporteDelGenerador, ideasDelGenerador } from "@/lib/generador-ideas";

describe("generador de ideas público", () => {
  it("a un deporte sin partidos no le propone el descanso ni la camiseta de juego", () => {
    const natacion = categoriasParaDeporte("natacion");
    expect(natacion[0]).toBe("individual");
    expect(natacion).not.toContain("intervalo");
    expect(natacion).not.toContain("equipaciones");
    expect(categoriasParaDeporte("futbol")).toContain("intervalo");
    const ids = ideasDelGenerador("natacion", "todas").map((idea) => idea.id);
    expect(ids).not.toContain("equipo-patrocinador-de-partido");
    expect(ideasDelGenerador("futbol", "todas").map((idea) => idea.id)).toContain("equipo-patrocinador-de-partido");
  });

  it("no incluye lo que el club necesita (va al revés)", () => {
    const ids = ideasDelGenerador("futbol", "todas").map((idea) => idea.id);
    const necesidades = IDEAS.filter((idea) => idea.esNecesidad).map((idea) => idea.id);
    expect(ids.some((id) => necesidades.includes(id))).toBe(false);
    expect(categoriasParaDeporte("futbol")).not.toContain("servicios");
  });

  it("con «todas», las primeras ideas son de tipos distintos", () => {
    const primeras = ideasDelGenerador("baloncesto", "todas").slice(0, 8);
    expect(new Set(primeras.map((idea) => idea.categoria)).size).toBe(8);
  });

  it("las del propio deporte van delante también al mezclar", () => {
    for (const mezcla of [0, 1, 2, 3]) {
      expect(ideasDelGenerador("running", "todas", mezcla)[0].categoria).toBe("running");
    }
  });

  it("cada mezcla es siempre la misma y distinta de la anterior", () => {
    const a = ideasDelGenerador("futbol", "todas", 1).map((idea) => idea.id);
    const b = ideasDelGenerador("futbol", "todas", 1).map((idea) => idea.id);
    const c = ideasDelGenerador("futbol", "todas", 2).map((idea) => idea.id);
    expect(a).toEqual(b);
    expect(c).not.toEqual(a);
    expect([...c].sort()).toEqual([...a].sort());
  });

  it("un tipo que no vale para el deporte cae en «todas»", () => {
    expect(ideasDelGenerador("natacion", "intervalo").some((idea) => idea.categoria === "intervalo")).toBe(false);
  });

  it("enseña cinco ideas cada vez, de una parte del catálogo", () => {
    expect(cincoIdeas("futbol", "todas", 7)).toHaveLength(IDEAS_POR_VEZ);
    const porTipo = new Map<string, number>();
    for (const idea of ideasDelGenerador("futbol", "todas", 3)) porTipo.set(idea.categoria, (porTipo.get(idea.categoria) ?? 0) + 1);
    expect(Math.max(...porTipo.values())).toBeLessThanOrEqual(IDEAS_PUBLICAS_POR_CATEGORIA);
    expect(ideasDelGenerador("futbol", "todas").length).toBeLessThan(IDEAS.length / 2);
  });

  it("siempre mezcladas: sin mezcla usa la primera", () => {
    expect(cincoIdeas("futbol", "todas", 0)).toEqual(cincoIdeas("futbol", "todas", 1));
  });

  it("solo acepta deportes de la lista", () => {
    expect(esDeporteDelGenerador("futbol")).toBe(true);
    expect(esDeporteDelGenerador("quidditch")).toBe(false);
    expect(esDeporteDelGenerador(undefined)).toBe(false);
  });
});
