"use client";

import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useActionState, useState } from "react";
import { AvisoError } from "@/components/AvisoError";
import { BotonEnviar } from "@/components/BotonEnviar";
import { CLASES_CAMPO_ACCESO, CampoContrasena } from "@/components/CampoContrasena";
import { pareceUnClub } from "@/lib/parece-un-club";
import { PAISES, paisDelIdioma } from "@/lib/paises";
import { registrarEmpresa } from "./actions";

export function RegistroEmpresaForm({ desdeRed = false }: { desdeRed?: boolean }) {
  const t = useTranslations("auth.registroEmpresa");
  const tComun = useTranslations("auth.comun");
  // El país de la empresa decide en qué web sale en «Empresas que
  // ayudan» (migración 0070). Marcado el del idioma, que es lo normal.
  const paisInicial = paisDelIdioma(useLocale());
  const [estado, formAction] = useActionState(registrarEmpresa, null);
  const [nombre, setNombre] = useState("");
  const avisoDeClub = pareceUnClub(nombre);

  return (
    <div className="space-y-6">
      {/* Solo el título, bien visible (Rafael, 21/12/2026: con los dos
          recuadros de antes —«¿Eres un club?» y «no hace falta
          cuenta»— había demasiado texto y un amigo suyo se confundió).
          Si el nombre parece de un club, el aviso sale debajo del
          campo; y abajo del todo sigue el enlace al registro de clubes. */}
      <div className="text-center">
        <span className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-brand-teal-light text-accion-tinta">
          <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" />
          </svg>
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-titular">{t("titulo")}</h1>
        <p className="mt-2 text-base text-zinc-600">{t("subtitulo")}</p>
      </div>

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
