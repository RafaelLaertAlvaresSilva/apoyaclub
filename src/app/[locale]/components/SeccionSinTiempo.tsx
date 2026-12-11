import { getTranslations } from "next-intl/server";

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
 * Sale en /para-clubes (a lo ancho) y en /6mesesgratis (`dentro`, como
 * una tarjeta más de la página).
 */
export async function SeccionSinTiempo({ dentro = false }: { dentro?: boolean }) {
  const t = await getTranslations("home.sinTiempo");
  const puntos = [
    { clave: "minutos", icono: ICONOS.reloj, fondo: "bg-teal-100", trazo: "text-teal-700" },
    { clave: "oportunidades", icono: ICONOS.chispa, fondo: "bg-amber-100", trazo: "text-amber-700" },
    { clave: "whatsapp", icono: ICONOS.mensaje, fondo: "bg-emerald-100", trazo: "text-emerald-700" },
  ] as const;

  const contenido = (
    <>
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-accion-tinta">{t("etiqueta")}</p>
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-titular sm:text-4xl">{t("titulo")}</h2>
        <p className="mt-3 text-base leading-relaxed text-zinc-600 sm:text-lg">{t("texto")}</p>
      </div>
      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {puntos.map((punto) => (
          <li key={punto.clave} className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <span className={`flex size-12 flex-none items-center justify-center rounded-xl ${punto.fondo} ${punto.trazo}`}>
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  {punto.icono}
                </svg>
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">{t(`${punto.clave}.dato`)}</span>
            </div>
            <h3 className="mt-4 text-lg font-bold text-titular">{t(`${punto.clave}.titulo`)}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-zinc-600">{t(`${punto.clave}.texto`)}</p>
          </li>
        ))}
      </ul>
    </>
  );

  if (dentro) {
    return <section className="rounded-3xl bg-zinc-50 px-5 py-10 sm:px-10">{contenido}</section>;
  }
  return (
    <section id="sin-tiempo" className="scroll-mt-32 bg-white px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">{contenido}</div>
    </section>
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
