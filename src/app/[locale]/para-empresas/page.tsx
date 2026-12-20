import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { DatosEstructurados } from "@/components/DatosEstructurados";
import { grafoDePreguntas } from "@/lib/datos-estructurados";
import { Link } from "@/i18n/navigation";
import { Header } from "@/components/Header";
import { VideoDeLaPortada } from "../components/VideoDeLaPortada";
import { MenuDeSecciones } from "../components/MenuDeSecciones";
import { EntradaAlBajar } from "../components/EntradaAlBajar";
import { SeccionComoFuncionaEmpresa } from "../components/ComoFuncionaEmpresa";
import { CalculadoraRentabilidad } from "../components/CalculadoraRentabilidad";
import { SeccionClientesEmpresa } from "../components/ClientesEmpresa";
import { SeccionColaborarEmpresa } from "../components/ColaborarEmpresa";
import { SeccionCuentaEmpresa } from "../components/CuentaEmpresa";
import { SeccionPreguntasEmpresa } from "../components/PreguntasEmpresa";
import {
  FondoDeHeroe,
  SeccionBeneficiosEmpresa,
  SeccionBuscadorEmpresas,
  SeccionContacto,
} from "../components/secciones";

/**
 * Todo lo que una empresa o un colaborador necesita saber.
 *
 * El error que arregla esta página: hasta ahora, el comercio de barrio
 * entraba en una portada que le hablaba a un club y leía "29,90 €/mes"
 * en los primeros diez segundos. Se iba creyendo que le iban a cobrar,
 * cuando para él esto es gratis y ni cuenta necesita.
 *
 * Aquí no aparece el precio ni una sola vez, porque no hay ninguno.
 * Y el orden es el de sus preguntas, no el de las nuestras:
 *
 *   qué es esto → qué puedo ver sin registrarme → cómo contacto → no
 *   tengo presupuesto, ¿sirve otra cosa? → ¿y si me registro?
 *
 * La cuenta gratuita va justo después de «Por qué te interesa»
 * (Rafael, 21/12/2026: antes iba al final y no se veía dónde registrarse
 * como empresa). Arriba ya está claro que para mirar no hace falta.
 */
export async function generateMetadata(): Promise<Metadata> {
  const tMeta = await getTranslations("home.paraEmpresas.meta");
  return { title: tMeta("titulo"), description: tMeta("descripcion") };
}

/* Los nombres de cada apartado están en `home.paraEmpresas.menu`, por idioma. */
const SECCIONES_IDS = ["beneficios", "cuenta", "clientes", "calculadora", "empresas", "como", "colaborar", "faq"] as const;

/**
 * El vídeo para empresas y colaboradores, con la voz en el idioma de la
 * página.
 */
const VIDEO_PARA_EMPRESAS: Record<string, string> = {
  es: "/para-empresas-video.mp4",
  en: "/para-empresas-video-en.mp4",
  pt: "/para-empresas-video-pt.mp4",
  // De momento, la voz de Portugal también para Brasil.
  br: "/para-empresas-video-pt.mp4",
};

