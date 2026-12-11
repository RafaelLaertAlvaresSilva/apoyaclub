import Image from "next/image";
import { unstable_cache } from "next/cache";
import type { CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { duracionDeLaVuelta, MAXIMO_EN_VITRINA, modoDeLaFranja } from "@/lib/franja-de-escudos";

export type ClubDeLaFranja = { id: string; slug: string; name: string; logo_url: string };

/**
 * Los clubes que ya usan ApoyaClub, con su escudo, en la portada.
 *
 * Solo los que lo han autorizado (`clubs.escudo_en_portada`, migración
 * 0062: casilla al registrarse o en «Identidad» del panel), que tienen
 * escudo y cuya página es pública (`club_public_profiles` ya deja fuera
 * a los que no pagan, a los suspendidos y a los de pruebas). Cada escudo
 * lleva a la página del club.
 *
 * No sale hasta que haya 4 clubes, ni si no se puede leer la base de
 * datos. Con 4, una fila quieta; con más, una vitrina que gira con los
 * más nuevos primero (ver `modoDeLaFranja`).
 */
export async function ClubesQueUsanApoyaClub() {
  return <FranjaDeEscudos clubes={await leerClubesGuardados()} />;
}

/** Los escudos, guardados cinco minutos: no hace falta preguntar a la
 * base de datos en cada visita a la portada (11/12/2026). */
const leerClubesGuardados = unstable_cache(async () => leerClubes(), ["escudos-portada"], { revalidate: 300 });

/** La franja ya con los clubes leídos (separada para poder verla con datos de ejemplo). */
export async function FranjaDeEscudos({ clubes }: { clubes: ClubDeLaFranja[] }) {
  const modo = modoDeLaFranja(clubes.length);
  if (modo === "nada") return null;

  const t = await getTranslations("home.clubesQueUsan");

  const escudos = (copia: boolean) =>
    clubes.map((club) => (
      <li key={club.id}>
        <Link
          href={`/club/${club.slug}`}
          className="group flex w-24 flex-col items-center gap-2 text-center"
          title={club.name}
          tabIndex={copia ? -1 : undefined}
        >
          <Image
            src={club.logo_url}
            alt={copia ? "" : t("escudoDe", { club: club.name })}
            width={64}
            height={64}
            className="size-16 object-contain"
          />
          <span className="line-clamp-2 text-xs text-zinc-500 group-hover:text-titular">{club.name}</span>
        </Link>
      </li>
    ));

  return (
    <section className="border-b border-zinc-200 bg-white px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-accion-tinta">{t("titulo")}</p>
        {modo === "fila" ? (
          <ul className="mt-6 flex flex-wrap items-start justify-center gap-x-8 gap-y-6">{escudos(false)}</ul>
        ) : (
          <div
            className="vitrina mt-6 overflow-hidden"
            style={{ "--vitrina-duracion": `${duracionDeLaVuelta(clubes.length)}s` } as CSSProperties}
          >
            {/* La lista va dos veces: la segunda solo sirve para que la vuelta
                empalme, así que los lectores de pantalla y el tabulador la saltan. */}
            <div className="vitrina-pista flex w-max gap-y-6">
              <ul className="flex shrink-0 items-start gap-x-8 pr-8">{escudos(false)}</ul>
              <ul className="vitrina-copia flex shrink-0 items-start gap-x-8 pr-8" aria-hidden="true">
                {escudos(true)}
              </ul>
            </div>
          </div>
        )}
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
      // Los más nuevos primero: así el club que acaba de entrar se ve enseguida.
      .order("created_at", { ascending: false })
      .limit(MAXIMO_EN_VITRINA);
    return (publicos ?? []) as ClubDeLaFranja[];
  } catch {
    return [];
  }
}
