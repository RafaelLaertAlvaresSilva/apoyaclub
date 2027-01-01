import { describe, expect, it } from "vitest";
import { PROPUESTAS, deLugar, escribirCarta } from "@/lib/generador-carta";

const base = { club: "CD Ejemplo", deporte: "Balonmano", ciudad: "Benidorm", empresa: "Panadería La Espiga", propuesta: "lona" as const, personas: "150", nombre: "Laura Pérez" };

describe("generador de cartas para pedir patrocinio", () => {
  it("escribe el correo con los datos del club", () => {
    const { asunto, cuerpo } = escribirCarta("es", base);
    expect(asunto).toBe("CD Ejemplo: una propuesta de patrocinio para Panadería La Espiga");
    expect(cuerpo).toContain("Hola, equipo de Panadería La Espiga:");
    expect(cuerpo).toContain("Soy Laura Pérez, del CD Ejemplo, un club de balonmano de Benidorm.");
    expect(cuerpo).toContain("unas 150 personas");
    expect(cuerpo).toContain("lona");
    expect(cuerpo.endsWith("Laura Pérez\nCD Ejemplo")).toBe(true);
  });

  it("lo que no se rellena desaparece, sin huecos", () => {
    const { asunto, cuerpo } = escribirCarta("es", { ...base, empresa: "", ciudad: "", personas: "", nombre: "", deporte: "" });
    expect(asunto).toBe("CD Ejemplo: una propuesta de patrocinio");
    expect(cuerpo).toContain("Hola:");
    expect(cuerpo).toContain("Os escribimos desde el CD Ejemplo.");
    expect(cuerpo).not.toMatch(/\[|\]|undefined|personas\./);
    expect(cuerpo).not.toContain("  ");
  });

  it("existe en los tres idiomas y con todas las propuestas", () => {
    for (const idioma of ["es", "pt", "br"] as const) {
      for (const propuesta of PROPUESTAS) {
        const { cuerpo } = escribirCarta(idioma, { ...base, propuesta });
        expect(cuerpo.length).toBeGreaterThan(200);
        expect(cuerpo).not.toContain("undefined");
      }
    }
    expect(escribirCarta("br", base).cuerpo).toContain("Olá, equipe de Panadería La Espiga!");
    expect(escribirCarta("pt", base).cuerpo).toContain("Olá, equipa de Panadería La Espiga:");
  });

  it("en el número de personas solo deja cifras", () => {
    expect(escribirCarta("es", { ...base, personas: "unas 200" }).cuerpo).toContain("unas 200 personas");
  });
});

describe("deLugar", () => {
  it("contrae «de el» en «del»", () => {
    expect(deLugar("el barrio del Carmen")).toBe("del barrio del Carmen");
    expect(deLugar("El Campello")).toBe("del Campello");
  });
  it("deja igual el resto", () => {
    expect(deLugar("Alicante")).toBe("de Alicante");
    expect(deLugar("Elche")).toBe("de Elche");
  });
});
