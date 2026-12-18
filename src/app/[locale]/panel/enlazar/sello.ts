import type { AppLocale } from "@/i18n/routing";

/** Hay sello en español, portugués (vale para Portugal y Brasil) e inglés. */
export type IdiomaDelSello = "es" | "pt" | "en";

export function idiomaDelSello(locale: AppLocale): IdiomaDelSello {
  if (locale === "pt" || locale === "br") return "pt";
  if (locale === "en") return "en";
  return "es";
}

function escaparAtributo(texto: string): string {
  return texto.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/**
 * El código que el club pega en su web: un enlace a su página con la
 * imagen del sello. Es HTML sencillo, sin scripts, para que funcione en
 * cualquier web (WordPress, Wix, la del ayuntamiento…).
 */
export function codigoDelSello({
  url,
  sitio,
  idioma,
  texto,
}: {
  url: string;
  sitio: string;
  idioma: IdiomaDelSello;
  texto: string;
}): string {
  const alt = escaparAtributo(texto);
  return `<a href="${escaparAtributo(url)}" target="_blank" rel="noopener" title="${alt}"><img src="${sitio}/sello/apoyanos-${idioma}.png" alt="${alt}" width="220" height="75" style="border:0"></a>`;
}
