import { createAdminClient } from "@/lib/supabase/admin";
import {
  federacionDeLaCuenta,
  filaAFederacion,
  normalizarCodigoFederacion,
  porcentajeDeLaFederacion,
  type Federacion,
  type FilaFederacion,
} from "@/lib/federaciones";

type ClienteAdmin = ReturnType<typeof createAdminClient>;

const COLUMNAS = "codigo, nombre, deporte, pais, activa, porcentaje_base, porcentaje_alto, clubes_para_el_alto";

/**
 * La federación activa con ese código, o null. Si la tabla todavía no
 * existe (la migración 0069 sin ejecutar) o falla la consulta, null: el
 * registro sigue como siempre, sin código.
 */
export async function buscarFederacionActiva(admin: ClienteAdmin, valor: unknown): Promise<Federacion | null> {
  const codigo = normalizarCodigoFederacion(valor);
  if (!codigo) return null;
  try {
    const { data, error } = await admin
      .from("federaciones")
      .select(COLUMNAS)
      .eq("codigo", codigo)
      .eq("activa", true)
      .maybeSingle<FilaFederacion>();
    return error || !data ? null : filaAFederacion(data);
  } catch {
    return null;
  }
}

/** La federación con ese código, activa o no (para el panel del club y el del administrador). */
export async function buscarFederacion(admin: ClienteAdmin, codigo: string): Promise<Federacion | null> {
  try {
    const { data, error } = await admin.from("federaciones").select(COLUMNAS).eq("codigo", codigo).maybeSingle<FilaFederacion>();
    return error || !data ? null : filaAFederacion(data);
  } catch {
    return null;
  }
}

/** Si hay alguna federación activa. Sin ninguna, el registro no enseña la casilla del código. */
export async function hayFederacionesActivas(): Promise<boolean> {
  try {
    const { count, error } = await createAdminClient()
      .from("federaciones")
      .select("codigo", { count: "exact", head: true })
      .eq("activa", true);
    return !error && (count ?? 0) > 0;
  } catch {
    return false;
  }
}

/** Todas las federaciones, activas primero. Vacío si la tabla no existe. */
export async function listarFederaciones(admin: ClienteAdmin): Promise<Federacion[]> {
  try {
    const { data, error } = await admin
      .from("federaciones")
      .select(COLUMNAS)
      .order("activa", { ascending: false })
      .order("nombre")
      .returns<FilaFederacion[]>();
    return error || !data ? [] : data.map(filaAFederacion);
  } catch {
    return [];
  }
}

/**
 * El % que se lleva la federación de cada club que entró con su código,
 * según cuántos de sus clubes pagan hoy (10 %, o 15 % desde 20). Para
 * restarlo antes de la comisión del representante. Vacío si no hay
 * ninguno.
 */
export async function porcentajesDeFederacionPorClub(
  admin: ClienteAdmin,
  clubes: { id: string; appMetadata: Record<string, unknown> }[],
): Promise<Map<string, number>> {
  const resultado = new Map<string, number>();
  const conCodigo = clubes
    .map((club) => ({ id: club.id, codigo: federacionDeLaCuenta(club.appMetadata) }))
    .filter((club): club is { id: string; codigo: string } => club.codigo !== null);
  if (conCodigo.length === 0) return resultado;

  const federaciones = new Map((await listarFederaciones(admin)).map((federacion) => [federacion.codigo, federacion]));
  const { data: filas } = await admin
    .from("clubs")
    .select("id, subscription_status, admin_test_mode")
    .in(
      "id",
      conCodigo.map((club) => club.id),
    )
    .returns<{ id: string; subscription_status: string | null; admin_test_mode: boolean | null }[]>();
  const dePago = new Set(
    (filas ?? []).filter((fila) => fila.subscription_status === "active" && !fila.admin_test_mode).map((fila) => fila.id),
  );

  const pagandoPorFederacion = new Map<string, number>();
  for (const club of conCodigo) {
    if (dePago.has(club.id)) pagandoPorFederacion.set(club.codigo, (pagandoPorFederacion.get(club.codigo) ?? 0) + 1);
  }
  for (const club of conCodigo) {
    const federacion = federaciones.get(club.codigo);
    if (!federacion) continue;
    resultado.set(club.id, porcentajeDeLaFederacion(pagandoPorFederacion.get(club.codigo) ?? 0, federacion));
  }
  return resultado;
}
