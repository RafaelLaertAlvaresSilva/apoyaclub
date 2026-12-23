import { unstable_cache } from "next/cache";
import type { Pais } from "@/lib/paises";
import { createAdminClient } from "@/lib/supabase/admin";

/**
 * Las plazas de fundador que quedan en un país, guardadas un minuto,
 * para las páginas públicas (la portada no puede preguntar a la base de
 * datos en cada visita). Si algo falla, `null`: quien lo use se queda
 * con lo de siempre en vez de inventarse un número.
 */
const plazasDelPais = unstable_cache(
  async (pais: Pais): Promise<number | null> => {
    const admin = createAdminClient();
    const { data, error } = await admin
      .rpc("plazas_fundador_libres", { p_pais: pais })
      .then((respuesta) => (respuesta.error ? admin.rpc("plazas_fundador_libres") : respuesta));
    if (error || typeof data !== "number") return null;
    return data;
  },
  ["plazas-fundador"],
  { revalidate: 60 },
);

export async function plazasFundadorLibres(pais: Pais): Promise<number | null> {
  try {
    return await plazasDelPais(pais);
  } catch {
    return null;
  }
}
