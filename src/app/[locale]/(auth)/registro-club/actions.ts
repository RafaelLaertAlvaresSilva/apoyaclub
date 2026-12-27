"use server";

import { getTranslations } from "next-intl/server";
import { headers } from "next/headers";
import { getLocale } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import { mensajeErrorAuth } from "@/lib/auth-errors";
import { registrarConsentimiento } from "@/lib/consent";
import { CONSENT_TYPES, LEGAL_VERSIONS } from "@/lib/legal";
import { avisarAlEquipo } from "@/lib/avisos-equipo";
import { esPaisValido, NOMBRE_DEL_PAIS, paisDelIdioma } from "@/lib/paises";
import { buscarFederacionActiva } from "@/lib/federaciones-servidor";
import { normalizarCodigoFederacion } from "@/lib/federaciones";
import { origenDeCampana, plazasPilotoDisponibles } from "@/lib/piloto";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

export type EstadoRegistro = { error: string } | null;

export async function registrarClub(
  _estadoPrevio: EstadoRegistro,
  formData: FormData,
): Promise<EstadoRegistro> {
  const tValidacion = await getTranslations("auth.validacion");
  const nombre = String(formData.get("nombre") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const confirmarPassword = String(formData.get("confirmarPassword") ?? "");
  const aceptaTerminos = formData.get("aceptaTerminos") === "on";
  // Opcional y desmarcado: permiso para enseñar su escudo en la portada.
  const escudoEnPortada = formData.get("escudoEnPortada") === "on";
  // 6 meses gratis si quedan plazas del país del club, venga de donde
  // venga (Rafael, 24/12/2026). Antes solo se daban a quien llegaba
  // desde apoyaclub.com/6mesesgratis: quien se registraba desde la
  // cabecera, el pie o «Crea tu cuenta» se quedaba con un mes aunque
  // quedaran plazas. Se comprueba aquí, no en el navegador.
  // De qué anuncio de la campaña llega, si llega de uno (?a=A).
  const origen = origenDeCampana(formData.get("origen"));

  // Código de su federación (migración 0069), opcional. Solo vale si la
  // federación existe y está activa: si no, se le avisa en vez de
  // registrarlo sin el descuento que cree que tiene.
  const codigoEscrito = String(formData.get("federacion") ?? "").trim();

  if (!nombre) {
    return { error: tValidacion("nombreClub") };
  }
  if (!email) {
    return { error: tValidacion("correo") };
  }
  if (password.length < 8) {
    return { error: tValidacion("passwordCorta") };
  }
  if (password !== confirmarPassword) {
    return { error: tValidacion("noCoinciden") };
  }
  if (!aceptaTerminos) {
    return { error: tValidacion("aceptarCondiciones") };
  }

  const origin = (await headers()).get("origin");
  const locale = await getLocale();
  const supabase = await createClient();
  // El país del club (lo elige al registrarse). Si llega algo raro, el
  // del idioma de la web.
  const paisElegido = formData.get("pais");
  const pais = esPaisValido(paisElegido) ? paisElegido : paisDelIdioma(locale);

  // El código tiene que ser de una federación activa de su mismo país:
  // el precio (euros o reales) y la parte de la federación van por país.
  let federacion: { codigo: string; nombre: string } | null = null;
  if (codigoEscrito) {
    const encontrada = normalizarCodigoFederacion(codigoEscrito)
      ? await buscarFederacionActiva(createAdminClient(), codigoEscrito)
      : null;
    if (!encontrada || encontrada.pais !== pais) {
      return { error: tValidacion("codigoFederacion") };
    }
    federacion = { codigo: encontrada.codigo, nombre: encontrada.nombre };
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { name: nombre, role: "club", idioma: locale },
      emailRedirectTo: `${origin}/${locale}/auth/callback`,
    },
  });

  if (error) {
    return { error: await mensajeErrorAuth(error.message) };
  }

  // El rol se guarda en app_metadata (solo modificable con la clave de
  // servicio) para que no pueda alterarlo el propio usuario.
  if (data.user) {
    try {
      const admin = createAdminClient();
      const piloto = ((await plazasPilotoDisponibles(admin, pais)) ?? 0) > 0;
      await admin.auth.admin.updateUserById(data.user.id, {
        // `piloto` también aquí y no en `user_metadata`: el propio
        // usuario puede cambiar su `user_metadata`, y así se daría 6
        // meses gratis él solo (migración 0057).
        // `origen_campana`, en el mismo sitio y por lo mismo: es un dato
        // para el administrador que el club no tiene que poder cambiar.
        app_metadata: {
          role: "club",
          ...(piloto ? { piloto: true } : {}),
          ...(origen ? { origen_campana: origen } : {}),
          // La federación, aquí y no en `user_metadata`: decide su precio
          // (20 % menos en el anual), su prueba (2 meses) y a qué
          // federación se le paga su parte. El club no la puede cambiar.
          ...(federacion ? { federacion: federacion.codigo } : {}),
          // Aquí y no en `user_metadata` por lo mismo que el piloto: es
          // lo que decide qué representante lo lleva (y cobra por él).
          pais,
          // Todavía no hay fila del club: la base de datos lo copia a
          // `clubs.escudo_en_portada` cuando se crea (migración 0062).
          ...(escudoEnPortada ? { escudo_en_portada: true } : {}),
        },
      });
      // Registro del consentimiento (Fase 11): se hace con el cliente
      // admin porque, con la confirmación de email activada, todavía
      // no hay sesión (RLS bloquearía el insert con el cliente normal).
      await registrarConsentimiento(admin, data.user.id, CONSENT_TYPES.termsAndPrivacy, LEGAL_VERSIONS.terms);
      if (escudoEnPortada) {
        await registrarConsentimiento(admin, data.user.id, CONSENT_TYPES.clubLogoShowcase, LEGAL_VERSIONS.clubLogoShowcase);
      }
      // Aviso a info@. Solo si la cuenta es nueva: con un correo ya
      // registrado, Supabase devuelve un usuario sin identidades.
      if ((data.user.identities?.length ?? 0) > 0) {
        await avisarAlEquipo({
          asunto: `🆕 Nuevo club: ${nombre}`,
          lineas: [
            `Club: ${nombre}`,
            `Correo: ${email}`,
            `País: ${NOMBRE_DEL_PAIS[pais]} · web en /${locale}`,
            piloto
              ? "Con los 6 meses gratis (programa piloto)."
              : federacion
                ? "Con los 2 meses gratis de su federación."
                : "Con el mes de prueba normal.",
            origen ? `Viene de la campaña: ${origen}` : null,
            federacion ? `Con el código de federación ${federacion.codigo} (${federacion.nombre}).` : null,
            "Todavía tiene que confirmar el correo.",
          ],
        });
      }
    } catch {
      return {
        error:
          tValidacion("problemaTecnico"),
      };
    }
  }

  return redirect({ href: "/revisa-tu-correo", locale });
}
