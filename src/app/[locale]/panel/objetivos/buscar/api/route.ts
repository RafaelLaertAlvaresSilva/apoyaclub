import { NextResponse } from "next/server";
import { getTranslations } from "next-intl/server";
import {
  BUSQUEDAS_AL_MES,
  MAXIMO_TIPOS_POR_BUSQUEDA,
  busquedasQueQuedan,
  esTipoDeNegocio,
  hayModoDePrueba,
  inicioDelMes,
  negociosDePrueba,
  ordenarNegocios,
  type ResultadoPorTipo,
  type TipoDeNegocio,
} from "@/lib/buscar-empresas";
import { buscarEnGooglePlaces } from "@/lib/google-places";
import { avisarDeFallo } from "@/lib/monitoring";
import { createClient } from "@/lib/supabase/server";
import type { Role } from "@/lib/types";

type ParametrosRuta = { params: Promise<{ locale: string }> };

const IDIOMA: Record<string, { idioma: string; region: string }> = {
  es: { idioma: "es", region: "ES" },
  pt: { idioma: "pt-PT", region: "PT" },
  br: { idioma: "pt-BR", region: "BR" },
  en: { idioma: "en", region: "ES" },
};

/**
 * Busca negocios cerca del club (ver `lib/buscar-empresas.ts`). Recibe
 * `{ tipos: [...] }` y devuelve los negocios de cada tipo, ya ordenados.
 * Apunta cada consulta en `club_company_searches` para el tope mensual;
 * los resultados no se guardan.
 */
export async function POST(request: Request, { params }: ParametrosRuta) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "panel.buscarEmpresas" });
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || (user.app_metadata?.role as Role | undefined) !== "club") {
    return NextResponse.json({ error: t("errores.sesion") }, { status: 401 });
  }

  const cuerpo = (await request.json().catch(() => null)) as { tipos?: unknown } | null;
  const tipos = Array.isArray(cuerpo?.tipos)
    ? [...new Set(cuerpo.tipos.filter(esTipoDeNegocio))].slice(0, MAXIMO_TIPOS_POR_BUSQUEDA)
    : [];
  if (tipos.length === 0) {
    return NextResponse.json({ error: t("errores.sinTipos") }, { status: 400 });
  }

  const clave = process.env.GOOGLE_PLACES_API_KEY;
  const prueba = hayModoDePrueba();
  if (!clave && !prueba) {
    return NextResponse.json({ error: t("errores.noActivado") }, { status: 503 });
  }

  // El tope del mes.
  const { count } = await supabase
    .from("club_company_searches")
    .select("id", { count: "exact", head: true })
    .eq("club_id", user.id)
    .gte("created_at", inicioDelMes());
  const quedan = busquedasQueQuedan(count ?? 0);
  if (!prueba && quedan < tipos.length) {
    return NextResponse.json(
      { error: t("errores.tope", { maximo: BUSQUEDAS_AL_MES, quedan }), quedan },
      { status: 429 },
    );
  }

  const nombreDe = (tipo: TipoDeNegocio) => t(`tipos.${tipo}.nombre`);

  if (prueba || !clave) {
    const resultados: ResultadoPorTipo[] = tipos.map((tipo) => ({
      tipo,
      negocios: ordenarNegocios(negociosDePrueba(tipo, nombreDe(tipo))),
    }));
    return NextResponse.json({ resultados, quedan, prueba: true });
  }

  const { data: club } = await supabase
    .from("clubs")
    .select("city, latitude, longitude")
    .eq("id", user.id)
    .maybeSingle<{ city: string | null; latitude: number | null; longitude: number | null }>();
  const coordenadas =
    typeof club?.latitude === "number" && typeof club?.longitude === "number"
      ? { lat: club.latitude, lng: club.longitude }
      : null;
  if (!coordenadas && !club?.city) {
    return NextResponse.json({ error: t("errores.sinCiudad") }, { status: 400 });
  }
  const { idioma, region } = IDIOMA[locale] ?? IDIOMA.es;

  try {
    const resultados: ResultadoPorTipo[] = await Promise.all(
      tipos.map(async (tipo) => ({
        tipo,
        negocios: ordenarNegocios(
          await buscarEnGooglePlaces({
            clave,
            consulta: t(`tipos.${tipo}.consulta`),
            ciudad: club?.city ?? null,
            club: coordenadas,
            idioma,
            region,
          }),
        ),
      })),
    );
    await supabase.from("club_company_searches").insert(tipos.map((tipo) => ({ club_id: user.id, tipo })));
    return NextResponse.json({ resultados, quedan: quedan - tipos.length, prueba: false });
  } catch (error) {
    avisarDeFallo("prospectos", "Fallo al buscar en Google Places", error);
    return NextResponse.json({ error: t("errores.google") }, { status: 502 });
  }
}
