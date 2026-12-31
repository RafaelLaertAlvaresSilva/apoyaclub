import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { LANG_HTML } from "@/config/locales";
import { SITE_URL } from "@/lib/site";
import { createPublicClient } from "@/lib/supabase/public";
import { clubesParaPatrocinar, combinaciones, delPais } from "@/lib/patrocinar";
import { paisDeBusquedaDelIdioma } from "@/lib/search-types";
import { IDIOMAS_DE_GUIAS, guiasDe } from "@/lib/guias";

/**
 * Mapa del sitio (Fase 15). Hasta ahora las páginas de club tenían
 * metadatos y Open Graph, pero nada le decía a Google que existieran:
 * el argumento de venta del producto es que la página del club se
 * encuentre, así que el sitemap es parte del producto, no un extra.
 *
 * Se listan solo las rutas públicas. Las zonas privadas (/panel,
 * /empresa, /admin) y los enlaces de dossier quedan fuera aquí y
 * bloqueados en `robots.ts`.
 *
 * Los clubes salen de la vista `club_public_profiles`, que ya filtra
 * por suscripción activa o en prueba y excluye los suspendidos: un club
 * que deja de pagar desaparece del sitemap solo.
 */

export const revalidate = 3600;

const RUTAS_ESTATICAS: { ruta: string; prioridad: number; frecuencia: "daily" | "weekly" | "monthly" }[] = [
  { ruta: "", prioridad: 1, frecuencia: "weekly" },
  { ruta: "/para-clubes", prioridad: 0.9, frecuencia: "weekly" },
  { ruta: "/para-empresas", prioridad: 0.9, frecuencia: "weekly" },
  { ruta: "/buscar", prioridad: 0.9, frecuencia: "daily" },
  { ruta: "/servicios", prioridad: 0.8, frecuencia: "daily" },
  { ruta: "/empresas", prioridad: 0.8, frecuencia: "daily" },
  { ruta: "/red-de-empresas", prioridad: 0.6, frecuencia: "weekly" },
  { ruta: "/quienes-somos", prioridad: 0.6, frecuencia: "monthly" },
  // La bifurcación: es la que enlaza la cabecera, así que es la que
  // Google va a ver más veces.
  { ruta: "/registro", prioridad: 0.8, frecuencia: "monthly" },
  { ruta: "/registro-club", prioridad: 0.8, frecuencia: "monthly" },
  // Faltaba: estaba el alta de clubes y no la de empresas, así que a
  // Google nunca se le dijo que existiera la puerta de entrada del
  // otro lado del mercado.
  { ruta: "/registro-empresa", prioridad: 0.8, frecuencia: "monthly" },
  // /login no va: nadie busca en Google la pantalla de acceso de una
  // web que no conoce, y es una página más compitiendo con las buenas.
  // La propia página se marca como no indexable.
  { ruta: "/aviso-legal", prioridad: 0.2, frecuencia: "monthly" },
  { ruta: "/privacidad", prioridad: 0.2, frecuencia: "monthly" },
  { ruta: "/cookies", prioridad: 0.2, frecuencia: "monthly" },
  { ruta: "/condiciones-de-uso", prioridad: 0.2, frecuencia: "monthly" },
];

/**
 * Las fichas de empresa, que hasta ahora tampoco salían.
 *
 * Es lo que una empresa se lleva por registrarse: una página suya que
 * se encuentra buscando su nombre. Sin esto, la ficha existe pero nadie
 * le ha dicho a Google que está ahí.
 */
async function empresasPublicas(): Promise<{ slug: string; updatedAt: string | null }[]> {
  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("company_public_profiles")
      // La vista no tiene `updated_at`, solo `created_at`. Pedía la que no
      // existe, la consulta fallaba y ninguna ficha de empresa llegaba
      // nunca al mapa del sitio, sin ningún error a la vista.
      .select("slug, created_at")
      .not("slug", "is", null)
      .order("created_at", { ascending: false })
      .limit(5000);

    if (error || !data) return [];

    return data.map((fila) => ({
      slug: fila.slug as string,
      updatedAt: (fila.created_at as string | null) ?? null,
    }));
  } catch {
    return [];
  }
}

async function clubesPublicos(): Promise<{ slug: string; updatedAt: string | null }[]> {
  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("club_public_profiles")
      .select("slug, updated_at")
      .not("slug", "is", null)
      .order("updated_at", { ascending: false })
      .limit(5000);

    if (error || !data) return [];

    return data.map((fila) => ({
      slug: fila.slug as string,
      updatedAt: (fila.updated_at as string | null) ?? null,
    }));
  } catch {
    // Un sitemap incompleto es mejor que un 500: si Supabase no
    // responde, se sirven al menos las rutas estáticas.
    return [];
  }
}

/**
 * Las tres versiones de una misma página, para cada entrada del mapa.
 *
 * Así Google sabe que /es/para-clubes, /pt/para-clubes y
 * /en/para-clubes son la misma página en tres idiomas, y no tres
 * páginas parecidas compitiendo entre sí. Es la forma que Google acepta
 * de decirlo desde el mapa del sitio, sin tocar cada página.
 */
