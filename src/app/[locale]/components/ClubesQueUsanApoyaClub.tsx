import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { createAdminClient } from "@/lib/supabase/admin";

/** Con menos clubes la franja queda pobre: hasta entonces no sale. */
export const MINIMO_DE_CLUBES = 4;
/** Una fila; más escudos ya no se leen. */
const MAXIMO_DE_CLUBES = 8;

type ClubDeLaFranja = { id: string; slug: string; name: string; logo_url: string };

/**
 * Los clubes que ya usan ApoyaClub, con su escudo, en la portada.
 *
 * Solo los que lo han autorizado (`clubs.escudo_en_portada`, migración
 * 0062: casilla al registrarse o en «Identidad» del panel), que tienen
 * escudo y cuya página es pública (`club_public_profiles` ya deja fuera
 * a los que no pagan, a los suspendidos y a los de pruebas). Cada escudo
 * lleva a la página del club.
 *
 * No sale hasta que haya `MINIMO_DE_CLUBES`, ni si no se puede leer la
 * base de datos.
 */
export async function ClubesQueUsanApoyaClub() {
  const clubes = await leerClubes();
  if (clubes.length < MINIMO_DE_CLUBES) return null;

  const t = await getTranslations("home.clubesQueUsan");

  return (
    <section className="border-b border-zinc-200 bg-white px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-accion-tinta">{t("titulo")}</p>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-6">
          {clubes.map((club) => (
            <li key={club.id}>
              <Link
                href={`/club/${club.slug}`}
                className="group flex w-24 flex-col items-center gap-2 text-center"
                title={club.name}
              >
                <Image
                  src={club.logo_url}
                  alt={t("escudoDe", { club: club.name })}
                  width={64}
                  height={64}
                  className="size-16 object-contain"
                />
                <span className="line-clamp-2 text-xs text-zinc-500 group-hover:text-titular">{club.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

async function leerClubes(): Promise<ClubDeLaFranja[]> {
  try {
    const admin = createAdminClient();
    const { data: conPermiso, error } = await admin
      .from("clubs")
      .select("id")
      .eq("escudo_en_portada", true)
      .not("logo_url", "is", null);
    if (error || !conPermiso?.length) return [];

    const { data: publicos } = await admin
      .from("club_public_profiles")
      .select("id, slug, name, logo_url")
      .in(
        "id",
        conPermiso.map((fila) => fila.id),
      )
      .not("logo_url", "is", null)
      .not("slug", "is", null)
      .order("name")
      .limit(MAXIMO_DE_CLUBES);
    return (publicos ?? []) as ClubDeLaFranja[];
  } catch {
    return [];
  }
}
