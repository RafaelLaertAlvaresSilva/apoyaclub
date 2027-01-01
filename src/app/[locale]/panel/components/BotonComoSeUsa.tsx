import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { tutorialDe } from "@/lib/tutoriales";

/**
 * El botón «Cómo se usa» de arriba de cada herramienta (Rafael,
 * 1/1/2027: «que el botón cómo se usa se quede en cada herramienta»).
 * Lleva al tutorial de esa herramienta (`/panel/herramientas/<id>`).
 *
 * Cada página le pasa el `id` de su herramienta, aunque todavía no
 * tenga tutorial: mientras no lo haya en ese idioma, no se pinta nada.
 * Así, al añadir un tutorial en `lib/tutoriales.ts`, el botón aparece
 * solo, sin tocar la página.
 */
export function BotonComoSeUsa({ id }: { id: string }) {
  const locale = useLocale();
  const t = useTranslations("panel.herramientas");
  if (!tutorialDe(locale, id)) return null;
  return (
    <Link
      href={`/panel/herramientas/${id}`}
      className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-teal-50 px-3.5 py-1.5 text-sm font-semibold text-teal-800 ring-1 ring-teal-200 transition-colors hover:bg-teal-100"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
        <circle cx="12" cy="12" r="10" />
        <path d="m10 8 6 4-6 4z" />
      </svg>
      {t("comoSeUsa")}
    </Link>
  );
}
