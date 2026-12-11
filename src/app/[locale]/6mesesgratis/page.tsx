import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { Header } from "@/components/Header";
import { Link } from "@/i18n/navigation";
import { paisDelIdioma } from "@/lib/paises";
import { MESES_PILOTO, PLAZAS_PILOTO, origenDeCampana, pilotoTerminado, plazasPilotoDisponibles, sonLasUltimasPlazas } from "@/lib/piloto";
import { createAdminClient } from "@/lib/supabase/admin";
import { FondoDeHeroe } from "../components/secciones";
import { EntradaAlBajar } from "../components/EntradaAlBajar";
import { SeccionSinTiempo } from "../components/SeccionSinTiempo";
import { VideoDeLaPortada } from "../components/VideoDeLaPortada";

/**
 * La página de la campaña de Instagram: el programa piloto (migración
 * 0057). Quien se registra desde aquí tiene 6 meses gratis en vez de
 * uno, mientras queden plazas.
 *
 * Es corta a propósito. Quien llega viene de un anuncio en el móvil y
 * ya sabe más o menos de qué va: aquí solo tiene que entender qué se
 * lleva, qué se le pide a cambio y cuántas plazas quedan. Para lo demás
 * está "Para clubes".
 */
export async function generateMetadata(): Promise<Metadata> {
  const tMeta = await getTranslations("home.piloto.meta");
  return { title: tMeta("titulo"), description: tMeta("descripcion") };
}

// El contador de plazas cambia con cada registro: no se puede servir de
// una página guardada.
export const dynamic = "force-dynamic";

const QUE_TE_LLEVAS = ["pagina", "oportunidades", "dossier", "seguimiento"] as const;
const QUE_PEDIMOS = ["usarla", "opinion", "nadaMas"] as const;
const PASOS = ["paso1", "paso2", "paso3"] as const;