export default async function ParaEmpresasPage() {
  const locale = await getLocale();
  const tMenu = await getTranslations("home.paraEmpresas.menu");
  const t = await getTranslations("home.paraEmpresas");
  const tVideo = await getTranslations("home.video");
  const preguntas = t.raw("faq.preguntas") as { pregunta: string; respuesta: string }[];

  return (
    <div className="flex flex-1 flex-col bg-zinc-50">
      <DatosEstructurados datos={grafoDePreguntas(preguntas)} />
      <Header />

      <main id="contenido" className="flex-1">
        {/* ============ HERO ============ */}
        <section className="relative overflow-hidden border-b border-zinc-200 bg-gradient-to-b from-white to-zinc-50 px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-16">
          <FondoDeHeroe archivo="/fondo-empresas.webp" tono="oscuro" />

          {/* Dos columnas, igual que la portada y la página de clubes:
              el mensaje a la izquierda y el vídeo a la derecha, para
              que quien entra lea y vea a la vez. En móvil y tableta va
              en una sola columna, con el mensaje arriba y el vídeo
              debajo — al lado, en 390 px de ancho, no caben ni uno ni
              otro.

              AQUÍ NO VAN LAS `FuncionesDestacadas` que sí lleva la
              página de clubes. Esas cuatro pastillas hablan de ideas
              de patrocinio, tareas y dossier: son las herramientas
              que compra el club. A un comercio de barrio no le dicen
              nada y, peor, le hacen pensar otra vez que esto es un
              producto de pago para él. */}
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 text-center lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-14 lg:text-left">
            <div className="min-w-0">
              <span className="mb-6 inline-flex items-center rounded-full bg-brand-teal-light px-4 py-2 text-xs font-bold tracking-wide text-accion-tinta">
                {t("etiqueta")}
              </span>

              <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-titular sm:text-4xl lg:text-5xl">
                {t("titulo")}
              </h1>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg lg:mx-0">
                {t("texto")}
              </p>

              {/* `lg:w-fit`: en el ordenador, el bloque mide lo que los dos
                  botones, para poder centrar debajo el de registrarse. */}
              <div className="mt-9 flex flex-col items-center gap-3 lg:w-fit lg:items-start">
                <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
                  <Link
                    href="/buscar?busca=patrocinios"
                    className="inline-flex items-center justify-center rounded-full bg-brand-teal-dark px-10 py-4 text-lg font-bold text-sobre-color shadow-lg shadow-brand-teal/30 transition-colors hover:bg-brand-navy"
                  >
                    {t("cta")}
                  </Link>
                  <Link
                    href="/buscar?busca=necesidades"
                    className="inline-flex items-center justify-center rounded-full border-2 border-amber-300 bg-amber-50 px-8 py-4 text-base font-bold text-amber-900 transition-colors hover:border-amber-400 hover:bg-amber-100"
                  >
                    {t("ctaNecesidades")}
                  </Link>
                </div>
                <p className="text-base font-medium text-zinc-600">{t("gratis")}</p>

                {/* Para la empresa que además quiere que la encuentren:
                    su página, gratis (Rafael, 21/12/2026: no se veía
                    dónde registrarse como empresa). */}
                <div className="mt-3 flex w-full flex-col items-center gap-2 border-t border-zinc-200 pt-5 text-center">
                  <Link
                    href="/registro-empresa"
                    className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-brand-navy bg-white px-8 py-3 text-base font-bold text-titular transition-colors hover:bg-brand-navy hover:text-sobre-color"
                  >
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" />
                    </svg>
                    {t("ctaRegistro")}
                  </Link>
                  <p className="max-w-md text-sm text-zinc-600">{t("ctaRegistroTexto")}</p>
                </div>
              </div>
            </div>

            <VideoDeLaPortada
              src={VIDEO_PARA_EMPRESAS[locale] ?? VIDEO_PARA_EMPRESAS.es}
              poster="/para-empresas-video-poster.webp"
              etiqueta={tVideo("etiquetaParaEmpresas")}
            />
          </div>
        </section>

        <MenuDeSecciones secciones={SECCIONES_IDS.map((id) => ({ id, etiqueta: tMenu(id) }))} />

        {/* Lo primero después de la portada: quien acaba de pulsar "soy
            una empresa" todavía no sabe por qué debería seguir
            leyendo. */}
        <SeccionBeneficiosEmpresa />

        {/* ============ LA CUENTA, GRATIS ============ */}
        <SeccionCuentaEmpresa />

        {/* Lo que más le importa a un negocio pequeño: que el club le
            trae clientes (29/11/2026). */}
        <SeccionClientesEmpresa />

        {/* Con sus números, cuántos clientes necesita para que el
            patrocinio le salga gratis (30/11/2026). */}
        <CalculadoraRentabilidad />

        <SeccionBuscadorEmpresas />

        <SeccionComoFuncionaEmpresa />

        {/* ============ NO HACE FALTA QUE SEA DINERO ============ */}
        {/* La sección que más falta hacía. Por aquí entran tres personas
            distintas y solo una viene con presupuesto de marketing: las
            otras dos —el negocio que puede poner un servicio y el vecino
            que pone 50 €— son las que un club de barrio consigue de
            verdad, y hasta ahora no se les decía en ningún sitio que lo
            suyo también valía. */}
        <SeccionColaborarEmpresa />

        {/* ============ PREGUNTAS ============ */}
        <SeccionPreguntasEmpresa />

        {/* ============ CTA FINAL ============ */}
        <section className="relative overflow-hidden bg-gradient-to-br from-brand-navy to-brand-navy-dark px-4 py-24 text-center sm:px-6 sm:py-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-teal/15 blur-3xl"
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-extrabold leading-tight text-sobre-color sm:text-4xl">
              {t("cierre.titulo")}
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-relaxed text-sobre-color/70">
              {t("cierre.texto")}
            </p>
            <Link
              href="/buscar"
              className="mt-9 inline-flex items-center justify-center rounded-full bg-brand-teal-dark px-10 py-4 text-lg font-bold text-sobre-color shadow-lg shadow-brand-teal/40 transition-colors hover:bg-brand-teal"
            >
              {t("cierre.cta")}
            </Link>
            <p className="mt-4 text-base text-sobre-color/75">{t("gratis")}</p>
          </div>
        </section>

        <SeccionContacto />
      </main>

      <EntradaAlBajar />
    </div>
  );
}
