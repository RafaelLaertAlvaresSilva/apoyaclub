"use client";

import { useLocale, useTranslations } from "next-intl";
import { useId, useState } from "react";
import { LOCALE_CONFIG } from "@/config/locales";
import { Link } from "@/i18n/navigation";
import { calcularRentabilidad } from "@/lib/calculadora-rentabilidad";
import { hayRentabilidadEn } from "@/lib/calculadora-rentabilidad-textos";
import type { AppLocale } from "@/i18n/routing";

/**
 * Calculadora de rentabilidad para la empresa, en /para-empresas.
 *
 * Idea copiada de SNAP Sponsorship (estudio de la competencia del
 * 30/11/2026) pero dada la vuelta: no es para el club, es para el
 * comercio de barrio, que no piensa en «retorno del patrocinio» sino
 * en clientes. Con sus propios números le dice cuántas compras
 * necesita para que el patrocinio le salga gratis.
 *
 * No inventa nada: todos los números los pone la empresa, y el
 * resultado lleva la advertencia de que es una cuenta orientativa.
 */

/** Lo que cuesta el patrocinio, lo que gasta un cliente, el margen… */
type Datos = {
  coste: string;
  ticket: string;
  margen: string;
  descuento: string;
  meses: string;
  familias: string;
};

const INICIALES: Datos = { coste: "", ticket: "", margen: "", descuento: "0", meses: "10", familias: "" };

function numero(texto: string): number {
  const valor = Number(texto.replace(",", "."));
  return Number.isFinite(valor) ? valor : NaN;
}

/**
 * `enPagina`: en su propia página (/calculadora-rentabilidad-patrocinio,
 * 30/12/2026) la página ya tiene su titular, así que no se repite. En
 * /para-empresas, en cambio, lleva un enlace a esa página.
 */
