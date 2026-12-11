import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

/**
 * "¿Sin tiempo? Con 10 minutos basta" (Rafael, 11/12/2026).
 *
 * La objeción que más se oye en un club de base es que no hay nadie
 * con tiempo para esto. Esta sección la contesta con lo que la
 * plataforma ya hace de verdad: el modo rápido del asistente, las
 * oportunidades que propone sola y el botón de WhatsApp de «A quién
 * escribir». Nada de promesas: si alguna de las tres deja de existir,
 * se quita de aquí.
 *
 * Diseño a partir de la maqueta que mandó Rafael: titular grande a la
 * izquierda; a la derecha, un portátil con una página de club de verdad
 * (la captura de /ejemplo/voleibol) y un cronómetro de 10 minutos
 * dibujado aquí mismo, sobre una foto de estadio desenfocada.
 *
 * Sale en /para-clubes (a lo ancho, con botón) y en /6mesesgratis
 * (`dentro`, sin botón: esa página ya tiene el suyo justo debajo).
 */
export async function SeccionSinTiempo({ dentro = false }: { dentro?: boolean }) {
  const t = await getTranslations("home.sinTiempo");
  const puntos = [
    { clave: "minutos", icono: ICONOS.reloj },
    { clave: "oportunidades", icono: ICONOS.chispa },
    { clave: "whatsapp", icono: ICONOS.mensaje },
  ] as const;

  // "10 minutos" va en verde dentro del titular.
  const titulo = t("titulo");
  const resalta = t("resalta");
  const corte = titulo.indexOf(resalta);
  const antes = corte >= 0 ? titulo.slice(0, corte) : titulo;
  const despues = corte >= 0 ? titulo.slice(corte + resalta.length) : "";

  return (
    <section
      id={dentro ? undefined : "sin-tiempo"}
      className={`relative isolate overflow-hidden ${
        dentro ? "rounded-3xl px-5 py-10 sm:px-10" : "scroll-mt-32 px-4 py-16 sm:px-6 sm:py-24"
      } bg-gradient-to-b from-white via-white to-teal-50/60`}
    >
      {/* El estadio desenfocado y la curva verde, solo detrás del dibujo. */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[58%] lg:block">
        <Image
          src="/fondo-hero.webp"
          alt=""
          fill
          sizes="60vw"
          className="object-cover opacity-45 blur-[3px] [mask-image:linear-gradient(to_right,transparent,black_45%)]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-white" />
      </div>
      <svg aria-hidden viewBox="0 0 600 600" preserveAspectRatio="none" className="pointer-events-none absolute -right-10 top-0 -z-10 hidden h-full w-[42%] text-brand-teal/25 lg:block">
        <path d="M600 0C470 120 420 300 520 600H600Z" fill="currentColor" />
        <path d="M560 0C430 150 400 330 470 600" fill="none" stroke="currentColor" strokeWidth="10" />
      </svg>

      <div className={dentro ? "" : "mx-auto max-w-6xl"}>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <p className="inline-block rounded-full bg-brand-teal-dark px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-sobre-color">
              {t("etiqueta")}
            </p>
            <h2 className={`mt-5 font-extrabold leading-[1.05] tracking-tight text-titular ${dentro ? "text-3xl sm:text-4xl xl:text-5xl" : "text-4xl sm:text-5xl lg:text-6xl"}`}>
              {antes}
              {corte >= 0 && <span className="text-brand-teal-dark">{resalta}</span>}
              {despues}
            </h2>
            <svg aria-hidden viewBox="0 0 260 16" className="mt-4 h-3 w-48 text-brand-teal sm:w-64">
              <path d="M3 12C80 2 170 2 257 8" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
            </svg>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-zinc-600">{t("texto")}</p>
          </div>

          <CronometroYPortatil alt={t("alt")} rotulo={t("reloj")} />
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {puntos.map((punto) => (
            <li
              key={punto.clave}
              className="flex flex-col rounded-2xl border border-zinc-100 border-b-4 border-b-brand-teal bg-white p-6 shadow-lg shadow-zinc-200/60"
            >
              <div className="flex items-center gap-4">
                <span className="flex size-14 flex-none items-center justify-center rounded-2xl bg-teal-50 text-brand-teal-dark ring-1 ring-teal-100">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    {punto.icono}
                  </svg>
                </span>
                <span className="text-xs font-extrabold uppercase tracking-wider text-brand-teal-dark">{t(`${punto.clave}.dato`)}</span>
              </div>
              <h3 className="mt-5 text-xl font-extrabold leading-snug text-titular">{t(`${punto.clave}.titulo`)}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-zinc-600">{t(`${punto.clave}.texto`)}</p>
            </li>
          ))}
        </ul>

        {!dentro && (
          <div className="mt-12 flex justify-center">
            <Link
              href="/6mesesgratis"
              className="inline-flex items-center gap-3 rounded-full bg-brand-teal-dark px-10 py-4 text-lg font-bold text-sobre-color shadow-xl shadow-brand-teal/30 transition hover:bg-brand-navy"
            >
              {t("boton")}
              <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * El portátil con una página de club de verdad y, encima, el cronómetro
 * con los 10 minutos marcados en verde. El cronómetro se dibuja aquí
 * (SVG), así se ve nítido en cualquier pantalla.
 */
function CronometroYPortatil({ alt, rotulo }: { alt: string; rotulo: string }) {
  // Las rayas de la esfera: 60, las de cada 5 más largas.
  const rayas = Array.from({ length: 60 }, (_, i) => {
    const angulo = (i * 6 * Math.PI) / 180;
    const largo = i % 5 === 0 ? 14 : 7;
    const r1 = 120;
    const r2 = r1 - largo;
    return (
      <line
        key={i}
        x1={150 + r1 * Math.sin(angulo)}
        y1={170 - r1 * Math.cos(angulo)}
        x2={150 + r2 * Math.sin(angulo)}
        y2={170 - r2 * Math.cos(angulo)}
        stroke="#0b2238"
        strokeWidth={i % 5 === 0 ? 3 : 1.5}
        strokeLinecap="round"
      />
    );
  });
  // El sector de 10 minutos (60°), desde las 12.
  const fin = (60 * Math.PI) / 180;
  const sector = `M150 170 L150 64 A106 106 0 0 1 ${150 + 106 * Math.sin(fin)} ${170 - 106 * Math.cos(fin)} Z`;

  return (
    <figure className="relative mx-auto w-full max-w-xl pb-6 pt-16 sm:pt-20" role="img" aria-label={alt}>
      {/* El portátil */}
      <div className="relative z-10 w-[82%]">
        <div className="rounded-2xl bg-brand-navy p-2 pb-2.5 shadow-2xl shadow-brand-navy/35">
          <div className="overflow-hidden rounded-lg bg-white">
            <Image
              src="/heroe/voleibol-ordenador.webp"
              alt=""
              width={1280}
              height={720}
              sizes="(min-width: 1024px) 460px, 80vw"
              className="block h-auto w-full"
            />
          </div>
        </div>
        <div className="mx-auto h-3 w-[106%] -translate-x-[3%] rounded-b-2xl bg-gradient-to-b from-zinc-300 to-zinc-400 shadow-lg" />
      </div>

      {/* El cronómetro */}
      <svg viewBox="0 0 300 310" className="absolute -top-2 right-0 z-20 w-[52%] drop-shadow-2xl sm:-top-4" aria-hidden>
        <defs>
          <linearGradient id="caja-crono" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f4f6f8" />
            <stop offset="0.5" stopColor="#b9c2cc" />
            <stop offset="1" stopColor="#eef1f4" />
          </linearGradient>
        </defs>
        {/* Corona y anilla */}
        <rect x="134" y="14" width="32" height="26" rx="5" fill="url(#caja-crono)" stroke="#8a96a3" strokeWidth="2" />
        <circle cx="150" cy="10" r="12" fill="none" stroke="#8a96a3" strokeWidth="5" />
        <rect x="232" y="54" width="22" height="16" rx="4" transform="rotate(45 243 62)" fill="url(#caja-crono)" stroke="#8a96a3" strokeWidth="2" />
        {/* Caja y esfera */}
        <circle cx="150" cy="170" r="138" fill="url(#caja-crono)" stroke="#8a96a3" strokeWidth="2" />
        <circle cx="150" cy="170" r="126" fill="#ffffff" />
        <path d={sector} fill="#14b8a6" opacity="0.9" />
        {rayas}
        <text x="150" y="190" textAnchor="middle" fontSize="78" fontWeight="900" fill="#0b2238" fontFamily="inherit">
          10
        </text>
        <text x="150" y="226" textAnchor="middle" fontSize="22" fontWeight="900" fill="#0b2238" letterSpacing="2" fontFamily="inherit">
          {rotulo}
        </text>
        {/* Las rayitas de "va rápido" */}
        <g stroke="#0b2238" strokeWidth="6" strokeLinecap="round">
          <path d="M268 30l14-14" />
          <path d="M282 58l16-6" />
          <path d="M250 14l4-14" />
        </g>
      </svg>
    </figure>
  );
}

const ICONOS = {
  reloj: (
    <>
      <circle cx="12" cy="13" r="8" />
      <path d="M12 9v4l2.5 2.5" />
      <path d="M9 2h6" />
    </>
  ),
  chispa: (
    <>
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z" />
      <path d="M19 17l.8 2.2L22 20l-2.2.8L19 23l-.8-2.2L16 20l2.2-.8Z" />
    </>
  ),
  mensaje: <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />,
};
