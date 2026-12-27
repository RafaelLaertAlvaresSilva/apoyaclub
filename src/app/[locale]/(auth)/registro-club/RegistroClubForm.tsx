"use client";

import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useActionState } from "react";
import { AvisoError } from "@/components/AvisoError";
import { BotonEnviar } from "@/components/BotonEnviar";
import { BotonInformacion } from "@/components/BotonInformacion";
import { CLASES_CAMPO_ACCESO, CampoContrasena } from "@/components/CampoContrasena";
import { PAISES, paisDelIdioma } from "@/lib/paises";
import { registrarClub } from "./actions";

export function RegistroClubForm({
  piloto = false,
  origen = null,
  pedirFederacion = false,
  codigoFederacion = null,
}: {
  piloto?: boolean;
  origen?: string | null;
  /** Si hay alguna federación activa (migración 0069). */
  pedirFederacion?: boolean;
  /** El código que llega en el enlace de la federación (?f=), ya puesto. */
  codigoFederacion?: string | null;
}) {
  const t = useTranslations("auth.registroClub");
  const tComun = useTranslations("auth.comun");
  const [estado, formAction] = useActionState(registrarClub, null);
  // Marcado de antemano el del idioma de la web, que es lo normal; se
  // pregunta igualmente porque el país es del club, no del idioma.
  const paisInicial = paisDelIdioma(useLocale());

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900">
          {t("titulo")}
        </h1>
        {/* En el piloto no: dice "el primer mes es gratis" y el
            recuadro de abajo dice 6 meses. */}
        {/* Con el enlace de su federación, sin texto debajo del título
            (Rafael, 27/12/2026): «el primer mes es gratis» no sería verdad. */}
        {!piloto && !codigoFederacion && <p className="mt-1 text-sm text-zinc-500">{t("subtitulo")}</p>}
      </div>

      {piloto && (
        <div className="rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-900">
          <p className="font-bold">{t("pilotoTitulo")}</p>
          <p className="mt-1">{t("pilotoTexto")}</p>
        </div>
      )}

      <form action={formAction} className="space-y-4">
        {piloto && <input type="hidden" name="piloto" value="1" />}
        {origen && <input type="hidden" name="origen" value={origen} />}
        <div>
          <label htmlFor="nombre" className="mb-1 block text-sm font-medium text-zinc-700">
            {t("nombre")}
          </label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            required
            autoComplete="organization"
            className={CLASES_CAMPO_ACCESO}
          />
        </div>

        <div>
          <label htmlFor="pais" className="mb-1 block text-sm font-medium text-zinc-700">
            {t("pais")}
          </label>
          <select id="pais" name="pais" defaultValue={paisInicial} className={CLASES_CAMPO_ACCESO}>
            {PAISES.map((pais) => (
              <option key={pais} value={pais}>
                {t(`paises.${pais}`)}
              </option>
            ))}
          </select>
        </div>

        {pedirFederacion && (
          <div>
            <label htmlFor="federacion" className="mb-1 flex items-center gap-2 text-sm font-medium text-zinc-700">
              {t("federacion")}
              <BotonInformacion texto={t("federacionAyuda")} />
            </label>
            <input
              id="federacion"
              name="federacion"
              type="text"
              defaultValue={codigoFederacion ?? ""}
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              maxLength={20}
              className={CLASES_CAMPO_ACCESO}
            />
          </div>
        )}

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
          autoComplete="new-password"
          minLength={8}
          ayuda={tComun("minimoCaracteres")}
        />

        <CampoContrasena
          id="confirmarPassword"
          name="confirmarPassword"
          etiqueta={tComun("confirmarPassword")}
          autoComplete="new-password"
        />

        <label className="flex items-start gap-2 text-sm text-zinc-600">
          <input
            type="checkbox"
            name="aceptaTerminos"
            required
            className="mt-0.5 h-4 w-4 rounded border-zinc-300 text-teal-600 focus:ring-accion-tinta"
          />
          <span>
            {tComun("aceptoParte1")}{" "}
            <Link href="/condiciones-de-uso" target="_blank" className="font-medium text-teal-700 hover:underline">
              {tComun("condiciones")}
            </Link>{" "}
            {tComun("aceptoParte2")}{" "}
            <Link href="/privacidad" target="_blank" className="font-medium text-teal-700 hover:underline">
              {tComun("privacidad")}
            </Link>
            .
          </span>
        </label>

        {/* Opcional y desmarcado: sin permiso no se enseña el escudo de
            nadie en la portada (migración 0062). Se puede cambiar luego
            en el panel. */}
        <label className="flex items-start gap-2 text-sm text-zinc-600">
          <input
            type="checkbox"
            name="escudoEnPortada"
            className="mt-0.5 h-4 w-4 rounded border-zinc-300 text-teal-600 focus:ring-accion-tinta"
          />
          <span>
            {t("escudoEnPortada")}
            <span className="mt-0.5 block text-xs text-zinc-500">{t("escudoEnPortadaAyuda")}</span>
          </span>
        </label>

        <AvisoError mensaje={estado?.error} />

        <BotonEnviar>{t("boton")}</BotonEnviar>
      </form>

      <div className="space-y-2 text-center text-sm text-zinc-500">
        {/* La salida para quien ha llegado aquí por error. El formulario
            de la empresa lleva desde siempre el enlace simétrico hacia
            este; este se quedó sin el suyo, con el texto ya traducido y
            sin pintar, así que una empresa que caía en esta página no
            tenía forma de salir más que volviendo atrás. */}
        <p>
          {t("eresEmpresa")}{" "}
          <Link href="/registro-empresa" className="font-medium text-teal-700 hover:underline">
            {t("registrateAqui")}
          </Link>
        </p>
        <p>
          {tComun("yaTienesCuenta")}{" "}
          <Link href="/login" className="font-medium text-teal-700 hover:underline">
            {tComun("iniciaSesion")}
          </Link>
        </p>
      </div>
    </div>
  );
}
