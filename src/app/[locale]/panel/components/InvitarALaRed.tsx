"use client";

import { BotonInformacion } from "@/components/BotonInformacion";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";

/**
 * «Invita a tus patrocinadores a la red de empresas» (migración 0063),
 * en Perfil → Patrocinadores.
 *
 * Rafael, 29/11/2026: la invitación sale del club. Por eso no es un
 * correo de ApoyaClub: el club copia el mensaje o lo abre en su
 * WhatsApp y se lo manda él a quien quiera. A las empresas que ya
 * recibieron el agradecimiento se les prometió que no habría un
 * segundo correo, y así no lo hay; el agradecimiento de las nuevas ya
 * lleva la invitación dentro.
 */
export function InvitarALaRed() {
  const t = useTranslations("panel.perfil2.invitarRed");
  const locale = useLocale();
  const [copiado, setCopiado] = useState(false);

  const enlace = `https://apoyaclub.com/${locale}/red-de-empresas`;
  const mensaje = t("mensaje", { enlace });

  async function copiar() {
    try {
      await navigator.clipboard.writeText(mensaje);
      setCopiado(true);
      window.setTimeout(() => setCopiado(false), 2500);
    } catch {
      // Sin permiso para copiar: el texto está a la vista y se puede
      // seleccionar a mano.
    }
  }

  return (
    <div className="mb-6 rounded-xl border border-teal-200 bg-teal-50 p-4">
      <p className="font-semibold text-zinc-900">
        {t("titulo")} <BotonInformacion texto={t("texto")} />
      </p>
      <p className="mt-3 whitespace-pre-line rounded-lg border border-teal-100 bg-white p-3 text-sm text-zinc-700">
        {mensaje}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={copiar}
          className="rounded-lg bg-brand-teal-dark px-4 py-2 text-sm font-semibold text-sobre-color transition-colors hover:bg-brand-navy"
        >
          {copiado ? t("copiado") : t("copiar")}
        </button>
        <a
          href={`https://wa.me/?text=${encodeURIComponent(mensaje)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-teal-300 bg-white px-4 py-2 text-sm font-semibold text-accion-tinta transition-colors hover:bg-teal-100"
        >
          {t("whatsapp")}
        </a>
      </div>
      <p className="mt-3 text-xs text-zinc-500">{t("nota")}</p>
    </div>
  );
}
