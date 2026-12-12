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
  const todos = new Map(archivos("src").map((ruta) => [ruta, readFileSync(ruta, "utf8")]));
  // Un componente sin "use client" también va al navegador si lo importa
  // uno que lo tiene: se siguen los imports.
  const resolver = (desde: string, ruta: string): string | null => {
    const base = ruta.startsWith("@/") ? join("src", ruta.slice(2)) : ruta.startsWith(".") ? join(desde, "..", ruta) : null;
    if (!base) return null;
    for (const fin of [".tsx", ".ts", `${sep}index.tsx`, `${sep}index.ts`]) if (todos.has(base + fin)) return base + fin;
    return null;
  };
  const enCliente = new Set([...todos].filter(([, texto]) => /^\s*["']use client["']/.test(texto)).map(([ruta]) => ruta));
  const pendientes = [...enCliente];
  while (pendientes.length > 0) {
    const ruta = pendientes.pop() as string;
    for (const [, importado] of (todos.get(ruta) ?? "").matchAll(/from\s+["']([^"']+)["']/g)) {
      const destino = resolver(ruta, importado);
      if (destino && !enCliente.has(destino) && !/^\s*["']use server["']/.test(todos.get(destino) ?? "")) {
        enCliente.add(destino);
        pendientes.push(destino);
      }
    }
  }
  const deCliente = [...enCliente].map((ruta) => ({
    ruta,
    // Sin comentarios: un useTranslations("...") citado en un comentario no cuenta.
    texto: (todos.get(ruta) ?? "").replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, ""),
  }));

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
