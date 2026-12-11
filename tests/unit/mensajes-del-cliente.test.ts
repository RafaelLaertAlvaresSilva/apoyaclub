import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, sep } from "node:path";
import { describe, expect, it } from "vitest";
import { GRUPOS_DEL_PANEL, GRUPOS_PUBLICOS, elegirMensajes } from "@/i18n/mensajes-del-cliente";

/** Todos los .ts/.tsx de una carpeta, recursivo. */
function archivos(carpeta: string): string[] {
  return readdirSync(carpeta).flatMap((nombre) => {
    const ruta = join(carpeta, nombre);
    if (statSync(ruta).isDirectory()) return archivos(ruta);
    return /\.(ts|tsx)$/.test(nombre) ? [ruta] : [];
  });
}

const PANEL = join("src", "app", "[locale]", "panel") + sep;

describe("textos que viajan al navegador", () => {
  const deCliente = archivos("src")
    .map((ruta) => ({ ruta, texto: readFileSync(ruta, "utf8") }))
    .filter(({ texto }) => /^\s*["']use client["']/.test(texto));

  it("cada componente de cliente usa solo grupos de textos que le llegan", () => {
    const fallos: string[] = [];
    for (const { ruta, texto } of deCliente) {
      const permitidos: readonly string[] = ruta.startsWith(PANEL) ? GRUPOS_DEL_PANEL : GRUPOS_PUBLICOS;
      for (const [, clave] of texto.matchAll(/useTranslations\(\s*["'`]([^"'`]+)["'`]/g)) {
        const grupo = clave.split(".")[0];
        if (!permitidos.includes(grupo)) fallos.push(`${ruta}: ${clave}`);
      }
      // useTranslations() sin grupo pediría todos los textos.
      if (/useTranslations\(\s*\)/.test(texto)) fallos.push(`${ruta}: useTranslations() sin grupo`);
    }
    expect(fallos).toEqual([]);
  });

  it("la portada no manda los textos del panel, las ideas, los correos ni el administrador", () => {
    const todos = { common: {}, home: {}, panel: {}, ideas: {}, emails: {}, admin: {} };
    expect(Object.keys(elegirMensajes(todos, GRUPOS_PUBLICOS)).sort()).toEqual(["common", "home"]);
    expect(Object.keys(elegirMensajes(todos, GRUPOS_DEL_PANEL)).sort()).toEqual(["common", "home", "ideas", "panel"]);
  });
});
