import { describe, expect, it } from "vitest";
import {
  GUIAS,
  GUIAS_BR,
  GUIAS_PT,
  guiaPorSlug,
  guiasDe,
  guiasRelacionadas,
  hayGuiasEn,
  indiceDe,
  minutosDeLectura,
  textoPlano,
  trozosDe,
} from "@/lib/guias";
import { cabeceraLinkSeo } from "@/lib/enlaces-seo";
import { existsSync } from "node:fs";
import { join } from "node:path";

describe.each([
  ["España", GUIAS],
  ["Brasil", GUIAS_BR],
  ["Portugal", GUIAS_PT],
] as const)("las guías publicadas (%s)", (_pais, lista) => {
  it("tienen slugs únicos y en minúsculas con guiones", () => {
    const slugs = lista.map((g) => g.slug);
    expect(slugs.length).toBeGreaterThan(0);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("solo enlazan a guías de su propio idioma", () => {
    const propias = new Set(lista.map((g) => g.slug));
    for (const guia of lista) {
      const aGuias = [...JSON.stringify(guia).matchAll(/\]\(\/guias\/([^)#?]+)\)/g)].map((m) => m[1]);
      for (const slug of aGuias) expect(propias.has(slug), `${guia.slug} enlaza a ${slug}`).toBe(true);
    }
  });

  for (const guia of lista) {
    describe(guia.slug, () => {
      it("tiene resumen, preguntas frecuentes y portada que existe", () => {
        expect(guia.resumen.length).toBeGreaterThanOrEqual(3);
        expect(guia.preguntas.length).toBeGreaterThanOrEqual(3);
        expect(existsSync(join(process.cwd(), "public", guia.portada))).toBe(true);
      });

      it("tiene título y descripción del tamaño que muestra Google", () => {
        expect(guia.tituloSeo.length).toBeLessThanOrEqual(75);
        expect(guia.descripcion.length).toBeGreaterThanOrEqual(110);
        expect(guia.descripcion.length).toBeLessThanOrEqual(165);
      });

      it("tiene apartados con anclas únicas para el índice", () => {
        const ids = indiceDe(guia).map((a) => a.id);
        expect(ids.length).toBeGreaterThanOrEqual(3);
        expect(new Set(ids).size).toBe(ids.length);
      });

      it("da un tiempo de lectura razonable", () => {
        expect(minutosDeLectura(guia)).toBeGreaterThanOrEqual(3);
      });

      it("no promete precios de patrocinio en euros", () => {
        // Las oportunidades salen "a convenir" y cada club decide; las
        // guías no dan cifras que el club no ha puesto.
        expect(JSON.stringify(guia)).not.toMatch(/\d\s?€|€\s?\d/);
      });

      it("solo enlaza a rutas internas sin idioma delante", () => {
        const enlaces = [...JSON.stringify(guia).matchAll(/\]\((\/[^)]*)\)/g)].map((m) => m[1]);
        for (const href of enlaces) expect(href).not.toMatch(/^\/(es|pt|en|br)\//);
      });

      it("los archivos para descargar que enlaza existen en public/", () => {
        const archivos = [...JSON.stringify(guia).matchAll(/\]\((\/[^)]*\.(?:docx|pdf))\)/g)].map((m) => m[1]);
        for (const archivo of archivos) {
          expect(existsSync(join(process.cwd(), "public", archivo)), `falta ${archivo}`).toBe(true);
        }
      });
    });
  }

});

describe("las guías por idioma", () => {
  it("busca por slug y sugiere relacionadas sin repetir la propia", () => {
    const guia = GUIAS[0];
    expect(guiaPorSlug(guia.slug)).toBe(guia);
    expect(guiaPorSlug("no-existe")).toBeUndefined();
    expect(guiasRelacionadas(guia).map((g) => g.slug)).not.toContain(guia.slug);
  });

  it("las de Brasil solo se encuentran en /br, y las de España solo en /es", () => {
    const br = GUIAS_BR[0];
    expect(guiaPorSlug(br.slug, "br")).toBe(br);
    expect(guiaPorSlug(br.slug, "es")).toBeUndefined();
    expect(guiaPorSlug(GUIAS[0].slug, "br")).toBeUndefined();
    expect(guiasDe("br")).toBe(GUIAS_BR);
    for (const g of guiasRelacionadas(br, "br")) expect(GUIAS_BR).toContain(g);
  });

  it("hay guías en España, Brasil y Portugal, no en inglés", () => {
    expect(hayGuiasEn("es")).toBe(true);
    expect(hayGuiasEn("br")).toBe(true);
    expect(hayGuiasEn("pt")).toBe(true);
    expect(hayGuiasEn("en")).toBe(false);
  });

  it("las de Portugal solo se encuentran en /pt", () => {
    const pt = GUIAS_PT[0];
    expect(guiaPorSlug(pt.slug, "pt")).toBe(pt);
    expect(guiaPorSlug(pt.slug, "br")).toBeUndefined();
    expect(guiaPorSlug(pt.slug, "es")).toBeUndefined();
  });
});

describe("el texto de las guías", () => {
  it("separa negritas y enlaces", () => {
    expect(trozosDe("Hola **mundo** y [ver](/para-clubes) fin")).toEqual([
      { tipo: "texto", texto: "Hola " },
      { tipo: "negrita", texto: "mundo" },
      { tipo: "texto", texto: " y " },
      { tipo: "enlace", texto: "ver", href: "/para-clubes" },
      { tipo: "texto", texto: " fin" },
    ]);
  });

  it("quita las marcas para contar palabras", () => {
    expect(textoPlano("Un **club** y [ApoyaClub](/x)")).toBe("Un club y ApoyaClub");
  });
});

describe("enlaces para Google en las guías", () => {
  it("una guía solo anuncia su propia dirección", () => {
    const link = cabeceraLinkSeo("https://apoyaclub.com", "/es/guias/una-guia") ?? "";
    expect(link).toContain('<https://apoyaclub.com/es/guias/una-guia>; rel="canonical"');
    expect(link).not.toContain("/pt/guias");
    expect(link).not.toContain("/en/guias");
    expect(link).not.toContain("/br/guias");
    const br = cabeceraLinkSeo("https://apoyaclub.com", "/br/guias/um-guia") ?? "";
    expect(br).toContain('<https://apoyaclub.com/br/guias/um-guia>; rel="canonical"');
    expect(br).not.toContain("/es/guias");
  });

  it("el índice de guías anuncia España, Portugal y Brasil, no inglés", () => {
    const link = cabeceraLinkSeo("https://apoyaclub.com", "/es/guias") ?? "";
    expect(link).toContain('<https://apoyaclub.com/br/guias>; rel="alternate"; hreflang="pt-BR"');
    expect(link).toContain('<https://apoyaclub.com/pt/guias>; rel="alternate"; hreflang="pt-PT"');
    expect(link).not.toContain("/en/guias");
  });

  it("el resto de páginas siguen anunciando los cuatro idiomas", () => {
    const link = cabeceraLinkSeo("https://apoyaclub.com", "/es/para-clubes") ?? "";
    expect(link).toContain("/pt/para-clubes");
    expect(link).toContain("/br/para-clubes");
  });
});
