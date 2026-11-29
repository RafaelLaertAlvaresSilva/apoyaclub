import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { TituloConResalte } from "./secciones";

/**
 * «Patrocinar también te trae clientes», en /para-empresas.
 *
 * Rafael, 29/11/2026: un amigo gestor de club le dijo que a una empresa
 * pequeña no le mueve «el retorno del patrocinio», le mueve ganar
 * dinero. Las ideas para eso ya estaban en el catálogo del club
 * (categoría «Familias y socios»: descuento, carnet, código, cupones),
 * pero en esta página no se decía en ningún sitio que un club te puede
 * traer clientes. Ahora sí, justo después de «Por qué te interesa».
 *
 * El orden de `ICONOS` es el de `clientes.formas` en los mensajes.
 */
const ICONOS: ReactNode[] = [
  // Descuento para socios y familias: etiqueta de precio.
  <>
    <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z" />
    <circle cx="7.5" cy="7.5" r="1.5" />
  </>,
  // Código de descuento: almohadilla.
  <>
    <path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18" />
  </>,
  // Cupones en los partidos: vale.
  <>
    <path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z" />
    <path d="M13 6v2M13 11v2M13 16v2" />
  </>,
  // Carnet de socio: tarjeta.
  <>
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <circle cx="8" cy="12" r="2" />
    <path d="M13 10h5M13 14h3" />
  </>,
];

export async function SeccionClientesEmpresa() {
  const t = await getTranslations("home.paraEmpresas.clientes");
  const formas = t.raw("formas") as { titulo: string; texto: string }[];
  const pasos = t.raw("pasos") as string[];

  return (
    <section
      id="clientes"
      className="relative isolate scroll-mt-32 overflow-hidden border-b border-zinc-200 bg-gradient-to-br from-white via-white to-brand-teal-light/50 px-4 py-20 sm:px-6 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-10 -z-10 size-[28rem] rounded-full bg-brand-teal/20 blur-3xl"
      />

      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-accion-tinta">{t("eyebrow")}</p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-titular sm:text-4xl">
            <TituloConResalte texto={t("titulo")} resalta={t("resalta")} />
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-zinc-600">{t("texto")}</p>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {formas.map((forma, i) => (
            <li
              key={forma.titulo}
              className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-colors hover:border-brand-teal/50"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-brand-teal-light text-accion-tinta">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-6"
                >
                  {ICONOS[i % ICONOS.length]}
                </svg>
              </span>
              <h3 className="mt-4 font-bold text-titular">{forma.titulo}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{forma.texto}</p>
            </li>
          ))}
        </ul>

        {/* Cómo funciona, en tres pasos y una línea. */}
        <div className="mt-8 rounded-2xl bg-brand-navy p-6 text-sobre-color sm:p-7">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-teal-light">{t("comoTitulo")}</p>
          <ol className="mt-4 grid gap-4 md:grid-cols-3">
            {pasos.map((paso, i) => (
              <li key={paso} className="flex items-start gap-3">
                <span className="flex size-8 flex-none items-center justify-center rounded-full bg-brand-teal-dark text-sm font-extrabold">
                  {i + 1}
                </span>
                <span className="leading-relaxed text-sobre-color/90">{paso}</span>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-col gap-4 border-t border-sobre-color/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-semibold text-sobre-color">{t("cierre")}</p>
            <Link
              href="/buscar?busca=patrocinios"
              className="inline-flex flex-none items-center justify-center rounded-full bg-brand-teal-dark px-6 py-3 font-bold text-sobre-color transition-colors hover:bg-brand-teal"
            >
              {t("cta")} <span aria-hidden="true" className="ml-1.5">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
