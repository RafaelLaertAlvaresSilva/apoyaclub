"use server";

import { getTranslations } from "next-intl/server";
import { randomBytes } from "crypto";
import { revalidarRuta } from "@/lib/revalidar";
import type { User } from "@supabase/supabase-js";
import { seccionesValidas, type DossierRow } from "@/lib/dossier-mappers";
import { enlaceValidoParaQr, opcionesDelFormulario, opcionesParaGuardar } from "@/lib/dossier-opciones";
import { ordenDelDossier, seccionesParaGuardar } from "@/lib/dossier-orden";
import { nivelesValidos } from "@/lib/dossier-patrocinadores";
import { getLocale } from "next-intl/server";
import { SITE_URL } from "@/lib/site";
import { createClient } from "@/lib/supabase/server";
import type { Role } from "@/lib/types";

export type EstadoDossier =
  | { error: string; ok?: false }
  | { ok: true; error?: undefined; shareUrl: string | null }
  | null;

const RUTA_DOSSIER = "/panel/dossier";

/**
 * Igual que `obtenerClubActual` de `app/panel/actions.ts`: recupera el
 * cliente de Supabase y el usuario autenticado, comprobando que tiene
 * rol "club". El middleware ya protege `/panel`, pero cada Server
 * Action se valida a sí misma por si se invocara desde otro sitio.
 */
async function obtenerClubActual(): Promise<
  { supabase: Awaited<ReturnType<typeof createClient>>; user: User } | { error: string }
> {
  const t = await getTranslations("panel.acciones");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: t("tuSesionCaducadoVuelveIniciar") };
  }

  const rol = user.app_metadata?.role as Role | undefined;
  if (rol !== "club") {
    return { error: t("estaAccionSoloEstaDisponible") };
  }

  return { supabase, user };
}

/** Token aleatorio para el enlace público del dossier (no adivinable). */
function generarTokenEnlace(): string {
  return randomBytes(24).toString("base64url");
}

/**
 * Guarda qué secciones y qué oportunidades incluye el dossier del club,
 * y gestiona su enlace público opcional (Fase 9): al activarlo desde
 * "desactivado" se genera un token nuevo, para que un enlace ya
 * desactivado no pueda volver a funcionar por sorpresa.
 */
export async function guardarConfiguracionDossier(
  _estadoPrevio: EstadoDossier,
  formData: FormData,
): Promise<EstadoDossier> {
  const t = await getTranslations("panel.acciones");
  const contexto = await obtenerClubActual();
  if ("error" in contexto) return { error: contexto.error };
  const { supabase, user } = contexto;

  // Las secciones marcadas, guardadas en el orden elegido y con
  // "oportunidades" en su sitio (ver `lib/dossier-orden.ts`).
  // Detrás, las opciones (fotos, patrocinadores): van en la misma
  // columna, ver `lib/dossier-opciones.ts`.
  const secciones = [
    ...seccionesParaGuardar(ordenDelDossier(formData.getAll("orden")), seccionesValidas(formData.getAll("sections"))),
    ...opcionesParaGuardar(opcionesDelFormulario(formData)),
  ];

  // Si ha elegido "otro enlace" para el QR, tiene que valer: un QR que
  // no abre nada en el dossier de una empresa es peor que ninguno.
  if (formData.get("qr") === "enlace" && !enlaceValidoParaQr(formData.get("qrEnlace"))) {
    return { error: t("enlaceQrNoValido") };
  }

  const idsOportunidadesSolicitados = formData.getAll("opportunityIds").map(String);
  let opportunityIds: string[] = [];
  if (idsOportunidadesSolicitados.length > 0) {
    // Solo se guardan las que de verdad son del club (evita que se cuele
    // el id de una oportunidad ajena manipulando el formulario).
    const { data: propias } = await supabase
      .from("opportunities")
      .select("id")
      .eq("club_id", user.id)
      .in("id", idsOportunidadesSolicitados);
    opportunityIds = (propias ?? []).map((fila) => fila.id as string);
  }

  const shareEnabledSolicitado = formData.get("shareEnabled") != null;

  const fechaCaducidad = String(formData.get("shareExpiresAt") ?? "").trim();
  let shareExpiresAt: string | null = null;
  if (fechaCaducidad) {
    const fecha = new Date(`${fechaCaducidad}T23:59:59`);
    if (Number.isNaN(fecha.getTime())) {
      return { error: t("fechaCaducidadValida") };
    }
    shareExpiresAt = fecha.toISOString();
  }

  const { data: actual } = await supabase
    .from("club_dossiers")
    .select("share_token, share_enabled")
    .eq("id", user.id)
    .maybeSingle<Pick<DossierRow, "share_token" | "share_enabled">>();

  // Se genera un token nuevo si se activa el enlace y antes no lo estaba
  // (o todavía no existía ninguno); si ya estaba activo, se conserva.
  const shareToken =
    shareEnabledSolicitado && (!actual?.share_enabled || !actual?.share_token)
      ? generarTokenEnlace()
      : (actual?.share_token ?? null);

  const fila = {
    id: user.id,
    sections: secciones,
    opportunity_ids: opportunityIds,
    share_enabled: shareEnabledSolicitado,
    share_token: shareToken,
    share_expires_at: shareExpiresAt,
  };
  // Qué patrocinadores salen (migración 0056). Solo si el formulario
  // trae la opción: el club no tiene patrocinadores y no se le enseña.
  const nivelesPatrocinadores = formData.has("sponsorTiersEnviado")
    ? nivelesValidos(formData.getAll("sponsorTiers"))
    : undefined;

  const filaConPatrocinadores: typeof fila & { sponsor_tiers?: string[] } = nivelesPatrocinadores
    ? { ...fila, sponsor_tiers: nivelesPatrocinadores }
    : fila;
  let { error } = await supabase.from("club_dossiers").upsert(filaConPatrocinadores);

  // Si la web se publica antes de ejecutar la migración 0056, la columna
  // todavía no existe: se guarda lo demás y el dossier sale con todos.
  if (error && nivelesPatrocinadores && /sponsor_tiers/.test(error.message ?? "")) {
    ({ error } = await supabase.from("club_dossiers").upsert(fila));
  }

  if (error) return { error: t("podidoGuardarConfiguracionDossier") };

  revalidarRuta(RUTA_DOSSIER);

  return {
    ok: true,
    shareUrl: shareEnabledSolicitado && shareToken ? `${SITE_URL}/${await getLocale()}/dossier/${shareToken}` : null,
  };
}
