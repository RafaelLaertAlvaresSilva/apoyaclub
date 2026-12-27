import type Stripe from "stripe";
import { obtenerStripe } from "@/lib/stripe/client";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Cobro } from "@/lib/comisiones";
import { fueraDelIvaEspanol } from "@/lib/iva-espana";

type FilaClub = {
  id: string;
  name: string | null;
  stripe_customer_id: string | null;
  province: string | null;
  postal_code: string | null;
};

/**
 * Los cobros de Stripe de unos clubes, con lo que Stripe se quedó de
 * cada uno. Ver `lib/comisiones.ts` para las cuentas.
 *
 * Se piden los cargos de cada cliente con su movimiento de saldo
 * (`balance_transaction`), que es donde Stripe apunta su comisión real
 * y el importe ya pasado a euros si el club pagó en otra moneda.
 */
export async function cobrosDeClubes(
  idsClubes: string[],
  {
    enMonedaDelCobro = false,
    porcentajeFederacion,
  }: {
    /**
     * En la moneda en que pagó el club, no en euros. Para el
     * representante de Brasil (pedido por Rafael el 8-11-2026): su
     * contrato dice que la comisión se calcula y se paga en reales, así
     * que la ve en reales, con la comisión de Stripe pasada a reales al
     * mismo cambio que usó Stripe.
     */
    enMonedaDelCobro?: boolean;
    /** El % de la federación de cada club que entró con su código (migración 0069). */
    porcentajeFederacion?: Map<string, number>;
  } = {},
): Promise<Cobro[]> {
  if (idsClubes.length === 0) return [];

  const admin = createAdminClient();
  const { data: filas } = await admin
    .from("clubs")
    .select("id, name, stripe_customer_id, province, postal_code")
    .in("id", idsClubes)
    .returns<FilaClub[]>();

  const conCliente = (filas ?? []).filter((fila) => fila.stripe_customer_id);
  if (conCliente.length === 0) return [];

  const stripe = obtenerStripe();
  const cobros: Cobro[] = [];

  for (const fila of conCliente) {
    const cargos = stripe.charges.list({
      customer: fila.stripe_customer_id!,
      limit: 100,
      expand: ["data.balance_transaction"],
    });

    for await (const cargo of cargos) {
      if (cargo.status !== "succeeded" || !cargo.paid) continue;

      const movimiento =
        cargo.balance_transaction && typeof cargo.balance_transaction === "object"
          ? (cargo.balance_transaction as Stripe.BalanceTransaction)
          : null;

      // En euros, que es en lo que se liquida. Si el club pagó en otra
      // moneda, el movimiento ya trae el importe convertido; la parte
      // devuelta se descuenta en la misma proporción.
      const proporcionCobrada = cargo.amount > 0 ? (cargo.amount - cargo.amount_refunded) / cargo.amount : 0;
      const cambio = movimiento?.exchange_rate ?? null;
      const importe = enMonedaDelCobro || !movimiento ? cargo.amount : movimiento.amount;
      // `exchange_rate` es cuántos euros vale cada real: para pasar la
      // comisión de Stripe (en euros) a reales, se divide.
      const comisionStripe = !movimiento
        ? 0
        : enMonedaDelCobro && cambio
          ? Math.round(movimiento.fee / cambio)
          : movimiento.fee;

      cobros.push({
        id: cargo.id,
        clubId: fila.id,
        clubNombre: fila.name || "(club sin nombre)",
        fecha: new Date(cargo.created * 1000).toISOString(),
        cobradoCentimos: Math.round(importe * proporcionCobrada),
        stripeCentimos: comisionStripe,
        // Los planes en reales (Brasil) no llevan IVA, ni los clubes de
        // Canarias, Ceuta o Melilla (`lib/iva-espana.ts`).
        conIva: cargo.currency !== "brl" && !fueraDelIvaEspanol({ province: fila.province, postalCode: fila.postal_code }),
        porcentajeFederacion: porcentajeFederacion?.get(fila.id) ?? 0,
      });
    }
  }

  return cobros;
}
