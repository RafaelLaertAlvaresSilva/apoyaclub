import type { AppLocale } from "@/i18n/routing";

/**
 * La bandera de cada idioma, junto al selector (Rafael, 28/12/2026).
 *
 * En SVG y no con emojis: Windows no dibuja las banderas emoji (salen
 * las letras «ES», «PT»…), y la mayoría de las visitas de ordenador
 * son de Windows. Son versiones simplificadas, para verse a 20 px: sin
 * escudos detallados.
 *
 * El inglés lleva la del Reino Unido.
 */
export function Bandera({ locale, className = "h-3.5 w-5" }: { locale: AppLocale; className?: string }) {
  return (
    <svg
      viewBox="0 0 30 20"
      aria-hidden="true"
      className={`${className} shrink-0 overflow-hidden rounded-[3px] ring-1 ring-black/10`}
      preserveAspectRatio="none"
    >
      {DIBUJO[locale]}
    </svg>
  );
}

const DIBUJO: Record<AppLocale, React.ReactNode> = {
  es: (
    <>
      <rect width="30" height="20" fill="#AA151B" />
      <rect y="5" width="30" height="10" fill="#F1BF00" />
    </>
  ),
  pt: (
    <>
      <rect width="30" height="20" fill="#DA291C" />
      <rect width="12" height="20" fill="#046A38" />
      <circle cx="12" cy="10" r="4" fill="#FFE900" />
      <path d="M10.3 8h3.4v2.6a1.7 1.7 0 0 1-3.4 0Z" fill="#fff" stroke="#DA291C" strokeWidth="0.6" />
    </>
  ),
  br: (
    <>
      <rect width="30" height="20" fill="#009C3B" />
      <path d="M15 2.2 27.2 10 15 17.8 2.8 10Z" fill="#FFDF00" />
      <circle cx="15" cy="10" r="4.6" fill="#002776" />
      <path d="M10.6 8.9a12 12 0 0 1 8.8 2.4" stroke="#fff" strokeWidth="0.9" fill="none" />
    </>
  ),
  en: (
    <>
      <rect width="30" height="20" fill="#012169" />
      <path d="M0 0 30 20M30 0 0 20" stroke="#fff" strokeWidth="4" />
      <path d="M0 0 30 20M30 0 0 20" stroke="#C8102E" strokeWidth="1.6" />
      <path d="M15 0v20M0 10h30" stroke="#fff" strokeWidth="6" />
      <path d="M15 0v20M0 10h30" stroke="#C8102E" strokeWidth="3.6" />
    </>
  ),
};
