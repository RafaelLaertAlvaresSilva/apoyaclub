"use server";

import { revalidatePath } from "next/cache";
import { accesoAdminDeLaAccion } from "@/lib/acceso-admin-servidor";
import { ciudadNormal, provinciaNormal, yaEnLaLista, type ClubCaptado } from "@/lib/captacion";
import { contactosDeLaWeb } from "@/lib/captacion-web";
import {
  federacionPorId,
  leerFichaDeClub,
  nombreBonito,
  urlDelClub,
  type FichaDeClubFederado,
} from "@/lib/federaciones-balonmano";
import type { ClubDeGoogle } from "@/lib/google-places";
import { avisarDeFallo } from "@/lib/monitoring";
import { esEstadoValido, type EstadoProspecto } from "@/lib/prospectos";
import { hoyParaElFormulario } from "@/lib/publico-partidos";
import { DIAS_PARA_INSISTIR, sumarDias } from "@/lib/whatsapp";
import { createAdminClient } from "@/lib/supabase/admin";
import { COLUMNAS_CAPTADAS, filaACaptado, type FilaCaptada } from "./datos";

const RUTA = "/admin/captacion";

/** Solo el administrador (no los representantes): la libreta es de ApoyaClub. */
async function soloAdmin() {
  const acceso = await accesoAdminDeLaAccion();
  return acceso?.tipo === "admin" ? createAdminClient() : null;
}

function texto(valor: unknown, maximo: number): string | null {
  const limpio = String(valor ?? "").trim();
  return limpio === "" ? null : limpio.slice(0, maximo);
}

async function listaActual(admin: ReturnType<typeof createAdminClient>): Promise<ClubCaptado[]> {
  const { data } = await admin.from("admin_club_leads").select(COLUMNAS_CAPTADAS).limit(5000).returns<FilaCaptada[]>();
  return (data ?? []).map(filaACaptado);
}

/**
 * Apunta un club encontrado en Google. Lee su web para sacar el correo y
 * las redes. Si ya estaba (mismo sitio de Google, nombre o teléfono), no
 * lo duplica y dice en qué estado está.
 */
export async function apuntarClubDeGoogle(
  club: ClubDeGoogle,
  deporte: string | null,
): Promise<{ ok: true } | { yaEstaba: EstadoProspecto } | { error: string }> {
  const admin = await soloAdmin();
  if (!admin) return { error: "Tu sesión ha caducado. Vuelve a entrar." };

  const nombre = texto(club?.nombre, 160);
  if (!nombre) return { error: "Falta el nombre del club." };

  const repetido = yaEnLaLista(await listaActual(admin), {
    nombre,
    telefono: club.telefono,
    googleId: club.googleId,
  });
  if (repetido) return { yaEstaba: repetido.estado };

  const redes = await contactosDeLaWeb(club.web);
  const { error } = await admin.from("admin_club_leads").insert({
    name: nombre,
    sport: texto(deporte, 60),
    city: ciudadNormal(texto(club.ciudad, 100)),
    province: provinciaNormal(club.provincia),
    address: texto(club.direccion, 300),
    phone: texto(club.telefono, 60),
    website: texto(club.web, 500),
    email: texto(redes.email, 200),
    instagram: texto(redes.instagram, 300),
    facebook: texto(redes.facebook, 300),
    google_place_id: texto(club.googleId, 300),
  });
  if (error) {
    avisarDeFallo("captacion", "No se ha podido apuntar el club", error);
    return { error: "No se ha podido guardar. Inténtalo otra vez." };
  }
  revalidatePath(RUTA);
  return { ok: true };
}

