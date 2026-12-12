import type { SupabaseClient } from "@supabase/supabase-js";
import type { ClubCaptado } from "@/lib/captacion";
import { esEstadoValido } from "@/lib/prospectos";

export type FilaCaptada = {
  id: string;
  name: string;
  sport: string | null;
  city: string | null;
  province: string | null;
  address: string | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  instagram: string | null;
  facebook: string | null;
  contact_name: string | null;
  google_place_id: string | null;
  status: string;
  notes: string | null;
  next_action_on: string | null;
  created_at: string;
  federation: string | null;
  federation_club_id: string | null;
  teams_count: number | null;
};

export const COLUMNAS_CAPTADAS =
  "id, name, sport, city, province, address, phone, email, website, instagram, facebook, contact_name, google_place_id, status, notes, next_action_on, created_at, federation, federation_club_id, teams_count";

export function filaACaptado(fila: FilaCaptada): ClubCaptado {
  return {
    id: fila.id,
    nombre: fila.name,
    deporte: fila.sport,
    ciudad: fila.city,
    provincia: fila.province,
    direccion: fila.address,
    telefono: fila.phone,
    email: fila.email,
    web: fila.website,
    instagram: fila.instagram,
    facebook: fila.facebook,
    contactoNombre: fila.contact_name,
    googleId: fila.google_place_id,
    estado: esEstadoValido(fila.status) ? fila.status : "pendiente",
    notas: fila.notes,
    proximoPaso: fila.next_action_on,
    creadoEn: fila.created_at,
    federacion: fila.federation,
    federadoId: fila.federation_club_id,
    equipos: fila.teams_count,
  };
}

/** Toda la libreta de captación (con la clave de servicio: la tabla no tiene políticas). */
export async function leerCaptados(admin: SupabaseClient): Promise<ClubCaptado[]> {
  const { data } = await admin
    .from("admin_club_leads")
    .select(COLUMNAS_CAPTADAS)
    .order("created_at", { ascending: false })
    .limit(5000)
    .returns<FilaCaptada[]>();
  return (data ?? []).map(filaACaptado);
}
