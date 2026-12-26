import type { SupabaseClient } from "@supabase/supabase-js";
import type { Pais } from "@/lib/paises";

/**
 * El programa piloto de la campaña de Instagram (migración 0057): los
 * clubes que se registran desde apoyaclub.com/6mesesgratis tienen 6 meses de
 * prueba gratis en vez de 30 días, mientras queden plazas.
 *
 * Son 20 POR PAÍS (migración 0058): España, Portugal y Brasil tienen
 * cada uno las suyas.
 *
 * Solo ocupan plaza las cuentas con el correo confirmado o registradas
 * en las últimas 48 horas (migración 0068): los registros de prueba sin
 * confirmar la dejan libre a los dos días.
 *
 * Para cambiar el número de plazas basta con tocar esta línea: la
 * página y el registro leen de aquí.
 */
export const PLAZAS_PILOTO = 20;

/**
 * Con más plazas libres que esto, la web dice «Plazas limitadas» sin
 * número; con estas o menos, «Últimas plazas: quedan N». Rafael,
 * 1/12/2026: «Quedan 15 de 20» no metía prisa, y «Últimas plazas» con
 * 15 libres no habría sido verdad.
 */
export const ULTIMAS_PLAZAS = 5;

/**
 * Último día de los 6 meses gratis, por país (Rafael, 10/12/2026: «los 20
 * primeros clubes, hasta el 31 de enero», doble urgencia y sin contador).
 * Es el primer instante en que ya NO vale: el 1 de febrero de 2027 a las
 * 00:00 de Madrid. Portugal y Brasil, de momento, sin fecha.
 */
export const FIN_PILOTO: Partial<Record<Pais, Date>> = {
  ES: new Date("2027-01-31T23:00:00Z"),
};

/** Si la promoción ya ha terminado por fecha en ese país. */
export function pilotoTerminado(pais: Pais, ahora: Date = new Date()): boolean {
  const fin = FIN_PILOTO[pais];
  return fin !== undefined && ahora.getTime() >= fin.getTime();
}

/** Si ya se dice cuántas quedan (son las últimas). */
export function sonLasUltimasPlazas(libres: number): boolean {
  return libres > 0 && libres <= ULTIMAS_PLAZAS;
}

/** Meses gratis del piloto. Tiene que coincidir con la migración 0057. */
export const MESES_PILOTO = 6;

/**
 * Cuántas plazas quedan. Null si no se puede saber (por ejemplo, si la
 * migración 0057 todavía no se ha ejecutado): en ese caso la página no
 * enseña el contador y el registro no marca a nadie como piloto, porque
 * sin la migración la prueba duraría 30 días igualmente.
 */
export async function plazasPilotoLibres(admin: SupabaseClient, pais: Pais = "ES"): Promise<number | null> {
  try {
    // Cada país tiene sus propias plazas (migración 0058). Si esa
    // migración aún no está, se cuentan todas juntas, como antes.
    const porPais = await admin.rpc("plazas_piloto_ocupadas", { p_pais: pais });
    const { data, error } = porPais.error ? await admin.rpc("plazas_piloto_ocupadas") : porPais;
    if (error || typeof data !== "number") return null;
    return Math.max(0, PLAZAS_PILOTO - data);
  } catch {
    return null;
  }
}

/**
 * Las plazas que se pueden ofrecer: las libres, o 0 si la promoción ya ha
 * terminado por fecha. Es lo que usan la web y el registro; el panel de
 * administrador sigue mirando las plazas libres (`plazasPilotoLibres`).
 */
export async function plazasPilotoDisponibles(
  admin: SupabaseClient,
  pais: Pais = "ES",
  ahora: Date = new Date(),
): Promise<number | null> {
  if (pilotoTerminado(pais, ahora)) return 0;
  return plazasPilotoLibres(admin, pais);
}

/** Si la cuenta se apuntó al piloto (lo marca el servidor en `app_metadata`). */
export function esDelPiloto(appMetadata: Record<string, unknown> | null | undefined): boolean {
  return appMetadata?.piloto === true;
}

/**
 * De qué anuncio llega un club: la letra del final del enlace del
 * anuncio (apoyaclub.com/6mesesgratis?a=A). Así se sabe qué anuncio trae
 * registros y no solo clics.
 *
 * Solo se aceptan letras y números, hasta 8, en mayúsculas: lo escribe
 * cualquiera en la barra del navegador, y lo que no tenga esa forma se
 * descarta en vez de guardarse.
 */
export function origenDeCampana(valor: unknown): string | null {
  if (typeof valor !== "string") return null;
  const limpio = valor.trim().toUpperCase();
  return /^[A-Z0-9]{1,8}$/.test(limpio) ? limpio : null;
}