export function CalculadoraRentabilidad({ enPagina = false }: { enPagina?: boolean } = {}) {
  const t = useTranslations("home.paraEmpresas.calculadora");
  const locale = useLocale() as AppLocale;
  const id = useId();
  const [datos, setDatos] = useState<Datos>(INICIALES);

  const moneda = locale === "br" ? "BRL" : "EUR";
  const formato = new Intl.NumberFormat(LOCALE_CONFIG[locale].intlLocale, {
    style: "currency",
    currency: moneda,
    maximumFractionDigits: 2,
  });

  const resultado = calcularRentabilidad({
    coste: numero(datos.coste),
    ticket: numero(datos.ticket),
    margen: numero(datos.margen),
    descuento: numero(datos.descuento || "0"),
    meses: numero(datos.meses),
    familias: datos.familias ? numero(datos.familias) : null,
  });
  const descuentoComeElMargen =
    !resultado && numero(datos.margen) > 0 && numero(datos.descuento) >= numero(datos.margen);

  function campo(clave: keyof Datos, etiqueta: string, ayuda: string, sufijo: string, placeholder: string) {
    return (
      <label htmlFor={`${id}-${clave}`} className="flex flex-col gap-1">
        <span className="text-sm font-semibold text-titular">{etiqueta}</span>
        <span className="relative">
          <input
            id={`${id}-${clave}`}
            inputMode="decimal"
            value={datos[clave]}
            placeholder={placeholder}
            onChange={(evento) => setDatos({ ...datos, [clave]: evento.target.value })}
            className="w-full rounded-lg border border-zinc-300 bg-white py-2.5 pl-3 pr-12 text-base"
          />
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-zinc-500">
            {sufijo}
          </span>
        </span>
        <span className="text-xs text-zinc-500">{ayuda}</span>
      </label>
    );
  }

  const simbolo = moneda === "BRL" ? "R$" : "€";

  // Para quién y cómo usarla, pedido por Rafael.
  const informacion = (
    <div className="mt-8 grid gap-4 md:grid-cols-2">
      <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
        <p className="font-bold text-titular">{t("paraQuienTitulo")}</p>
        <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{t("paraQuien")}</p>
      </div>
      <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
        <p className="font-bold text-titular">{t("comoTitulo")}</p>
        <ol className="mt-1.5 list-decimal space-y-1 pl-5 text-sm leading-relaxed text-zinc-600">
          {(t.raw("comoPasos") as string[]).map((paso) => (
            <li key={paso}>{paso}</li>
          ))}
        </ol>
      </div>
    </div>
  );

  return (
    <section
      id="calculadora"
      className={
        enPagina
          ? "scroll-mt-32"
          : "scroll-mt-32 border-b border-zinc-200 bg-white px-4 py-20 sm:px-6 sm:py-24"
      }
    >
      <div className="mx-auto max-w-6xl">
        {!enPagina && (
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-accion-tinta">{t("eyebrow")}</p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-titular sm:text-4xl">
              {t("titulo")}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-zinc-600">{t("texto")}</p>
            {hayRentabilidadEn(locale) && (
              <Link
                href="/calculadora-rentabilidad-patrocinio"
                className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-accion-tinta hover:underline"
              >
                {t("paginaAparte")} →
              </Link>
            )}
          </div>
        )}

        {!enPagina && informacion}
        <div className={enPagina ? "grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]" : "mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"}>
          <div className="grid gap-4 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:grid-cols-2 sm:p-6">
            {campo("coste", t("coste"), t("costeAyuda"), simbolo, "500")}
            {campo("ticket", t("ticket"), t("ticketAyuda"), simbolo, "30")}
            {campo("margen", t("margen"), t("margenAyuda"), "%", "40")}
            {campo("descuento", t("descuento"), t("descuentoAyuda"), "%", "10")}
            {campo("meses", t("meses"), t("mesesAyuda"), t("mesesSufijo"), "10")}
            {campo("familias", t("familias"), t("familiasAyuda"), "", "250")}
          </div>

          <div
            aria-live="polite"
            className="flex flex-col justify-center rounded-2xl bg-brand-navy p-6 text-sobre-color sm:p-8"
          >
            {resultado ? (
              <>
                <p className="text-sm font-bold uppercase tracking-wider text-brand-teal-light">{t("resultadoTitulo")}</p>
                <p className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
                  {t("resultadoClientes", { n: resultado.clientesAlMes })}
                </p>
                <p className="mt-2 text-sobre-color/85">{t("resultadoClientesPie")}</p>
                <dl className="mt-6 grid gap-3 border-t border-sobre-color/15 pt-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-sobre-color/70">{t("porCompra")}</dt>
                    <dd className="text-lg font-bold">{formato.format(resultado.porCompra)}</dd>
                  </div>
                  <div>
                    <dt className="text-sobre-color/70">{t("comprasNecesarias")}</dt>
                    <dd className="text-lg font-bold">{t("comprasValor", { n: resultado.compras })}</dd>
                  </div>
                </dl>
                {resultado.porcentajeFamilias !== null && (
                  <p className="mt-4 rounded-lg bg-sobre-color/10 px-3 py-2 text-sm">
                    {t("resultadoFamilias", {
                      porcentaje: new Intl.NumberFormat(LOCALE_CONFIG[locale].intlLocale, {
                        maximumFractionDigits: 1,
                      }).format(resultado.porcentajeFamilias),
                    })}
                  </p>
                )}
                <p className="mt-5 text-sm text-sobre-color/85">{t("despues")}</p>
              </>
            ) : (
              <p className="text-lg text-sobre-color/85">
                {descuentoComeElMargen ? t("descuentoDemasiado") : t("vacio")}
              </p>
            )}
            <p className="mt-6 text-xs text-sobre-color/60">{t("aviso")}</p>
          </div>
        </div>
        {/* En su propia página, la cuenta primero (en el móvil quedaba muy abajo). */}
        {enPagina && informacion}
      </div>
    </section>
  );
}
