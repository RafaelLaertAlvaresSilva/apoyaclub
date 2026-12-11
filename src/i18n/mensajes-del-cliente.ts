import type { AbstractIntlMessages } from "next-intl";

/**
 * Qué textos viajan al navegador (Rafael, 11/12/2026: «al abrir la
 * página principal hay cosas que tardan»).
 *
 * Sin decir nada, `NextIntlClientProvider` manda al navegador TODOS los
 * textos de la web en cada página: unos 320 KB en español, la mitad del
 * HTML de la portada, incluidos los del panel (120 KB), el catálogo de
 * ideas (60 KB), los correos y el administrador, que una visita de la
 * portada no usa nunca. Ahora cada zona manda solo lo suyo:
 *
 * - En toda la web, lo que usan los componentes de cliente públicos.
 * - En el panel, además, `panel` e `ideas` (`panel/layout.tsx`).
 *
 * Los componentes de servidor no dependen de esto: leen los textos en
 * el servidor con `getTranslations`, sin mandarlos al navegador. Una
 * prueba (`mensajes-del-cliente.test.ts`) comprueba que cada componente
 * de cliente usa solo grupos que le llegan.
 */
export const GRUPOS_PUBLICOS = ["common", "auth", "buscar", "club", "empresa", "home"] as const;
export const GRUPOS_DEL_PANEL = [...GRUPOS_PUBLICOS, "panel", "ideas"] as const;

export function elegirMensajes(mensajes: AbstractIntlMessages, grupos: readonly string[]): AbstractIntlMessages {
  const elegidos: AbstractIntlMessages = {};
  for (const grupo of grupos) {
    if (grupo in mensajes) elegidos[grupo] = mensajes[grupo];
  }
  return elegidos;
}