export default async function PilotoPage({
  searchParams,
}: {
  searchParams: Promise<{ a?: string }>;
}) {
  const t = await getTranslations("home.piloto");
  const tVideo = await getTranslations("home.video");

  let libres: number | null = null;
  const pais = paisDelIdioma(await getLocale());
  // Pasada la fecha de fin, la página lo dice aunque no se pueda leer la base de datos.
  const terminado = pilotoTerminado(pais);
  try {
    // Las plazas del país de la página: en /br, las de Brasil.
    libres = await plazasPilotoDisponibles(createAdminClient(), pais);
  } catch {
    // Sin la clave de servicio (en local) la página se enseña sin contador.
  }
  if (terminado) libres = 0;
  const completo = libres === 0;
  // De qué anuncio viene (?a=A): se pasa al registro para que el panel
  // de administrador sepa qué anuncio trae clubes.
  const origen = origenDeCampana((await searchParams).a);
  const destino = completo
    ? origen ? `/registro-club?a=${origen}` : "/registro-club"
    : origen ? `/registro-club?piloto=1&a=${origen}` : "/registro-club?piloto=1";

  const boton = (grande: boolean) => (
    <Link
      href={destino}
      className={`inline-flex items-center justify-center rounded-full bg-brand-teal-dark font-bold text-sobre-color shadow-lg shadow-brand-teal/30 transition-colors hover:bg-brand-navy ${
        grande ? "px-10 py-4 text-lg" : "px-8 py-3 text-base"
      }`}
    >
      {completo ? t("ctaCompleto") : `${t("cta")} →`}
    </Link>
  );

  // Las plazas, con prisa pero sin mentir (Rafael, 1/12/2026): un
  // punto naranja que late, «Plazas limitadas · Por orden de
  // inscripción» y lo que se pierde si se cubren. El número solo sale
  // cuando de verdad son las últimas (`sonLasUltimasPlazas`).
  const estadoDePlazas =
    libres === null ? null : completo ? (
      <p className="mx-auto mt-7 inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-5 py-2 text-sm font-bold text-amber-900">
        {terminado ? t("terminado") : t("completo")}
      </p>
    ) : (
      <div className="mt-7 flex flex-col items-center gap-2 lg:items-start">
        <p className="inline-flex items-center gap-2.5 rounded-full border border-orange-300 bg-orange-50 px-5 py-2 text-sm font-bold text-orange-900 shadow-sm">
          <span aria-hidden="true" className="relative flex size-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75 motion-safe:animate-ping" />
            <span className="relative inline-flex size-2.5 rounded-full bg-orange-500" />
          </span>
          {sonLasUltimasPlazas(libres)
            ? t("plazasQuedan", { n: libres, total: PLAZAS_PILOTO })
            : t("plazasLimitadasLargo")}
        </p>
        <p className="text-sm text-zinc-600">{t("alCubrirse")}</p>
      </div>
    );

  return (
    <div className="flex flex-1 flex-col bg-zinc-50">
      <Header />

      <main id="contenido" className="flex-1">
        <section className="relative overflow-hidden border-b border-zinc-200 bg-gradient-to-b from-white to-zinc-50 px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-16">
          <FondoDeHeroe archivo="/fondo-clubes.webp" tono="claro" velo="fuerte" />

          {/* Dos columnas, como la portada y "Para clubes": el mensaje y,
              al lado, el vídeo del anuncio. Quien llega desde Instagram ve
              aquí el mismo vídeo que le trajo, así sabe que está en el
              sitio correcto. En el teléfono se apilan: primero el mensaje
              y el botón, y el vídeo debajo. */}
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 text-center lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-14 lg:text-left">
            <div className="min-w-0">
            <span className="mb-6 inline-flex items-center rounded-full bg-brand-teal-light px-4 py-2 text-xs font-bold uppercase tracking-wide text-accion-tinta">
              {t("etiqueta")}
            </span>

            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-titular sm:text-5xl">
              {t("titulo", { meses: MESES_PILOTO })}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg lg:mx-0">
              {t("texto", { plazas: PLAZAS_PILOTO, meses: MESES_PILOTO })}
            </p>

            {estadoDePlazas}

            <div className="mt-8 flex flex-col items-center gap-3 lg:items-start">
              {boton(true)}
              <p className="text-sm text-zinc-600">{t("condiciones")}</p>
            </div>
            </div>

            <VideoDeLaPortada
              src="/6meses-video.mp4"
              poster="/6meses-video-poster.webp"
              etiqueta={tVideo("etiquetaPiloto")}
            />
          </div>
        </section>

        <div className="mx-auto flex max-w-5xl flex-col gap-14 px-4 py-14 sm:px-6">
          <section>
            <h2 className="text-center text-2xl font-extrabold text-titular sm:text-3xl">{t("queTeLlevas.titulo")}</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {QUE_TE_LLEVAS.map((clave, indice) => (
                <div key={clave} className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-teal-light text-sm font-extrabold text-accion-tinta">
                    {indice + 1}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-titular">{t(`queTeLlevas.${clave}.titulo`)}</h3>
                  <p className="mt-1 text-base leading-relaxed text-zinc-600">{t(`queTeLlevas.${clave}.texto`)}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl bg-brand-navy px-6 py-10 text-sobre-color sm:px-10">
            <h2 className="text-center text-2xl font-extrabold sm:text-3xl">{t("quePedimos.titulo")}</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {QUE_PEDIMOS.map((clave) => (
                <div key={clave} className="rounded-2xl bg-white/10 p-5">
                  <h3 className="text-base font-bold">{t(`quePedimos.${clave}.titulo`)}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-sobre-color/80">{t(`quePedimos.${clave}.texto`)}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-center text-2xl font-extrabold text-titular sm:text-3xl">{t("pasos.titulo")}</h2>
            <ol className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-3">
              {PASOS.map((clave, indice) => (
                <li key={clave} className="flex gap-3 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
                  <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-brand-teal-dark text-sm font-bold text-sobre-color">
                    {indice + 1}
                  </span>
                  <p className="text-[15px] leading-relaxed text-zinc-700">{t(`pasos.${clave}`, { meses: MESES_PILOTO })}</p>
                </li>
              ))}
            </ol>
          </section>

          <SeccionSinTiempo dentro />

          <section className="mx-auto max-w-3xl rounded-2xl border border-teal-200 bg-teal-50 p-6 text-center">
            <h2 className="text-xl font-extrabold text-titular">{t("despues.titulo", { meses: MESES_PILOTO })}</h2>
            <p className="mt-2 text-base leading-relaxed text-zinc-700">{t("despues.texto")}</p>
          </section>

          <section className="flex flex-col items-center gap-3 text-center">
            {estadoDePlazas && <div className="-mt-4 mb-2 flex justify-center [&>div]:items-center">{estadoDePlazas}</div>}
            {boton(true)}
            <p className="text-sm text-zinc-600">
              {t.rich("dudas", {
                correo: (trozo) => (
                  <a href="mailto:info@apoyaclub.com" className="font-medium text-teal-700 hover:underline">
                    {trozo}
                  </a>
                ),
              })}
            </p>
          </section>
        </div>
      </main>

      <EntradaAlBajar />
    </div>
  );
}
