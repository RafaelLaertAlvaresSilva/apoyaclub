import { getTranslations } from "next-intl/server";

/**
 * El texto de la sección del vídeo de presentación de la portada.
 *
 * El vídeo antes iba arriba, al lado del titular (ver
 * `MaquetaDelProducto`). Rafael quiso no quitarlo, porque cuenta en medio
 * minuto lo primero que hay que saber, pero sí bajarlo a su propia
 * sección: aquí se ve como lo que es, una explicación para quien quiere
 * saber más, y no como un anuncio.
 *
 * El reproductor lo pone la propia portada (`page.tsx`), al lado de este
 * texto, igual que en Para clubes y Para empresas.
 */
export async function TextoDelVideo() {
  const t = await getTranslations("home.presentacionEnVideo");
  const puntos = t.raw("puntos") as string[];

  return (
    <div className="text-center lg:text-left">
      <p className="text-xs font-bold uppercase tracking-wider text-accion-tinta">{t("eyebrow")}</p>
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-titular sm:text-4xl">{t("titulo")}</h2>
      <p className="mx-auto mt-4 max-w-xl leading-relaxed text-zinc-600 lg:mx-0">{t("texto")}</p>
      <ul className="mx-auto mt-6 flex max-w-md flex-col gap-3 text-left lg:mx-0">
        {puntos.map((punto) => (
          <li key={punto} className="flex items-start gap-3 text-zinc-700">
            <span
              aria-hidden="true"
              className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-lg bg-brand-teal-light text-sm font-bold text-accion-tinta"
            >
              ✓
            </span>
            <span className="leading-relaxed">{punto}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
