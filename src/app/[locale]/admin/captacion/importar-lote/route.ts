import { NextResponse } from "next/server";
import { accesoAdminDeLaAccion } from "@/lib/acceso-admin-servidor";
import { nombreParaComparar } from "@/lib/buscar-empresas";
import { PROVINCIAS_ESPANA } from "@/lib/captacion";
import { FEDERACIONES_BALONMANO, federacionPorId, nombreBonito, provinciaDelAmbito } from "@/lib/federaciones-balonmano";
import { avisarDeFallo } from "@/lib/monitoring";
import { createAdminClient } from "@/lib/supabase/admin";

/**
 * La primera importación (12/12/2026) guardó algunas provincias como las
 * llama la federación («GRAN CANARIA», «VIZCAINA»): se pasan al nombre de
 * la provincia. Solo toca filas importadas de una federación.
 */
async function corregirProvincias(admin: ReturnType<typeof createAdminClient>) {
  const validas = new Set<string>(PROVINCIAS_ESPANA);
  const { data } = await admin
    .from("admin_club_leads")
    .select("id, federation, province")
    .eq("source", "federacion")
    .not("province", "is", null)
    .limit(10000)
    .returns<{ id: string; federation: string | null; province: string }[]>();
  const cambios = new Map<string, string[]>();
  for (const fila of data ?? []) {
    if (validas.has(fila.province)) continue;
    const federacion = FEDERACIONES_BALONMANO.find((f) => f.nombre === fila.federation);
    const buena = federacion ? provinciaDelAmbito(federacion.id, fila.province) : null;
    if (buena && buena !== fila.province && validas.has(buena)) cambios.set(buena, [...(cambios.get(buena) ?? []), fila.id]);
  }
  for (const [provincia, ids] of cambios) {
    await admin.from("admin_club_leads").update({ province: provincia }).in("id", ids);
  }
}

type ClubDelLote = { federacion: number; id: string; nombre: string; provincia: string | null };

/**
 * Recibe la lista de clubes federados de balonmano leída desde el
 * navegador del administrador (la web de resultados no deja entrar al
 * servidor) y la mete en la captación sin repetir: ni el mismo número de
 * club de la federación ni el mismo nombre. Solo nombre, federación y
 * provincia; lo demás se completa después.
 */
export async function POST(request: Request) {
  const acceso = await accesoAdminDeLaAccion();
  if (acceso?.tipo !== "admin") {
    return NextResponse.json({ error: "Tu sesión ha caducado. Vuelve a entrar." }, { status: 401 });
  }
  const cuerpo = (await request.json().catch(() => null)) as { clubes?: unknown } | null;
  if (!Array.isArray(cuerpo?.clubes) || cuerpo.clubes.length === 0 || cuerpo.clubes.length > 5000) {
    return NextResponse.json({ error: "Lista vacía o demasiado larga." }, { status: 400 });
  }

  const clubes: ClubDelLote[] = (cuerpo.clubes as Record<string, unknown>[])
    .map((c) => ({
      federacion: Number(c.federacion),
      id: String(c.id ?? "").trim(),
      nombre: String(c.nombre ?? "").trim(),
      provincia: typeof c.provincia === "string" ? c.provincia : null,
    }))
    .filter((c) => federacionPorId(c.federacion) && /^\d{1,9}$/.test(c.id) && c.nombre.length > 0);

  const admin = createAdminClient();
  await corregirProvincias(admin);
  const { data: actuales } = await admin
    .from("admin_club_leads")
    .select("name, federation_club_id")
    .limit(10000)
    .returns<{ name: string; federation_club_id: string | null }[]>();
  const ids = new Set((actuales ?? []).map((a) => a.federation_club_id).filter(Boolean));
  const nombres = new Set((actuales ?? []).map((a) => nombreParaComparar(a.name)));

  const filas = [];
  for (const c of clubes) {
    const nombre = nombreBonito(c.nombre).slice(0, 160);
    const clave = nombreParaComparar(nombre);
    if (ids.has(c.id) || nombres.has(clave)) continue;
    ids.add(c.id);
    nombres.add(clave);
    filas.push({
      name: nombre,
      sport: "balonmano",
      federation: federacionPorId(c.federacion)!.nombre,
      federation_club_id: c.id,
      province: provinciaDelAmbito(c.federacion, c.provincia),
      source: "federacion",
    });
  }

  for (let i = 0; i < filas.length; i += 500) {
    const { error } = await admin.from("admin_club_leads").insert(filas.slice(i, i + 500));
    if (error) {
      avisarDeFallo("captacion", "No se ha podido importar el lote de clubes federados", error);
      return NextResponse.json({ error: "No se ha podido guardar.", anadidos: i }, { status: 500 });
    }
  }
  return NextResponse.json({ recibidos: clubes.length, anadidos: filas.length });
}
