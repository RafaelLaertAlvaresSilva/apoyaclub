/**
 * Versiones de los textos legales (Fase 11). Cada vez que se revise o
 * cambie el contenido de una página legal, se sube su fecha aquí: así
 * `consent_records` guarda qué redacción concreta aceptó cada usuario,
 * no solo que aceptó "algo" en algún momento, y cada página muestra su
 * fecha de "última actualización" real.
 *
 * PENDIENTE DE REVISIÓN JURÍDICA: fecha real de la primera versión
 * revisada por un abogado. De momento son solo plantillas.
 */
export const LEGAL_VERSIONS = {
  legalNotice: "2026-08-31",
  // 2026-11-04: ApoyaClub y sus representantes pueden usar el contacto
  // del club (correo, teléfono, WhatsApp) para hablar con él.
  privacy: "2026-11-04",
  cookies: "2026-08-31",
  // 2026-11-04: los tres planes y los precios de Brasil.
  terms: "2026-11-04",
  minorsPhotoUpload: "2026-08-31",
  // 2026-11-29: permiso para enseñar el escudo del club en la web.
  clubLogoShowcase: "2026-11-29",
} as const;

/** Tipos de consentimiento que se registran en `consent_records`. */
export const CONSENT_TYPES = {
  /** Aceptación conjunta de Condiciones de Uso + Política de Privacidad al registrarse. */
  termsAndPrivacy: "terms_and_privacy",
  minorsPhotoUpload: "minors_photo_upload",
  /** El club autoriza a enseñar su escudo y su nombre en la web de ApoyaClub (migración 0062). */
  clubLogoShowcase: "club_logo_showcase",
} as const;

export type ConsentType = (typeof CONSENT_TYPES)[keyof typeof CONSENT_TYPES];

/**
 * Fechas de los textos legales de Portugal y Brasil (27/12/2026): están
 * escritos para la ley de cada país, no traducidos, y tienen su propia
 * fecha de actualización.
 */
export const LEGAL_VERSIONS_PAIS = {
  pt: { legalNotice: "2026-12-27", privacy: "2026-12-27", cookies: "2026-12-27", terms: "2026-12-27" },
  br: { legalNotice: "2026-12-27", privacy: "2026-12-27", cookies: "2026-12-27", terms: "2026-12-27" },
} as const;

/** Fecha de una versión legal en formato largo (por defecto en español: "31 de agosto de 2026"). */
export function formatearFechaLegal(fechaIso: string, intlLocale = "es-ES"): string {
  return new Date(`${fechaIso}T00:00:00Z`).toLocaleDateString(intlLocale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
