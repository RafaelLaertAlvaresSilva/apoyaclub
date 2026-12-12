import { contactosDesdeHtml, redesDesdeLaWeb, webSegura, type ContactosDeLaWeb } from "./captacion";

/**
 * Lee la web de un club (la portada y, si hace falta, su página de
 * contacto) y saca su correo y sus redes. Solo desde el servidor del
 * admin. Con prisa: 6 segundos por página y como mucho 1,5 MB.
 */
async function leerPagina(url: string): Promise<string | null> {
  const segura = webSegura(url);
  if (!segura) return null;
  try {
    const respuesta = await fetch(segura, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; ApoyaClub/1.0; +https://apoyaclub.com)", Accept: "text/html" },
      redirect: "follow",
      signal: AbortSignal.timeout(6000),
      cache: "no-store",
    });
    if (!respuesta.ok || !(respuesta.headers.get("content-type") ?? "").includes("html")) return null;
    const texto = await respuesta.text();
    return texto.slice(0, 1_500_000);
  } catch {
    return null;
  }
}

/** El enlace a «Contacto» de una portada, si lo hay. */
function paginaDeContacto(html: string, base: string): string | null {
  const enlace = [...html.matchAll(/href=["']([^"'#]+)["'][^>]*>([^<]{0,60})</gi)].find(
    (m) => /contact/i.test(m[1]) || /contact/i.test(m[2]),
  );
  if (!enlace) return null;
  try {
    const url = new URL(enlace[1], base);
    return url.hostname === new URL(base).hostname ? url.toString() : null;
  } catch {
    return null;
  }
}

export async function contactosDeLaWeb(web: string | null): Promise<ContactosDeLaWeb> {
  const vacio: ContactosDeLaWeb = { email: null, instagram: null, facebook: null };
  const desdeLaUrl = redesDesdeLaWeb(web);
  // Si su «web» es su Facebook o su Instagram, no hay nada más que leer.
  if (desdeLaUrl.instagram || desdeLaUrl.facebook) return { ...vacio, ...desdeLaUrl };
  if (!web) return vacio;

  const portada = await leerPagina(web);
  if (!portada) return vacio;
  const encontrados = contactosDesdeHtml(portada);
  if (encontrados.email) return encontrados;

  const contacto = paginaDeContacto(portada, web);
  const html = contacto ? await leerPagina(contacto) : null;
  if (!html) return encontrados;
  const deContacto = contactosDesdeHtml(html);
  return {
    email: deContacto.email,
    instagram: encontrados.instagram ?? deContacto.instagram,
    facebook: encontrados.facebook ?? deContacto.facebook,
  };
}