/** Apunta un club a mano (uno que Rafael conoce y no sale en Google). */
export async function apuntarClubAMano(
  _previo: { error?: string; ok?: boolean } | null,
  formData: FormData,
): Promise<{ error?: string; ok?: boolean }> {
  const admin = await soloAdmin();
  if (!admin) return { error: "Tu sesión ha caducado. Vuelve a entrar." };

  const nombre = texto(formData.get("nombre"), 160);
  if (!nombre) return { error: "Escribe al menos el nombre del club." };
  const telefono = texto(formData.get("telefono"), 60);

  const repetido = yaEnLaLista(await listaActual(admin), { nombre, telefono, googleId: null });
  if (repetido) {
    return { error: `«${repetido.nombre}» ya está en la lista. Búscalo abajo para no contactarlo dos veces.` };
  }

  const web = texto(formData.get("web"), 500);
  const redes = await contactosDeLaWeb(web);
  const { error } = await admin.from("admin_club_leads").insert({
    name: nombre,
    sport: texto(formData.get("deporte"), 60),
    city: ciudadNormal(texto(formData.get("ciudad"), 100)),
    province: provinciaNormal(texto(formData.get("provincia"), 100)),
    phone: telefono,
    email: texto(formData.get("email"), 200) ?? redes.email,
    website: web,
    instagram: texto(formData.get("instagram"), 300) ?? redes.instagram,
    facebook: texto(formData.get("facebook"), 300) ?? redes.facebook,
    contact_name: texto(formData.get("contacto"), 120),
    source: "manual",
  });
  if (error) {
    avisarDeFallo("captacion", "No se ha podido apuntar el club a mano", error);
    return { error: "No se ha podido guardar. Inténtalo otra vez." };
  }
  revalidatePath(RUTA);
  return { ok: true };
}

export async function cambiarEstadoCaptado(id: string, estado: string): Promise<void> {
  const admin = await soloAdmin();
  if (!admin || !id || !esEstadoValido(estado)) return;
  await admin.from("admin_club_leads").update({ status: estado }).eq("id", id);
  revalidatePath(RUTA);
}

export async function cambiarProximoPasoCaptado(id: string, fecha: string): Promise<void> {
  const admin = await soloAdmin();
  if (!admin || !id) return;
  const limpia = String(fecha ?? "").trim();
  if (limpia !== "" && !/^\d{4}-\d{2}-\d{2}$/.test(limpia)) return;
  await admin.from("admin_club_leads").update({ next_action_on: limpia || null }).eq("id", id);
  revalidatePath(RUTA);
}

/** Guarda los datos de contacto y las notas que Rafael corrige a mano. */
export async function guardarDatosCaptado(
  id: string,
  datos: {
    telefono: string;
    email: string;
    web: string;
    instagram: string;
    facebook: string;
    contacto: string;
    notas: string;
    deporte: string;
    ciudad: string;
    provincia: string;
  },
): Promise<{ ok: true } | { error: string }> {
  const admin = await soloAdmin();
  if (!admin || !id) return { error: "Tu sesión ha caducado. Vuelve a entrar." };
  const { error } = await admin
    .from("admin_club_leads")
    .update({
      phone: texto(datos.telefono, 60),
      email: texto(datos.email, 200),
      website: texto(datos.web, 500),
      instagram: texto(datos.instagram, 300),
      facebook: texto(datos.facebook, 300),
      contact_name: texto(datos.contacto, 120),
      notes: texto(datos.notas, 2000),
      sport: texto(datos.deporte, 60),
      city: ciudadNormal(texto(datos.ciudad, 100)),
      province: provinciaNormal(texto(datos.provincia, 100)),
    })
    .eq("id", id);
  if (error) {
    avisarDeFallo("captacion", "No se han podido guardar los datos", error);
    return { error: "No se ha podido guardar. Inténtalo otra vez." };
  }
  revalidatePath(RUTA);
  return { ok: true };
}

/** Vuelve a leer su web por si el correo o las redes faltaban o han cambiado. Solo rellena huecos. */
export async function buscarRedesCaptado(id: string): Promise<{ encontrados: number } | { error: string }> {
  const admin = await soloAdmin();
  if (!admin || !id) return { error: "Tu sesión ha caducado. Vuelve a entrar." };
  const { data: fila } = await admin
    .from("admin_club_leads")
    .select("website, email, instagram, facebook")
    .eq("id", id)
    .maybeSingle<{ website: string | null; email: string | null; instagram: string | null; facebook: string | null }>();
  if (!fila) return { error: "Ese club ya no está en la lista." };
  if (!fila.website) return { error: "No tiene web apuntada. Añádela en «Editar» y vuelve a probar." };

  const redes = await contactosDeLaWeb(fila.website);
  const cambios: Record<string, string> = {};
  if (!fila.email && redes.email) cambios.email = redes.email;
  if (!fila.instagram && redes.instagram) cambios.instagram = redes.instagram;
  if (!fila.facebook && redes.facebook) cambios.facebook = redes.facebook;
  if (Object.keys(cambios).length > 0) {
    await admin.from("admin_club_leads").update(cambios).eq("id", id);
    revalidatePath(RUTA);
  }
  return { encontrados: Object.keys(cambios).length };
}

