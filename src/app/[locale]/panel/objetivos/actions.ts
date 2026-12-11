"use server";

import { getTranslations } from "next-intl/server";
import { revalidatePath } from "next/cache";
import type { User } from "@supabase/supabase-js";
import { avisarDeFallo } from "@/lib/monitoring";
import { esEstadoValido, esOrigenValido } from "@/lib/prospectos";
import { createClient } from "@/lib/supabase/server";
import { hoyParaElFormulario } from "@/lib/publico-partidos";
import { DIAS_PARA_INSISTIR, sumarDias } from "@/lib/whatsapp";
import type { Role } from "@/lib/types";

export type EstadoGuardado = { error: string; ok?: false } | { ok: true; error?: undefined } | null;

const RUTA = "/panel/objetivos";

async function obtenerClubActual(): Promise<
  { supabase: Awaited<ReturnType<typeof createClient>>; user: User } | { error: string }
> {
  const t = await getTranslations("panel.acciones");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { error: t("tuSesionCaducadoVuelveIniciar") };
  if ((user.app_metadata?.role as Role | undefined) !== "club") {
    return { error: t("estaAccionSoloEstaDisponible") };
  }

  return { supabase, user };
}

function leerTexto(formData: FormData, campo: string, maximo = 200): string | null {
  const valor = String(formData.get(campo) ?? "").trim();
  return valor === "" ? null : valor.slice(0, maximo);
}

/** Apunta una empresa a la que el club quiere escribir. */
export async function guardarObjetivo(
  _previo: EstadoGuardado,
  formData: FormData,
): Promise<EstadoGuardado> {
  const t = await getTranslations("panel.acciones");
  const sesion = await obtenerClubActual();
  if ("error" in sesion) return { error: sesion.error };

  const nombre = leerTexto(formData, "nombre", 160);
  if (!nombre) return { error: t("escribeMenosNombreEmpresa") };

  const origen = String(formData.get("origen") ?? "otro");
  const proximo = leerTexto(formData, "proximoPaso", 10);

  // La fecha llega de un campo de tipo date, pero el formulario lo manda
  // el navegador y puede venir cualquier cosa.
  if (proximo !== null && !/^\d{4}-\d{2}-\d{2}$/.test(proximo)) {
    return { error: t("fechaVolverLlamarValida") };
  }

  const { error } = await sesion.supabase.from("club_prospects").insert({
    club_id: sesion.user.id,
    name: nombre,
    sector: leerTexto(formData, "sector", 120),
    contact_name: leerTexto(formData, "contactoNombre", 120),
    contact_info: leerTexto(formData, "contactoDatos", 200),
    origin: esOrigenValido(origen) ? origen : "otro",
    notes: leerTexto(formData, "notas", 1000),
    next_action_on: proximo,
  });

  if (error) {
    avisarDeFallo("prospectos", "No se ha podido guardar la empresa", error);
    return { error: t("podidoGuardarIntentaloOtraVez") };
  }

  revalidatePath(RUTA);
  return { ok: true };
}

/**
 * Cambia el estado de una empresa de la lista.
 *
 * Va sin `useActionState` a propósito: son botones sueltos en cada fila
 * y lo que el club espera al pulsarlos es ver la etiqueta cambiada, no
 * leer un mensaje.
 */
export async function cambiarEstadoObjetivo(formData: FormData): Promise<void> {
  const sesion = await obtenerClubActual();
  if ("error" in sesion) return;

  const id = String(formData.get("id") ?? "");
  const estado = String(formData.get("estado") ?? "");
  if (!id || !esEstadoValido(estado)) return;

  await sesion.supabase
    .from("club_prospects")
    .update({ status: estado })
    .eq("id", id)
    .eq("club_id", sesion.user.id);

  revalidatePath(RUTA);
}

/** Cambia (o quita) la fecha de volver a llamar. */
export async function cambiarProximoPaso(formData: FormData): Promise<void> {
  const sesion = await obtenerClubActual();
  if ("error" in sesion) return;

  const id = String(formData.get("id") ?? "");
  const fecha = String(formData.get("proximoPaso") ?? "").trim();
  if (!id) return;
  if (fecha !== "" && !/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return;

  await sesion.supabase
    .from("club_prospects")
    .update({ next_action_on: fecha === "" ? null : fecha })
    .eq("id", id)
    .eq("club_id", sesion.user.id);

  revalidatePath(RUTA);
}

export async function borrarObjetivo(formData: FormData): Promise<void> {
  const sesion = await obtenerClubActual();
  if ("error" in sesion) return;

  const id = String(formData.get("id") ?? "");
  if (!id) return;

  await sesion.supabase.from("club_prospects").delete().eq("id", id).eq("club_id", sesion.user.id);
  revalidatePath(RUTA);
}

/**
 * Apunta en «A quién escribir» un negocio que el club ha encontrado con
 * «Buscar negocios cerca» (origen: comercio de la zona). Lo llama el
 * botón de cada tarjeta, sin formulario.
 */
export async function apuntarNegocioEncontrado(datos: {
  nombre: string;
  sector: string;
  telefono: string | null;
  direccion: string | null;
}): Promise<{ ok: true } | { error: string }> {
  const t = await getTranslations("panel.acciones");
  const sesion = await obtenerClubActual();
  if ("error" in sesion) return { error: sesion.error };

  const nombre = String(datos.nombre ?? "").trim().slice(0, 160);
  if (!nombre) return { error: t("escribeMenosNombreEmpresa") };

  const { error } = await sesion.supabase.from("club_prospects").insert({
    club_id: sesion.user.id,
    name: nombre,
    sector: String(datos.sector ?? "").trim().slice(0, 120) || null,
    contact_info: datos.telefono ? String(datos.telefono).trim().slice(0, 200) : null,
    origin: "barrio",
    notes: datos.direccion ? String(datos.direccion).trim().slice(0, 1000) : null,
  });

  if (error) {
    avisarDeFallo("prospectos", "No se ha podido apuntar el negocio encontrado", error);
    return { error: t("podidoGuardarIntentaloOtraVez") };
  }

  revalidatePath(RUTA);
  return { ok: true };
}

/**
 * Al pulsar "Enviar por WhatsApp": la empresa pasa a "Contactado" (si
 * estaba por contactar) y se apunta volver a escribir en 5 días, salvo
 * que el club ya tuviera una fecha antes. Así el aviso de "toca volver a
 * escribir" sale solo, sin que nadie tenga que acordarse.
 */
export async function marcarEscritoPorWhatsApp(id: string): Promise<void> {
  const sesion = await obtenerClubActual();
  if ("error" in sesion || !id) return;

  const { data: fila } = await sesion.supabase
    .from("club_prospects")
    .select("status, next_action_on")
    .eq("id", id)
    .eq("club_id", sesion.user.id)
    .maybeSingle<{ status: string; next_action_on: string | null }>();
  if (!fila) return;

  const hoy = hoyParaElFormulario();
  const volver = sumarDias(hoy, DIAS_PARA_INSISTIR);
  const cambios: { status?: string; next_action_on?: string } = {};
  if (fila.status === "pendiente") cambios.status = "contactado";
  // Si ya tenía una fecha más adelante de hoy y antes de la nueva, se respeta.
  if (!fila.next_action_on || fila.next_action_on <= hoy || fila.next_action_on > volver) {
    cambios.next_action_on = volver;
  }
  if (Object.keys(cambios).length === 0) return;

  await sesion.supabase.from("club_prospects").update(cambios).eq("id", id).eq("club_id", sesion.user.id);
  revalidatePath(RUTA);
}
