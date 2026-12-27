import { useTranslations } from "next-intl";
import { BotonEnviar } from "@/components/BotonEnviar";
import { useIntlLocale } from "@/i18n/use-intl-locale";
import { DESCUENTO_FEDERADO, precioFederadoFormateado } from "@/lib/federaciones";
import { PLANES_EN_ORDEN, llevaIva, precioFormateado, type Moneda } from "@/lib/planes";
import { iniciarSuscripcion } from "../actions";

/**
 * Los tres planes, uno al lado del otro (migración 0021).
 *
 * El orden no es por precio sino por lo que interesa que elija el club:
 * fundador primero mientras queden plazas (porque tiene fecha de
 * caducidad y eso es lo que hace decidir hoy), temporada destacado, y el
 * mensual al final como referencia cara que hace que los otros dos
 * parezcan lo que son.
 */
export function SelectorDePlan({
  moneda = "EUR",
  plazasFundadorLibres,
  textoBoton,
  federacion = null,
}: {
  /** La del país del club: Brasil paga en reales y sin IVA. */
  moneda?: Moneda;
  plazasFundadorLibres: number;
  textoBoton: string;
  /**
   * La federación del club, si se registró con su código (migración
   * 0069): se le ofrece el anual a su precio (20 % menos en euros, 25 %
   * en reales, de por vida) y
   * no el de Fundador, que costaría lo mismo y gastaría una plaza.
   */
  federacion?: { nombre: string } | null;
}) {
  const t = useTranslations("panel.suscripcion.selector");
  const tPlanes = useTranslations("home.planes");
  const tHome = useTranslations("home");
  const textos = moneda === "BRL" ? "planesBrl" : "planes";
  const intlLocale = useIntlLocale();
  const planes = PLANES_EN_ORDEN.filter((plan) =>
    federacion ? !plan.limitado : !plan.limitado || plazasFundadorLibres > 0,
  );
  const conPrecioFederado = (plan: (typeof PLANES_EN_ORDEN)[number]) =>
    federacion !== null && plan.intervalo === "anio";
  // Mientras queden plazas de fundador, el recomendado es el fundador:
  // es el más barato, y recomendar el de temporada al lado parecía
  // aconsejar pagar más. Sin plazas, vuelve a ser el de temporada.
  const esRecomendado = (plan: (typeof PLANES_EN_ORDEN)[number]) =>
    federacion ? plan.destacado === true : plazasFundadorLibres > 0 ? plan.limitado === true : plan.destacado === true;

  return (
    <div>
      <div className="grid gap-4 md:grid-cols-3">
        {planes.map((plan) => (
          <form
            key={plan.id}
            action={iniciarSuscripcion}
            className={`flex flex-col rounded-xl border bg-white p-5 ${
              esRecomendado(plan) ? "border-2 border-teal-600" : "border-zinc-200"
            }`}
          >
            <input type="hidden" name="plan" value={plan.id} />

            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-sm font-semibold text-zinc-900">{tHome(`${textos}.${plan.id}.nombre`)}</h3>
              {esRecomendado(plan) && (
                <span className="rounded-full bg-teal-50 px-2 py-0.5 text-xs font-medium text-teal-700">
                  {t("recomendado")}
                </span>
              )}
              {plan.limitado && (
                <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700">
                  {t("quedan", { n: plazasFundadorLibres })}
                </span>
              )}
            </div>

            <p className="mt-3 text-3xl font-semibold tabular-nums text-zinc-900">
              {conPrecioFederado(plan) ? precioFederadoFormateado(intlLocale, moneda) : precioFormateado(plan, intlLocale, moneda)}
            </p>
            <p className="text-sm text-zinc-500">
              {llevaIva(moneda)
                ? t("ivaIncluido", { periodo: tPlanes(plan.intervalo === "mes" ? "alMes" : "alAnio") })
                : tPlanes(plan.intervalo === "mes" ? "alMes" : "alAnio")}
            </p>

            <p className="mt-3 text-sm font-medium text-zinc-700">
              {conPrecioFederado(plan) && federacion
                ? t("precioFederacion", { federacion: federacion.nombre, descuento: DESCUENTO_FEDERADO[moneda] })
                : tHome(`${textos}.${plan.id}.reclamo`)}
            </p>
            <p className="mt-1 flex-1 text-sm text-zinc-500">{tHome(`${textos}.${plan.id}.detalle`)}</p>

            <div className="mt-5">
              <BotonEnviar>{textoBoton}</BotonEnviar>
            </div>
          </form>
        ))}
      </div>

      <p className="mt-4 text-sm text-zinc-500">
        {t.rich("empiezas", {
          fuerte: (trozo) => <strong className="font-medium text-zinc-700">{trozo}</strong>,
        })}
      </p>
    </div>
  );
}