export async function borrarCaptado(id: string): Promise<void> {
  const admin = await soloAdmin();
  if (!admin || !id) return;
  await admin.from("admin_club_leads").delete().eq("id", id);
  revalidatePath(RUTA);
}

/**
 * Al pulsar WhatsApp o correo: pasa a «Contactado» (si estaba por
 * contactar) y apunta volver a intentarlo en 5 días, salvo que ya hubiera
 * una fecha antes. Igual que en «A quién escribir» de los clubes.
 */
export async function marcarContactadoCaptado(id: string): Promise<void> {
  const admin = await soloAdmin();
  if (!admin || !id) return;
  const { data: fila } = await admin
    .from("admin_club_leads")
    .select("status, next_action_on")
    .eq("id", id)
    .maybeSingle<{ status: string; next_action_on: string | null }>();
  if (!fila) return;
  const hoy = hoyParaElFormulario();
  const volver = sumarDias(hoy, DIAS_PARA_INSISTIR);
  const cambios: { status?: string; next_action_on?: string } = {};
  if (fila.status === "pendiente") cambios.status = "contactado";
  if (!fila.next_action_on || fila.next_action_on <= hoy || fila.next_action_on > volver) cambios.next_action_on = volver;
  if (Object.keys(cambios).length === 0) return;
  await admin.from("admin_club_leads").update(cambios).eq("id", id);
  revalidatePath(RUTA);
}

/**
 * Importa un club federado de balonmano (migración 0066): lee su ficha
 * en la web de resultados de la federación (solo lo que se ve) y su web
 * para el correo y las redes. Si ya estaba, no lo repite. Si la web de
 * resultados pide ir más despacio (429), lo dice para esperar y repetir.
 */
export async function importarClubFederado(club: {
  federacion: number;
  id: string;
  nombre: string;
  provincia: string | null;
}): Promise<{ ok: true } | { yaEstaba: true } | { esperar: true } | { error: string }> {
  const admin = await soloAdmin();
  if (!admin) return { error: "Tu sesión ha caducado. Vuelve a entrar." };
  const federacion = federacionPorId(Number(club?.federacion));
  const id = String(club?.id ?? "").trim();
  const nombre = nombreBonito(String(club?.nombre ?? "")).slice(0, 160);
  if (!federacion || !/^\d{1,9}$/.test(id) || !nombre) return { error: "Faltan datos del club." };

  const { data: mismo } = await admin
    .from("admin_club_leads")
    .select("id")
    .eq("federation_club_id", id)
    .maybeSingle<{ id: string }>();
  if (mismo) return { yaEstaba: true };

  let ficha: FichaDeClubFederado;
  try {
    const respuesta = await fetch(urlDelClub(id), {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; ApoyaClub/1.0; +https://apoyaclub.com)", Accept: "text/html" },
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    });
    if (respuesta.status === 429) return { esperar: true };
    if (!respuesta.ok) return { error: `La web de la federación respondió ${respuesta.status}.` };
    ficha = leerFichaDeClub(await respuesta.text());
  } catch {
    return { error: "La web de la federación no ha respondido." };
  }

  // Si se apuntó antes desde Google o a mano, se completa en vez de duplicarlo.
  const repetido = (await listaActual(admin)).find(
    (c) => !c.federadoId && yaEnLaLista([c], { nombre, telefono: null, googleId: null }),
  );
  const redes = await contactosDeLaWeb(ficha.web);
  const datos = {
    federation: federacion.nombre,
    federation_club_id: id,
    teams_count: ficha.equipos,
  };
  if (repetido) {
    await admin.from("admin_club_leads").update(datos).eq("id", repetido.id);
    revalidatePath(RUTA);
    return { yaEstaba: true };
  }

  const { error } = await admin.from("admin_club_leads").insert({
    ...datos,
    name: nombre,
    sport: "balonmano",
    city: ciudadNormal(ficha.ciudad),
    province: club.provincia ? provinciaNormal(club.provincia) : null,
    address: texto(ficha.pabellon, 300),
    website: texto(ficha.web, 500),
    email: texto(redes.email, 200),
    instagram: texto(redes.instagram, 300),
    facebook: texto(redes.facebook, 300),
    contact_name: ficha.presidente ? texto(`${ficha.presidente} (presidente)`, 120) : null,
    source: "federacion",
  });
  if (error) {
    avisarDeFallo("captacion", "No se ha podido importar un club federado", error);
    return { error: "No se ha podido guardar. Inténtalo otra vez." };
  }
  revalidatePath(RUTA);
  return { ok: true };
}
