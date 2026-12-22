import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { Header } from "@/components/Header";
import { DatosEstructurados } from "@/components/DatosEstructurados";
import { grafoDeLaPortada } from "@/lib/datos-estructurados";
import { SITE_URL } from "@/lib/site";
import { MaquetaDelProducto } from "./components/MaquetaDelProducto";
import { ClubesQueUsanApoyaClub } from "./components/ClubesQueUsanApoyaClub";
import { SeccionGuias } from "./components/SeccionGuias";
import { SeccionSinTiempo } from "./components/SeccionSinTiempo";
import { FondoDelVideo, TextoDelVideo } from "./components/TextoDelVideo";
import { VideoDeLaPortada } from "./components/VideoDeLaPortada";
import { EntradaAlBajar } from "./components/EntradaAlBajar";
import { CtaFijoSegunPlazas, FranjaSeisMeses, TarjetaSeisMeses } from "./components/AvisoSeisMeses";
import {
  CintasDelHero,
  FondoDeHeroe,
  FuncionesDestacadas,
  SeccionComoFunciona,
  SeccionCtaFinal,
  SeccionEmpresasEnPortada,
  SeccionHerramientasClave,
  PuertasDelHero,
  TituloConResalte,
  SeccionPrecio,
  SeccionVideo,
} from "./components/secciones";

/**
 * La portada.
 *
 * Hasta la Fase 17 era una sola página larguísima que intentaba
 * convencer a la vez a un club y a un comercio de barrio. Son dos
 * personas con problemas distintos: una quiere dinero y herramientas
 * para conseguirlo, la otra quiere saber a quién puede ayudar cerca de
 * casa. Cada párrafo que le hablaba a una era ruido para la otra, y la
 * letra pequeña del precio hacía que el comercio se fuera creyendo que
 * le iban a cobrar.
 *
 * Así que la portada hace una sola cosa: decir qué es esto y preguntar
 * cuál de los dos eres. El detalle entero vive en `/para-clubes` y
 * `/para-empresas`, que es donde cada uno encuentra todo lo suyo sin
 * tener que saltarse lo del otro.
 *
 * De doce bloques a seis. Lo que se quitó, y a dónde fue:
 *
 *   - El segundo titular del hero decía lo mismo que la línea de
 *     debajo. Fuera: tres frases seguidas diciendo lo mismo se leen
 *     como ninguna.
 *   - "Lo que tu club puede ofrecer", las tres oportunidades de
 *     ejemplo, la página del club, el seguimiento, el dossier, el panel
 *     y las doce herramientas —seis bloques, más de la mitad del texto
 *     de la página— son ahora cuatro pantallas con una frase cada una.
 *     Enteros siguen en /para-clubes.
 *   - Las preguntas frecuentes y el aviso de fiscalidad, a
 *     /para-clubes. Quien tiene dudas fiscales no está en el primer
 *     minuto de la visita.
 *   - El formulario de contacto, al pie y a /para-clubes.
 *   - La barra de índice de secciones. Con seis bloques no hace falta
 *     un mapa: la página se acaba antes de que te pierdas.
 *
 * La regla que queda, y conviene no romperla: se enseña el producto, no
 * se cuenta. Y lo que se enseña existe — los datos de las maquetas son
 * de muestra y se dice; las funciones que aparecen, no.
 */
export async function generateMetadata(): Promise<Metadata> {
  const tMeta = await getTranslations("home.meta");
  return { title: tMeta("titulo"), description: tMeta("descripcion") };
}

/**
 * El vídeo de la portada, con la voz en el idioma de la página. Las
 * imágenes son las mismas; lo que cambia es el audio.
 */
const VIDEO_DE_LA_PORTADA: Record<string, string> = {
  es: "/portada-video.mp4",
  en: "/portada-video-en.mp4",
  pt: "/portada-video-pt.mp4",
  // De momento, la voz de Portugal también para Brasil.
  br: "/portada-video-pt.mp4",
};