function idiomas(ruta: string) {
  const languages: Record<string, string> = {};
  for (const locale of routing.locales) languages[LANG_HTML[locale]] = `${SITE_URL}/${locale}${ruta}`;
  languages["x-default"] = `${SITE_URL}/${routing.defaultLocale}${ruta}`;
  return { languages };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [clubes, empresas] = await Promise.all([clubesPublicos(), empresasPublicas()]);
  const ahora = new Date();

  const estaticas = routing.locales.flatMap((locale) =>
    RUTAS_ESTATICAS.map((entrada) => ({
      url: `${SITE_URL}/${locale}${entrada.ruta}`,
      lastModified: ahora,
      changeFrequency: entrada.frecuencia,
      priority: entrada.prioridad,
      alternates: idiomas(entrada.ruta),
    })),
  );

  const fichasDeClub = routing.locales.flatMap((locale) =>
    clubes.map((club) => ({
      url: `${SITE_URL}/${locale}/club/${club.slug}`,
      lastModified: club.updatedAt ? new Date(club.updatedAt) : ahora,
      changeFrequency: "weekly" as const,
      priority: 0.7,
      alternates: idiomas(`/club/${club.slug}`),
    })),
  );

  const fichasDeEmpresa = routing.locales.flatMap((locale) =>
    empresas.map((empresa) => ({
      url: `${SITE_URL}/${locale}/empresas/${empresa.slug}`,
      lastModified: empresa.updatedAt ? new Date(empresa.updatedAt) : ahora,
      changeFrequency: "weekly" as const,
      priority: 0.6,
      alternates: idiomas(`/empresas/${empresa.slug}`),
    })),
  );

  // Las páginas para empresas que llegan de Google (`lib/patrocinar.ts`):
  // en cada idioma, las de los clubes de su país. Sin `alternates`: la
  // misma dirección en otro idioma enseña clubes de otro país.
  let paginasDePatrocinio: MetadataRoute.Sitemap = [];
  try {
    const todos = await clubesParaPatrocinar();
    paginasDePatrocinio = routing.locales.flatMap((locale) => {
      const suyas = combinaciones(delPais(todos, paisDeBusquedaDelIdioma(locale)));
      if (suyas.length === 0) return [];
      return [
        { url: `${SITE_URL}/${locale}/patrocinar`, lastModified: ahora, changeFrequency: "weekly" as const, priority: 0.8 },
        ...suyas.map((una) => ({
          url: `${SITE_URL}/${locale}/patrocinar/${una.deporte}${una.zona ? `/${una.zona}` : ""}`,
          lastModified: ahora,
          changeFrequency: "weekly" as const,
          priority: una.zona ? 0.7 : 0.8,
        })),
      ];
    });
  } catch {
    // Mejor un mapa sin estas páginas que un 500.
  }

  // Las guías, solo en los idiomas en que existen (España, Portugal y
  // Brasil), cada idioma con las suyas.
  const guias: MetadataRoute.Sitemap = IDIOMAS_DE_GUIAS.flatMap((locale) => [
    { url: `${SITE_URL}/${locale}/guias`, lastModified: ahora, changeFrequency: "weekly" as const, priority: 0.8 },
    ...guiasDe(locale).map((guia) => ({
      url: `${SITE_URL}/${locale}/guias/${guia.slug}`,
      lastModified: new Date(`${guia.actualizada}T00:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ]);

  // La calculadora de patrocinio, en España, Portugal y Brasil.
  const calculadora: MetadataRoute.Sitemap = (["es", "pt", "br"] as const).map((locale) => ({
    url: `${SITE_URL}/${locale}/calculadora-patrocinio`,
    lastModified: ahora,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // El generador de ideas de patrocinio, en los mismos tres (30/12/2026).
  const generador: MetadataRoute.Sitemap = (["es", "pt", "br"] as const).map((locale) => ({
    url: `${SITE_URL}/${locale}/generador-ideas-patrocinio`,
    lastModified: ahora,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // El generador de cartas para pedir patrocinio (30/12/2026).
  const carta: MetadataRoute.Sitemap = (["es", "pt", "br"] as const).map((locale) => ({
    url: `${SITE_URL}/${locale}/generador-carta-patrocinio`,
    lastModified: ahora,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // La calculadora de rentabilidad para empresas (30/12/2026).
  const rentabilidad: MetadataRoute.Sitemap = (["es", "pt", "br"] as const).map((locale) => ({
    url: `${SITE_URL}/${locale}/calculadora-rentabilidad-patrocinio`,
    lastModified: ahora,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // «¿A cuánta gente llega tu club?» (31/12/2026).
  const alcance: MetadataRoute.Sitemap = (["es", "pt", "br"] as const).map((locale) => ({
    url: `${SITE_URL}/${locale}/alcance-club-deportivo`,
    lastModified: ahora,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...estaticas, ...fichasDeClub, ...fichasDeEmpresa, ...paginasDePatrocinio, ...guias, ...calculadora, ...generador, ...carta, ...rentabilidad, ...alcance];
}
