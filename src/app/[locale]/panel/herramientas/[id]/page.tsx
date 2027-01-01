import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Link, redirect } from "@/i18n/navigation";
import { HERRAMIENTAS_DEL_CLUB } from "@/lib/herramientas-del-club";
import { createClient } from "@/lib/supabase/server";
import { tutorialDe } from "@/lib/tutoriales";
import { CabeceraDePagina } from "../../components/CabeceraDePagina";

/** Las capturas, en `public/tutoriales` (son imágenes, no páginas). */
const CARPETA = "/tutoriales";

type Parametros = { params: Promise<{ locale: string; id: string }> };

export async function generateMetadata({ params }: Parametros): Promise<Metadata> {
  const { locale, id } = await params;
  const t = await getTranslations({ locale, namespace: "panel.herramientas" });
  if (!tutorialDe(locale, id)) return {};
  return { title: `${t("comoSeUsa")}: ${t(`lista.${id}.nombre`)}` };
}

/**
 * «Cómo se usa» de una herramienta (Rafael, 1/1/2027): los pasos con su
 * captura marcada y, al final, el botón para ir a probarlo. Los pasos
 * están en `src/lib/tutoriales.ts`.
 */
export default async function TutorialPage({ params }: Parametros) {
  const { locale, id } = await params;
  const herramienta = HERRAMIENTAS_DEL_CLUB.find((h) => h.id === id);
  const tutorial = tutorialDe(locale, id);
  if (!herramienta || !tutorial) notFound();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return redirect({ href: "/login", locale });

  const t = await getTranslations("panel.herramientas");
  const nombre = t(`lista.${id}.nombre`);

  return (
    <div className="flex w-full flex-1 flex-col gap-8 py-6">
      <div>
        <Link href="/panel/herramientas" className="text-sm font-semibold text-accion-tinta hover:underline">
          ← {t("volver")}
        </Link>
      </div>

      <CabeceraDePagina icono="herramientas" etiqueta={t("comoSeUsa")} titulo={nombre} />

      <p className="max-w-3xl text-base leading-relaxed text-zinc-700">{tutorial.intro}</p>

      <ol className="flex flex-col gap-6">
        {tutorial.pasos.map((paso, i) => {
          const captura = `${CARPETA}/${paso.imagen}`;
          return (
          <li key={paso.imagen} className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-teal-dark text-sm font-bold text-sobre-color">
                {i + 1}
              </span>
              <div className="min-w-0">
                <h2 className="text-lg font-bold leading-snug text-titular">{paso.titulo}</h2>
                <p className="mt-1 max-w-3xl leading-relaxed text-zinc-700">{paso.texto}</p>
                {paso.consejo && (
                  <p className="mt-3 max-w-3xl rounded-xl bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900">
                    {paso.consejo}
                  </p>
                )}
              </div>
            </div>
            {/* La captura abre en grande en otra pestaña: en el móvil se
                ve pequeña y así se puede ampliar. */}
            <a
              href={captura}
              target="_blank"
              rel="noopener"
              aria-label={`${t("verGrande")}: ${paso.alt}`}
              className="mt-4 block overflow-hidden rounded-xl border border-zinc-200"
            >
              <Image
                src={captura}
                alt={paso.alt}
                width={paso.ancho}
                height={paso.alto}
                sizes="(min-width: 1024px) 900px, 100vw"
                className="h-auto w-full"
              />
            </a>
          </li>
          );
        })}
      </ol>

      <div className="flex flex-col items-start gap-3 rounded-2xl border border-teal-200 bg-gradient-to-r from-teal-50 to-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-bold text-titular">{t("listo")}</p>
        <Link
          href={herramienta.href}
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-brand-teal-dark px-6 text-sm font-bold text-sobre-color transition-colors hover:bg-brand-navy"
        >
          {t("probarAhora")} →
        </Link>
      </div>
    </div>
  );
}
