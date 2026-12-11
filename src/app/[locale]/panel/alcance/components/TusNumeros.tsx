"use client";

import { useTranslations } from "next-intl";
import { useActionState, useEffect, type ReactNode } from "react";
import { AvisoError, AvisoExito } from "@/components/AvisoError";
import { BotonEnviar } from "@/components/BotonEnviar";
import { BotonInformacion } from "@/components/BotonInformacion";
import { IconoCifra, InsigniaDeRed } from "@/components/IconoCifra";
import { Link, useRouter } from "@/i18n/navigation";
import type { NombreDeIcono } from "@/lib/iconos-cifras";
import type { ValoresTusNumeros } from "@/lib/tus-numeros";
import { guardarTusNumeros } from "../../actions";

const REDES = [
  { red: "instagram", campo: "followersInstagram", nombre: "Instagram" },
  { red: "facebook", campo: "followersFacebook", nombre: "Facebook" },
  { red: "tiktok", campo: "followersTiktok", nombre: "TikTok" },
  { red: "twitter", campo: "followersTwitter", nombre: "X" },
  { red: "youtube", campo: "followersYoutube", nombre: "YouTube" },
] as const;

const CLASES_NUMERO =
  "w-full min-w-0 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-lg font-bold tabular-nums text-titular focus:border-accion-tinta focus:outline-none focus:ring-1 focus:ring-accion-tinta disabled:bg-zinc-50 disabled:text-zinc-500";

/**
 * "Tus números" (Rafael, 8/12/2026): las cifras del club en una sola
 * tarjeta, cada una con su icono, y un botón de guardar. Son las mismas
 * que salen en "Nuestra audiencia" del dossier.
 */
export function TusNumeros({
  valores,
  siguiente,
  textoBoton,
}: {
  valores: ValoresTusNumeros;
  /** En el asistente: a dónde ir al guardar bien (el paso siguiente). */
  siguiente?: string;
  textoBoton?: string;
}) {
  const t = useTranslations("panel.alcance.numeros");
  const [estado, formAction] = useActionState(guardarTusNumeros, null);
  const router = useRouter();

  useEffect(() => {
    if (siguiente && estado && "ok" in estado && estado.ok) {
      router.push(siguiente);
      router.refresh();
    }
  }, [estado, router, siguiente]);

  return (
    <section className="tonal tonal-auto rounded-xl border border-(--tono-borde) border-l-[6px] border-l-(--tono-fuerte) bg-white p-5 shadow-sm">
      <h2 className="text-lg font-bold text-titular">
        {t("titulo")} <BotonInformacion texto={t("info")} />
      </h2>

      <form action={formAction} className="mt-4 space-y-5">
        <Grupo titulo={t("grupoClub")}>
          <Numero icono="equipos" etiqueta={t("equipos")} nombre="youthTeamsCount" valor={valores.equipos} />
          <Numero icono="jugadores" etiqueta={t("jugadores")} nombre="youthPlayersCount" valor={valores.jugadores} />
          <Numero icono="familias" etiqueta={t("familias")} nombre="youthFamiliesCount" valor={valores.familias} />
          <Numero icono="socios" etiqueta={t("socios")} nombre="membersCount" valor={valores.socios} />
        </Grupo>

        <Grupo titulo={t("grupoPartidos")}>
          {valores.publicoContado ? (
            <Numero
              icono="publico"
              etiqueta={t("publico")}
              nombre="averageAttendance"
              valor={valores.publicoContado.media}
              bloqueado
              info={t("publicoContado", { n: valores.publicoContado.partidos })}
            />
          ) : (
            <Numero
              icono="publico"
              etiqueta={t("publico")}
              nombre="averageAttendance"
              valor={valores.publico}
              info={t("publicoAyuda")}
            />
          )}
          <div className="flex items-end sm:col-span-2 lg:col-span-3">
            <Link href="/panel/publico" className="text-sm font-medium text-teal-700 underline">
              {t("apuntarPartidos")}
            </Link>
          </div>
        </Grupo>

        <Grupo titulo={t("grupoRedes")}>
          {REDES.map(({ red, campo, nombre }) => (
            <label key={red} className="flex flex-col gap-1.5 rounded-xl border border-zinc-200 p-3">
              <span className="flex items-center gap-2 text-sm font-semibold text-zinc-800">
                <InsigniaDeRed red={red} className="size-7" />
                {nombre}
              </span>
              <input
                name={campo}
                type="number"
                min={0}
                inputMode="numeric"
                defaultValue={valores.seguidores[red] ?? ""}
                placeholder="0"
                className={CLASES_NUMERO}
              />
            </label>
          ))}
        </Grupo>

        <AvisoError mensaje={estado && "error" in estado ? estado.error : null} />
        <AvisoExito mensaje={!siguiente && estado && "ok" in estado && estado.ok ? t("guardado") : null} />

        <div className="flex flex-wrap items-center gap-4">
          <BotonEnviar>{textoBoton ?? t("guardar")}</BotonEnviar>
          {!siguiente && (
            <Link href="/panel/dossier" className="text-sm font-medium text-teal-700 underline">
              {t("verDossier")}
            </Link>
          )}
        </div>
      </form>
    </section>
  );
}

function Grupo({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-bold text-zinc-700">{titulo}</legend>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5 sm:grid-cols-3">{children}</div>
    </fieldset>
  );
}

function Numero({
  icono,
  etiqueta,
  nombre,
  valor,
  bloqueado = false,
  info,
}: {
  icono: NombreDeIcono;
  etiqueta: string;
  nombre: string;
  valor: number | null;
  bloqueado?: boolean;
  info?: string;
}) {
  return (
    <label className="flex flex-col gap-1.5 rounded-xl border border-zinc-200 p-3">
      <span className="flex items-center gap-2 text-sm font-semibold text-zinc-800">
        <IconoCifra nombre={icono} className="size-7" />
        <span>
          {etiqueta}
          {info && (
            <>
              {" "}
              <BotonInformacion texto={info} />
            </>
          )}
        </span>
      </span>
      <input
        // Bloqueada sin nombre: así no llega al guardar y no se toca.
        name={bloqueado ? undefined : nombre}
        type="number"
        min={0}
        inputMode="numeric"
        defaultValue={valor ?? ""}
        placeholder="0"
        disabled={bloqueado}
        className={CLASES_NUMERO}
      />
    </label>
  );
}
