import type { SocialLinks } from "@/lib/types";

/**
 * Cómo se escribe la dirección de un perfil a partir de su nombre de
 * usuario, red por red.
 */
const PERFIL: Record<keyof SocialLinks, (usuario: string) => string> = {
  instagram: (u) => `https://www.instagram.com/${u}`,
  facebook: (u) => `https://www.facebook.com/${u}`,
  twitter: (u) => `https://x.com/${u}`,
  tiktok: (u) => `https://www.tiktok.com/@${u}`,
  youtube: (u) => `https://www.youtube.com/@${u}`,
};

/**
 * Convierte lo que el club escribió en una dirección que funcione.
 *
 * Muchos clubes ponen solo el usuario («@alfindencb») y la página lo
 * enlazaba tal cual: el navegador lo tomaba como una página de
 * apoyaclub.com y salía «no encontrada» (visto el 24/12/2026). Ahora:
 * - con http(s), se deja como está;
 * - con la web de la red pero sin http («instagram.com/club»), se le pone https://;
 * - un usuario, con o sin @, se convierte en la dirección de su perfil;
 * - cualquier otra cosa (espacios, barras sueltas…) no se enlaza.
 */
export function enlaceDeRed(red: keyof SocialLinks, valor: string | null | undefined): string | undefined {
  const texto = valor?.trim();
  if (!texto) return undefined;
  if (/^https?:\/\//i.test(texto)) return texto;
  if (/^(www\.)?[a-z0-9-]+\.[a-z]{2,}(\/|$)/i.test(texto)) return `https://${texto}`;
  const usuario = texto.replace(/^@/, "");
  if (/^[A-Za-z0-9._-]{1,60}$/.test(usuario)) return PERFIL[red](usuario);
  return undefined;
}

/** Todas las redes del club, cada una con su dirección arreglada. */
export function enlacesDeRedes(redes: SocialLinks): SocialLinks {
  const resultado: SocialLinks = {};
  for (const red of Object.keys(PERFIL) as (keyof SocialLinks)[]) {
    const enlace = enlaceDeRed(red, redes[red]);
    if (enlace) resultado[red] = enlace;
  }
  return resultado;
}
