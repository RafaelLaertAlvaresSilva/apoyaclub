import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { preguntasConLaCampana } from "@/lib/faq-clubes";

const preguntas = [
  { pregunta: "¿Qué es?", respuesta: "Una plataforma." },
  { pregunta: "¿Cuánto cuesta?", clave: "precio", respuesta: "El primer mes es gratis." },
];

describe("preguntas frecuentes de los clubes", () => {
  it("durante la campaña, la del precio dice lo de la campaña", () => {
    const con = preguntasConLaCampana(preguntas, "6 meses gratis.");
    expect(con[1].respuesta).toBe("6 meses gratis.");
    expect(con[0].respuesta).toBe("Una plataforma.");
  });

  it("sin campaña, salen tal cual", () => {
    expect(preguntasConLaCampana(preguntas, null)).toEqual(preguntas);
  });

  it("en los cuatro idiomas hay una pregunta del precio y su respuesta de campaña", () => {
    for (const idioma of ["es", "pt", "br", "en"]) {
      const faq = JSON.parse(readFileSync(join(process.cwd(), "messages", idioma, "home.json"), "utf8")).faq;
      expect(faq.preguntas.filter((p: { clave?: string }) => p.clave === "precio"), idioma).toHaveLength(1);
      expect(faq.respuestaPrecioCampana, idioma).toContain("6");
    }
  });
});
