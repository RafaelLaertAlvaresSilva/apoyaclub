"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { useActionState, useState } from "react";
import { AvisoError } from "@/components/AvisoError";
import { BotonEnviar } from "@/components/BotonEnviar";
import { CLASES_CAMPO_ACCESO, CampoContrasena } from "@/components/CampoContrasena";
import { pareceUnClub } from "@/lib/parece-un-club";
import { registrarEmpresa } from "./actions";

export function RegistroEmpresaForm({ desdeRed = false }: { desdeRed?: boolean }) {
  const t = useTranslations("auth.registroEmpresa");
  const tComun = useTranslations("auth.comun");
  const [estado, formAction] = useActionState(registrarEmpresa, null);
  const [nombre, setNombre] = useState("");
  const avisoDeClub = pareceUnClub(nombre);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900">{t("titulo")}</h1>
        <p className="mt-1 text-sm text-zinc-500">{t("subtitulo")}</p>
      </div>

      {/* Antes que nada: este formulario no es para clubes. Un club se
          registró aquí por error el 20/12/2026 y no entendía por qué su
          cuenta no era de club. */}
      <div className="flex flex-col gap-3 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950 sm:flex-row sm:items-center sm:justify-between">
        <p>
          <strong>{t("soyClubTitulo")}</strong> {t("soyClubTexto")}
        </p>
        <Link
          href="/registro-club"
          className="shrink-0 rounded-md bg-amber-900 px-3 py-2 text-center font-semibold text-sobre-color hover:bg-amber-950"
        >
          {t("soyClubBoton")}
        </Link>
      </div>

      {/* Lo primero, para que nadie se registre creyendo que es
          obligatorio: no lo es. */}
      <p className="rounded-lg border border-teal-200 bg-teal-50 px-3 py-2 text-sm text-teal-900">
        {t.rich("sinCuentaAviso", {
          enlace: (texto) => (
            <Link href="/buscar" className="font-medium underline">
              {texto}
            </Link>
          ),
        })}
      </p>

      <form action={formAction} className="space-y-4">
        {desdeRed && <input type="hidden" name="desde" value="red" />}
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
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            aria-describedby={avisoDeClub ? "aviso-de-club" : undefined}
            className={CLASES_CAMPO_ACCESO}
          />
          {avisoDeClub && (
            <div id="aviso-de-club" className="mt-2 space-y-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-950">
              <p>{t("pareceClub")}</p>
              <Link href="/registro-club" className="inline-block font-semibold underline">
                {t("soyClubBoton")}
              </Link>
              <label className="flex items-start gap-2">
                <input
                  type="checkbox"
                  name="confirmaEmpresa"
                  required
                  className="mt-0.5 h-4 w-4 rounded border-amber-400 text-teal-600 focus:ring-accion-tinta"
                />
                <span>{t("confirmoEmpresa")}</span>
              </label>
            </div>
          )}
        </div>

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

        <AvisoError mensaje={estado?.error} />

        <BotonEnviar>{t("boton")}</BotonEnviar>
      </form>

      <div className="space-y-2 text-center text-sm text-zinc-500">
        <p>
          {t("eresClub")}{" "}
          <Link href="/registro-club" className="font-medium text-teal-700 hover:underline">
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
