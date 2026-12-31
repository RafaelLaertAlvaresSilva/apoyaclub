import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { GRUPOS_DE_HERRAMIENTAS, HERRAMIENTAS_DEL_CLUB, TRAZOS_EXTRA } from "@/lib/herramientas-del-club";

const RAIZ = process.cwd();
const ICONOS_MENU = readFileSync(join(RAIZ, "src/app/[locale]/panel/components/iconos-del-panel.ts"), "utf8");

/**
 * «Tus herramientas»: si una herramienta apunta a una página que ya no
 * existe, o le falta el texto en un idioma, el club ve un enlace roto o
 * una clave en vez de una frase. Esto lo avisa.
 */
describe("«Tus herramientas» del panel", () => {
  it("son 18, sin repetir, y cada una en uno de los tres momentos", () => {
    expect(HERRAMIENTAS_DEL_CLUB).toHaveLength(18);
    expect(new Set(HERRAMIENTAS_DEL_CLUB.map((h) => h.id)).size).toBe(18);
    for (const h of HERRAMIENTAS_DEL_CLUB) expect(GRUPOS_DE_HERRAMIENTAS).toContain(h.grupo);
  });

  it("cada una lleva a una página que existe", () => {
    for (const h of HERRAMIENTAS_DEL_CLUB) {
      const ruta = h.href.split("#")[0];
      const archivo = join(RAIZ, "src/app/[locale]", ruta, "page.tsx");
      expect(existsSync(archivo), `${h.id}: no existe ${archivo}`).toBe(true);
    }
  });

  it("cada una tiene icono", () => {
    for (const h of HERRAMIENTAS_DEL_CLUB) {
      const enElMenu = ICONOS_MENU.includes(`  ${h.icono}:`) || ICONOS_MENU.includes(`  ${h.icono}: `);
      expect(enElMenu || h.icono in TRAZOS_EXTRA, `${h.id}: falta el icono ${h.icono}`).toBe(true);
    }
  });

  it("tiene sus textos en los cuatro idiomas", () => {
    for (const idioma of ["es", "pt", "br", "en"]) {
      const panel = JSON.parse(readFileSync(join(RAIZ, `messages/${idioma}/panel.json`), "utf8"));
      const tx = panel.herramientas;
      expect(panel.menu.enlaces.herramientas, idioma).toBeTruthy();
      for (const g of GRUPOS_DE_HERRAMIENTAS) {
        expect(tx.grupos[g], `${idioma} grupo ${g}`).toBeTruthy();
        expect(tx.gruposTexto[g], `${idioma} texto ${g}`).toBeTruthy();
      }
      for (const h of HERRAMIENTAS_DEL_CLUB) {
        expect(tx.lista[h.id]?.nombre, `${idioma} ${h.id}`).toBeTruthy();
        expect(tx.lista[h.id]?.texto, `${idioma} ${h.id}`).toBeTruthy();
      }
    }
  });
});
