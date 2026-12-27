"use server";

import { getLocale } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import { accesoAdminDeLaAccion } from "@/lib/acceso-admin-servidor";
import { normalizarCodigoFederacion } from "@/lib/federaciones";
import { esPaisValido } from "@/lib/paises";
import { revalidarRuta } from "@/lib/revalidar";
import { createAdminClient } from "@/lib/supabase/admin";

const RUTA = "/admin/federaciones";

export type AvisoFederaciones = "creada" | "activada" | "pausada" | "datos" | "ya-existe" | "sin-tabla" | "fallo" | "no-admin";

async function volver(aviso: AvisoFederaciones): Promise<void> {
  const locale = await getLocale();
  redirect({ href: `${RUTA}?aviso=${aviso}`, locale });
}

/**
 * Da de alta una federación. Se crea PAUSADA: el código no vale todavía
 * para registrarse. Se activa con su botón cuando el acuerdo esté
 * firmado.
 */
export async function crearFederacion(formData: FormData): Promise<void> {
  const acceso = await accesoAdminDeLaAccion();
  if (acceso?.tipo !== "admin") return volver("no-admin");

  const codigo = normalizarCodigoFederacion(formData.get("codigo"));
  const nombre = String(formData.get("nombre") ?? "").trim();
  const deporte = String(formData.get("deporte") ?? "").trim();
  const pais = formData.get("pais");
  if (!codigo || !nombre || nombre.length > 160 || deporte.length > 60 || !esPaisValido(pais)) return volver("datos");

  const { error } = await createAdminClient()
    .from("federaciones")
    .insert({ codigo, nombre, deporte: deporte || null, pais, activa: false });
  if (error) {
    if (error.code === "23505") return volver("ya-existe");
    if (error.code === "42P01" || error.code === "PGRST205") return volver("sin-tabla");
    return volver("fallo");
  }
  revalidarRuta(RUTA);
  return volver("creada");
}

/** Activa o pausa el código de una federación. Pausarla no le quita nada a los clubes que ya entraron. */
export async function cambiarEstadoFederacion(formData: FormData): Promise<void> {
  const acceso = await accesoAdminDeLaAccion();
  if (acceso?.tipo !== "admin") return volver("no-admin");

  const codigo = normalizarCodigoFederacion(formData.get("codigo"));
  const activa = formData.get("activa") === "1";
  if (!codigo) return volver("datos");

  const { error } = await createAdminClient().from("federaciones").update({ activa }).eq("codigo", codigo);
  if (error) return volver("fallo");
  revalidarRuta(RUTA);
  return volver(activa ? "activada" : "pausada");
}
