import { NextResponse } from "next/server";
import { accesoAdminDeLaAccion } from "@/lib/acceso-admin-servidor";
import { hayModoDePrueba } from "@/lib/buscar-empresas";
import { PROVINCIAS_ESPANA, ciudadNormal, consultaDeClubes, nombreDelDeporte, provinciaNormal } from "@/lib/captacion";
import { buscarClubesEnGoogle, type ClubDeGoogle } from "@/lib/google-places";
import { avisarDeFallo } from "@/lib/monitoring";
import { createAdminClient } from "@/lib/supabase/admin";

/** Clubes de prueba (sin clave de Google, fuera de producción). Nombres inventados. */
function clubesDePrueba(deporte: string, ciudad: string, provincia: string): ClubDeGoogle[] {
  const nombre = nombreDelDeporte(deporte) ?? "Deportivo";
  return Array.from({ length: 6 }, (_, i) => ({
    googleId: `prueba-${deporte}-${ciudad}-${i}`,
    nombre: `Club ${nombre} de ejemplo ${i + 1}`,
    direccion: `C/ del Deporte, ${10 + i * 3}, ${ciudad || provincia}`,
    ciudad: ciudad || provincia,
    provincia,
    telefono: i % 2 === 0 ? `6${String(10 + i)} 000 0${i}${i}` : `965 000 0${i}${i}`,
    web: i % 3 === 0 ? null : `https://club-ejemplo-${i}.es`,
    enlaceMapa: null,
  }));
}

/**
 * Busca clubes en Google para la captación (migración 0065). Recibe
 * `{ deporte, provincia, ciudad, pagina? }` y devuelve hasta 20 clubes y
 * el código de la página siguiente. Nada se guarda hasta que Rafael pulsa
 * «Apuntar».
 */
export async function POST(request: Request) {
  const acceso = await accesoAdminDeLaAccion();
  if (acceso?.tipo !== "admin") {
    return NextResponse.json({ error: "Tu sesión ha caducado. Vuelve a entrar." }, { status: 401 });
  }

  const cuerpo = (await request.json().catch(() => null)) as {
    deporte?: unknown;
    provincia?: unknown;
    ciudad?: unknown;
    pagina?: unknown;
  } | null;
  const deporte = typeof cuerpo?.deporte === "string" ? cuerpo.deporte : "todos";
  const provincia =
    typeof cuerpo?.provincia === "string" && (PROVINCIAS_ESPANA as readonly string[]).includes(cuerpo.provincia)
      ? cuerpo.provincia
      : "";
  const ciudad = typeof cuerpo?.ciudad === "string" ? cuerpo.ciudad.trim().slice(0, 80) : "";
  const pagina = typeof cuerpo?.pagina === "string" ? cuerpo.pagina.slice(0, 2000) : null;

  const consulta = consultaDeClubes({ deporte, provincia: provincia || null, ciudad: ciudad || null });
  if (!consulta) {
    return NextResponse.json({ error: "Elige una provincia o escribe una ciudad." }, { status: 400 });
  }

  const clave = process.env.GOOGLE_PLACES_API_KEY;
  if (!clave) {
    if (hayModoDePrueba()) {
      return NextResponse.json({ consulta, clubes: clubesDePrueba(deporte, ciudad, provincia), siguiente: null, prueba: true });
    }
    return NextResponse.json({ error: "La búsqueda en Google no está activada." }, { status: 503 });
  }

  try {
    const admin = createAdminClient();
    const [resultado] = await Promise.all([
      buscarClubesEnGoogle({ clave, consulta, pagina }),
      admin.from("admin_club_searches").insert({ query: consulta }),
    ]);
    // Una ciudad, un nombre: «Alacant» y «Alicante» son la misma.
    const clubes = resultado.clubes.map((club) => ({
      ...club,
      ciudad: ciudadNormal(club.ciudad),
      provincia: provinciaNormal(club.provincia),
    }));
    return NextResponse.json({ consulta, clubes, siguiente: resultado.siguiente });
  } catch (error) {
    avisarDeFallo("captacion", "Falló la búsqueda de clubes en Google", error);
    return NextResponse.json({ error: "Google no ha respondido. Inténtalo en un momento." }, { status: 502 });
  }
}
