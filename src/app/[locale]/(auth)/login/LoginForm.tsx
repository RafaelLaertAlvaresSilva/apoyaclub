"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useActionState } from "react";
import { AvisoError, AvisoExito } from "@/components/AvisoError";
import { BotonEnviar } from "@/components/BotonEnviar";
import { CLASES_CAMPO_ACCESO, CampoContrasena } from "@/components/CampoContrasena";
import { iniciarSesion } from "./actions";

export function LoginForm() {
  const t = useTranslations("auth.login");
  const tComun = useTranslations("auth.comun");
  const searchParams = useSearchParams();

  // Los avisos que llegan por la URL después de verificar el correo o
  // cambiar la contraseña.
  const MENSAJES_EXITO: Record<string, string> = {
    "password-actualizada": t("passwordActualizada"),
    "email-verificado": t("emailVerificado"),
  };

  // Avisos que llegan cuando la web ha tenido que devolver a alguien
  // aquí, para que no se quede mirando el formulario sin saber por qué.
  const MENSAJES_MOTIVO: Record<string, string> = {
    "sesion-sin-rol": t("sesionSinRol"),
  };

  const next = searchParams.get("next");
  const mensajeExito = searchParams.get("mensaje");
  const motivo = searchParams.get("motivo");

  const [estado, formAction] = useActionState(iniciarSesion, null);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900">{t("titulo")}</h1>
        <p className="mt-1 text-sm text-zinc-500">{t("subtitulo")}</p>
      </div>

      <form action={formAction} className="space-y-4">
        {next && <input type="hidden" name="next" value={next} />}

        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-zinc-700">
            {tComun("email")}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={CLASES_CAMPO_ACCESO}
          />
        </div>

        <CampoContrasena
          id="password"
          name="password"
          etiqueta={tComun("password")}
          autoComplete="current-password"
        >
          {/* Debajo del campo y no al lado de su etiqueta: aquí es donde
              se mira cuando la contraseña no entra. */}
          <div className="mt-1.5">
            <Link
              href="/recuperar-password"
              className="text-sm font-medium text-teal-700 hover:underline"
            >
              {t("olvidadaLarga")}
            </Link>
          </div>
        </CampoContrasena>

        {mensajeExito && <AvisoExito mensaje={MENSAJES_EXITO[mensajeExito]} />}
        {motivo && MENSAJES_MOTIVO[motivo] && <AvisoError mensaje={MENSAJES_MOTIVO[motivo]} />}
        <AvisoError mensaje={estado?.error} />

        <BotonEnviar>{t("boton")}</BotonEnviar>
      </form>

      <div className="space-y-1 text-center text-sm text-zinc-500">
        <p>{t("sinCuenta")}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/registro-club" className="font-medium text-accion-tinta hover:underline">
            {t("registrarClub")}
          </Link>
          {/* La salida para quien se registró y nunca recibió el correo.
              Antes solo se llegaba a esa pantalla justo después de
              registrarse: quien cerraba la pestaña se quedaba fuera. */}
          <Link href="/revisa-tu-correo" className="font-medium text-accion-tinta hover:underline">
            {t("noMeLlego")}
          </Link>
        </div>
        {/* Las empresas ya pueden tener cuenta (guardados, ficha,
            ofertas), así que aquí no se les dice que no la necesitan:
            se explica para qué sirve y se deja a mano el buscador, que
            sigue sin pedirla. */}
        <p className="text-xs text-zinc-500">
          {t("eresEmpresa")}{" "}
          <Link href="/buscar" className="font-medium text-accion-tinta hover:underline">
            {t("buscarClubesSinCuenta")}
          </Link>
        </p>
      </div>
    </div>
  );
}
