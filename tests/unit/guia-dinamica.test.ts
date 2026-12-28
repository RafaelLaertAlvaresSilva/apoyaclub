import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// 28/12/2026: con la página de una guía estática (revalidate +
// generateStaticParams), la cabecera, que mira las cookies de sesión,
// hacía que todas las guías dieran error 500 en producción. En
// desarrollo no se veía.
const pagina = readFileSync("src/app/[locale]/guias/[slug]/page.tsx", "utf8");

describe("página de una guía", () => {
  it("se genera en cada visita", () => {
    expect(pagina).toContain('export const dynamic = "force-dynamic"');
    expect(pagina).not.toMatch(/export const revalidate|export (async )?function generateStaticParams/);
  });
});
