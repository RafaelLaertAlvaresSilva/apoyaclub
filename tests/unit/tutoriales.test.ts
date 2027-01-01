import { describe, expect, it } from "vitest";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { HERRAMIENTAS_DEL_CLUB } from "@/lib/herramientas-del-club";
import { TUTORIALES, tutorialDe, tutorialesEn } from "@/lib/tutoriales";

const RAIZ = process.cwd();

/** Lee el ancho y el alto de un .webp (VP8, VP8L o VP8X). */
function medidasWebp(ruta: string): [number, number] {
  const b = readFileSync(ruta);
  const tipo = b.toString("ascii", 12, 16);
  if (tipo === "VP8X") return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (tipo === "VP8L") {
    const bits = b.readUInt32LE(21);
    return [1 + (bits & 0x3fff), 1 + ((bits >> 14) & 0x3fff)];
  }
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
}

/**
 * «Cómo se usa»: si un tutorial apunta a una herramienta que no existe,
 * a una captura que falta o con otras medidas, el club ve un hueco o una
 * imagen deformada.
 */
describe("tutoriales de las herramientas", () => {
  const todos = Object.entries(TUTORIALES).flatMap(([idioma, lista]) =>
    Object.entries(lista ?? {}).map(([id, tutorial]) => ({ idioma, id, tutorial })),
  );

  it("hay al menos uno, el de la página del club en español", () => {
    expect(tutorialDe("es", "pagina")).not.toBeNull();
    expect(tutorialesEn("es")).toContain("pagina");
  });

  it("en portugués (PT y BR) están los mismos tutoriales que en español, con los mismos pasos", () => {
    for (const idioma of ["pt", "br"]) {
      expect(tutorialesEn(idioma).sort(), idioma).toEqual(tutorialesEn("es").sort());
      for (const id of tutorialesEn("es")) {
        expect(tutorialDe(idioma, id)?.pasos.length, `${idioma}/${id}`).toBe(tutorialDe("es", id)?.pasos.length);
        for (const paso of tutorialDe(idioma, id)?.pasos ?? []) expect(paso.imagen.startsWith(`${idioma}/`), paso.imagen).toBe(true);
      }
    }
  });

  it("cada uno es de una herramienta que existe", () => {
    const ids = HERRAMIENTAS_DEL_CLUB.map((h) => h.id);
    for (const { id } of todos) expect(ids).toContain(id);
  });

  it("tiene entre 3 y 8 pasos, cada uno con su texto", () => {
    for (const { idioma, id, tutorial } of todos) {
      expect(tutorial.intro.length, `${idioma}/${id}`).toBeGreaterThan(40);
      expect(tutorial.pasos.length).toBeGreaterThanOrEqual(3);
      expect(tutorial.pasos.length).toBeLessThanOrEqual(8);
      for (const paso of tutorial.pasos) {
        expect(paso.titulo.length, paso.imagen).toBeGreaterThan(5);
        expect(paso.texto.length, paso.imagen).toBeGreaterThan(40);
        expect(paso.alt.length, paso.imagen).toBeGreaterThan(10);
      }
    }
  });

  it("cada captura existe y tiene las medidas que dice", () => {
    for (const { tutorial } of todos) {
      for (const paso of tutorial.pasos) {
        const ruta = join(RAIZ, "public/tutoriales", paso.imagen);
        expect(existsSync(ruta), ruta).toBe(true);
        expect(medidasWebp(ruta), paso.imagen).toEqual([paso.ancho, paso.alto]);
      }
    }
  });

  it("los botones del tutorial están en los cuatro idiomas", () => {
    for (const idioma of ["es", "pt", "br", "en"]) {
      const h = JSON.parse(readFileSync(join(RAIZ, `messages/${idioma}/panel.json`), "utf8")).herramientas;
      for (const clave of ["comoSeUsa", "volver", "verGrande", "listo", "probarAhora"]) {
        expect(h[clave], `${idioma}: ${clave}`).toBeTruthy();
      }
    }
  });

  it("cada tutorial tiene su botón arriba en la página de la herramienta", () => {
    const panel = join(RAIZ, "src/app/[locale]/panel");
    const paginas = (readdirSync(panel, { recursive: true }) as string[])
      .filter((f) => f.endsWith("page.tsx"))
      .map((f) => readFileSync(join(panel, f), "utf8"))
      .join("\n");
    // Algunas herramientas viven en la página de otra (las ideas, dentro de
    // Oportunidades): ahí basta con que esa página tenga su botón.
    for (const { id } of todos) {
      // La calculadora es una página pública, fuera del panel: su tutorial
      // se abre desde «Tus herramientas».
      if (!HERRAMIENTAS_DEL_CLUB.find((h) => h.id === id)?.href.startsWith("/panel")) continue;
      const pagina = (href?: string) => href?.split("#")[0];
      const href = pagina(HERRAMIENTAS_DEL_CLUB.find((h) => h.id === id)?.href);
      const companeras = HERRAMIENTAS_DEL_CLUB.filter((h) => pagina(h.href) === href).map((h) => h.id);
      expect(companeras.some((c) => paginas.includes(`tutorial="${c}"`)), id).toBe(true);
    }
  });
});