export default async function Home() {
  const t = await getTranslations("home");
  const locale = await getLocale();
  const tMeta = await getTranslations("home.meta");

  return (
    <div className="flex flex-1 flex-col bg-zinc-50">
      {/* Qué es ApoyaClub, quién está detrás y cuánto cuesta, para Google
          y para los buscadores con IA. */}
      <DatosEstructurados datos={grafoDeLaPortada(SITE_URL, locale, tMeta("descripcion"))} />
      <Header />
      <FranjaSeisMeses />

      {/* El hueco de abajo es para el botón fijo del móvil, que si no
          taparía la última línea de la página. */}
      <main id="contenido" className="flex-1 pb-24 sm:pb-0">
        {/* ============ HERO ============ */}
        <section className="relative overflow-hidden border-b border-zinc-200 bg-gradient-to-b from-white to-zinc-50 px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-16">
          {/* ============ EL FONDO ============ */}
          <FondoDeHeroe archivo="/fondo-hero.webp" tono="claro" velo="izquierda" />
          <CintasDelHero />

          {/* ============ DOS COLUMNAS: EL MENSAJE Y EL PRODUCTO ============
              A la izquierda qué es ApoyaClub y las dos puertas; a la
              derecha, la página de un club en el portátil y el móvil.
              Aquí antes iba el vídeo vertical, que parecía un anuncio de
              Instagram (ver `MaquetaDelProducto`); ahora baja a su propia
              sección, justo debajo.

              Hasta `lg` no hay dos columnas: en un teléfono se apilan,
              con el mensaje arriba y el producto debajo. */}
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 text-center lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14 lg:text-left 2xl:max-w-7xl 2xl:grid-cols-[minmax(0,1fr)_26rem]">
            <div className="min-w-0">
            {/* Qué es esto, antes que nada. Quien llega no sabe si
                ApoyaClub es un patrocinador, un intermediario o una
                herramienta, y de las tres solo una es verdad. */}
            <span className="mb-6 inline-flex items-center rounded-full bg-brand-teal-light px-4 py-2 text-xs font-bold tracking-wide text-accion-tinta">
              {t("hero.etiqueta")}
            </span>

            {/* El titular, en dos alturas, y nada más. Arriba lo que
                le pasa al club; debajo, más pequeño, lo que hace
                ApoyaClub con ello. La primera sola es una observación
                bonita que no dice qué es esto; la segunda nombra los
                dos verbos del producto, descubrir y gestionar.
                *
                * Debajo había una tercera línea —"patrocinadores,
                * colaboradores, servicios y oportunidades para hacer
                * crecer tu club"— que enumeraba lo mismo que enumeran
                * las cuatro pastillas de aquí abajo, pero en prosa y
                * peor. Dos listas seguidas de las mismas cosas no
                * convencen el doble: cansan. */}
            {/* En pantallas grandes (2xl), la frase cabe en una sola línea:
                Rafael lo pidió el 29/11/2026, y por eso ahí la maqueta de
                la derecha es un poco más estrecha (26rem). */}
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-titular sm:text-4xl lg:text-5xl 2xl:whitespace-nowrap">
              <TituloConResalte texto={t("hero.tituloParte1")} resalta={t("hero.tituloResalta")} />
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-xl font-bold leading-snug text-accion-tinta sm:text-2xl lg:mx-0">
              {t("hero.tituloParte2")}
            </p>

            {/* La promesa dice para qué sirve; estas cuatro dicen qué
                es. Sin ellas, esto podría ser un listado, una agencia o
                un curso. */}
            <FuncionesDestacadas enColumna />

            {/* ============ LAS DOS PUERTAS ============ */}
            {/* Lo primero que hay que resolver no es convencer: es
                saber cuál de los dos eres. Hasta que eso no está claro,
                todo lo demás le sobra a la mitad de quien está
                leyendo. Eran dos tarjetas grandes con párrafo y
                atajos; el detalle vive entero en /para-clubes y
                /para-empresas, que es a donde llevan los botones. */}
            <PuertasDelHero enColumna />
            </div>

            <MaquetaDelProducto />
          </div>
        </section>

        <TarjetaSeisMeses />
        <ClubesQueUsanApoyaClub />
        <SeccionEmpresasEnPortada />
        {/* ============ EL VÍDEO DE PRESENTACIÓN ============
            Antes iba arriba, al lado del titular; aquí, en su propia
            sección, con el texto a la izquierda y el vídeo a la derecha
            como en Para clubes y Para empresas. Se sigue cargando solo
            cuando aparece en pantalla. */}
        <section className="relative isolate overflow-hidden border-b border-zinc-200 bg-gradient-to-br from-white via-white to-brand-teal-light/45 px-4 py-16 sm:px-6 sm:py-20">
          <FondoDelVideo />
          <div className="relative mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
            <TextoDelVideo />
            <VideoDeLaPortada
              src={VIDEO_DE_LA_PORTADA[locale] ?? VIDEO_DE_LA_PORTADA.es}
              poster="/portada-video-poster.webp"
              etiqueta={t("video.etiquetaPortada")}
            />
          </div>
        </section>
        <SeccionVideo />
        {/* La respuesta a "no tenemos tiempo" (Rafael, 11/12/2026), ahora
            antes de «Cómo funciona» (Rafael, 22/12/2026): primero se quita
            la objeción y luego se explican los pasos. Sustituye a las
            cifras del mercado del patrocinio (`SeccionSector`), que siguen
            en `secciones.tsx`. */}
        <SeccionSinTiempo />
        <SeccionComoFunciona />
        <SeccionHerramientasClave />
        <SeccionPrecio compacta />
        <SeccionGuias />
        <SeccionCtaFinal conEmpresas />
      </main>

      <EntradaAlBajar />
      <CtaFijoSegunPlazas />
    </div>
  );
}
