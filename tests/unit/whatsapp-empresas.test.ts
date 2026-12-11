import { describe, expect, it } from "vitest";
import mensajes from "../../messages/es/panel.json";
import { enlaceDeWhatsApp, mensajeDeWhatsApp, numeroParaWhatsApp, sumarDias } from "@/lib/whatsapp";
import type { DatosDelClub } from "@/lib/plantillas-correo-club";

type Arbol = { [clave: string]: string | Arbol };
const textos = (mensajes as unknown as { objetivos: { whatsapp: Arbol } }).objetivos.whatsapp;
const t = (clave: string, valores: Record<string, string | number> = {}) => {
  let nodo: string | Arbol = textos;
  for (const parte of clave.split(".")) nodo = (nodo as Arbol)[parte];
  return String(nodo).replace(/\{(\w+)\}/g, (_, k: string) => String(valores[k] ?? ""));
};

const club: DatosDelClub = {
  nombre: "Club Voleibol Sant Joan", localidad: "Sant Joan d'Alacant", deporte: "voleibol",
  jugadores: 110, familias: 90, socios: null, publicoMedio: null,
  urlFicha: "https://apoyaclub.com/es/club/cv-sant-joan", urlDossier: "https://apoyaclub.com/es/dossier/abc",
  firmante: "Laura", pais: "ES",
};

describe("número para WhatsApp", () => {
  it("pone el prefijo del país a un número nacional", () => {
    expect(numeroParaWhatsApp("612 34 56 78")).toBe("34612345678");
    expect(numeroParaWhatsApp("965 12 34 56 (Marta)")).toBe("34965123456");
    expect(numeroParaWhatsApp("912345678", "PT")).toBe("351912345678");
    expect(numeroParaWhatsApp("(11) 91234-5678", "BR")).toBe("5511912345678");
  });

  it("respeta el prefijo que ya trae", () => {
    expect(numeroParaWhatsApp("+34 612 345 678")).toBe("34612345678");
    expect(numeroParaWhatsApp("0034 612345678")).toBe("34612345678");
  });

  it("sin un número con sentido no hay botón", () => {
    expect(numeroParaWhatsApp(null)).toBeNull();
    expect(numeroParaWhatsApp("marta@panaderia.es")).toBeNull();
    expect(numeroParaWhatsApp("1234")).toBeNull();
  });
});

describe("mensaje de WhatsApp", () => {
  it("la primera vez: quién escribe, qué club, la empresa y el dossier", () => {
    const texto = mensajeDeWhatsApp(club, { nombre: "Panadería La Espiga", contactoNombre: null }, false, t);
    expect(texto).toContain("Soy Laura, del Club Voleibol Sant Joan, el club de voleibol de Sant Joan d'Alacant.");
    expect(texto).toContain("Panadería La Espiga");
    expect(texto).toContain("https://apoyaclub.com/es/dossier/abc");
    expect(texto).not.toMatch(/\{\w+\}/);
  });

  it("sin dossier compartido usa la página del club", () => {
    const texto = mensajeDeWhatsApp({ ...club, urlDossier: null, firmante: null }, { nombre: "Óptica Centro", contactoNombre: "Marta" }, false, t);
    expect(texto.startsWith("¡Hola, Marta! Os escribo desde el Club Voleibol Sant Joan")).toBe(true);
    expect(texto).toContain("https://apoyaclub.com/es/club/cv-sant-joan");
  });

  it("al volver a escribir, recuerda el primer mensaje", () => {
    const texto = mensajeDeWhatsApp(club, { nombre: "Panadería La Espiga", contactoNombre: null }, true, t);
    expect(texto).toContain("Os escribí hace unos días");
  });

  it("el enlace lleva el número y el texto codificado", () => {
    expect(enlaceDeWhatsApp("34612345678", "Hola, ¿qué tal?")).toBe("https://wa.me/34612345678?text=Hola%2C%20%C2%BFqu%C3%A9%20tal%3F");
  });
});

describe("volver a escribir en 5 días", () => {
  it("suma días sin saltarse el cambio de hora ni el fin de mes", () => {
    expect(sumarDias("2026-12-11", 5)).toBe("2026-12-16");
    expect(sumarDias("2026-03-27", 5)).toBe("2026-04-01");
    expect(sumarDias("2026-12-30", 5)).toBe("2027-01-04");
  });
});
