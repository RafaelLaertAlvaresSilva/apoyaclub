import { getTranslations } from "next-intl/server";
import { CerrarSesionBoton } from "@/components/CerrarSesionBoton";
import { inicioDelMes } from "@/lib/buscar-empresas";
import { soloAdministrador } from "@/lib/acceso-admin-servidor";
import { hoyParaElFormulario } from "@/lib/publico-partidos";
import { createAdminClient } from "@/lib/supabase/admin";
import { AdminNav } from "../components/AdminNav";
import { BuscadorDeClubes } from "./components/BuscadorDeClubes";
import { ImportarFederados } from "./components/ImportarFederados";
import { ListaDeCaptacion } from "./components/ListaDeCaptacion";
import { leerCaptados } from "./datos";

export async function generateMetadata() {
  return { title: "Captación de clubes · Admin" };
}

/**
 * Captación de clubes (migración 0065, Rafael 12/12/2026): buscar clubes
 * de cualquier deporte por provincia y ciudad, con su teléfono, correo y
 * redes, y llevar el control de a quién se ha escrito, quién ha
 * contestado y a quién toca volver a llamar. Lo mismo que «A quién
 * escribir» de los clubes, pero para que ApoyaClub sume clubes.
 */
export default async function AdminCaptacionPage() {
  await soloAdministrador();
  const t = await getTranslations("admin.empresas");
  const admin = createAdminClient();

  const [clubes, { data: registrados }, { count }] = await Promise.all([
    leerCaptados(admin),
    admin.from("clubs").select("name").returns<{ name: string | null }[]>(),
    admin.from("admin_club_searches").select("id", { count: "exact", head: true }).gte("created_at", inicioDelMes()),
  ]);
  const hoy = hoyParaElFormulario();

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 bg-zinc-50 px-4 py-8 sm:px-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-teal-700">{t("panelDeAdministracion")}</p>
          <h1 className="mt-1 text-2xl font-semibold text-zinc-900">Captación de clubes</h1>
        </div>
        <CerrarSesionBoton />
      </div>

      <AdminNav activo="captacion" />

      <ImportarFederados
        lista={clubes.map(({ nombre, telefono, googleId, estado, federadoId }) => ({ nombre, telefono, googleId, estado, federadoId }))}
      />

      <BuscadorDeClubes
        lista={clubes.map(({ nombre, telefono, googleId, estado }) => ({ nombre, telefono, googleId, estado }))}
        registrados={(registrados ?? []).map((c) => c.name).filter((n): n is string => Boolean(n))}
        busquedasDelMes={count ?? 0}
      />

      <ListaDeCaptacion clubes={clubes} hoy={hoy} />
    </div>
  );
}
