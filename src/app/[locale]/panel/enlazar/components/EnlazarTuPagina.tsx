"use client";

import { useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";

/** Los cuadrados de color con su icono (Lucide, licencia ISC). */
const ICONOS = {
  enlace: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",
  instagram:
    "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zM16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01",
  web: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M2 12h20M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",
} as const;

const COLORES = {
  enlace: "from-teal-500 to-teal-700",
  instagram: "from-pink-500 to-orange-400",
  web: "from-sky-500 to-indigo-600",
} as const;

export function EnlazarTuPagina({
  url,
  escondido,
  textoBio,
  srcSello,
  codigoSello,
}: {
  url: string;
  escondido: boolean;
  textoBio: string;
  srcSello: string;
  codigoSello: string;
}) {
  const t = useTranslations("panel.enlazar");

  return (
    <div className="flex flex-col gap-5">
      {escondido && (
        <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">{t("escondido")}</p>
      )}

      <Tarjeta icono="enlace" etiqueta={t("enlaceEtiqueta")} titulo={t("enlaceTitulo")} texto={t("enlaceTexto")}>
        <Copiable valor={url} />
      </Tarjeta>

      <Tarjeta icono="instagram" etiqueta={t("bioEtiqueta")} titulo={t("bioTitulo")} texto={t("bioAyuda")}>
        <Copiable valor={textoBio} />
      </Tarjeta>

      <Tarjeta icono="web" etiqueta={t("selloEtiqueta")} titulo={t("selloTitulo")} texto={t("selloAyuda")}>
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-4 rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-4">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">{t("asiSeVe")}</span>
            {/* eslint-disable-next-line @next/next/no-img-element -- es la misma imagen que verá la web del club */}
            <img src={srcSello} alt={t("selloTitulo")} width={220} height={64} />
          </div>
          <Copiable valor={codigoSello} multilinea textoBoton={t("copiarCodigo")} />
          <p className="text-sm leading-relaxed text-zinc-600">{t("selloDonde")}</p>
        </div>
      </Tarjeta>

      <p className="rounded-xl border border-teal-200 bg-teal-50/70 p-4 text-sm leading-relaxed text-zinc-700">{t("porQue")}</p>
    </div>
  );
}

function Tarjeta({
  icono,
  etiqueta,
  titulo,
  texto,
  children,
}: {
  icono: keyof typeof ICONOS;
  etiqueta: string;
  titulo: string;
  texto: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
      <div className="flex items-start gap-4">
        <span
          className={`flex size-11 flex-none items-center justify-center rounded-xl bg-gradient-to-br ${COLORES[icono]} text-sobre-color shadow-sm`}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
            <path d={ICONOS[icono]} />
          </svg>
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold uppercase tracking-wider text-accion-tinta">{etiqueta}</p>
          <h2 className="mt-0.5 text-lg font-bold text-titular">{titulo}</h2>
          <p className="mt-1 text-sm leading-relaxed text-zinc-600">{texto}</p>
        </div>
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Copiable({ valor, multilinea, textoBoton }: { valor: string; multilinea?: boolean; textoBoton?: string }) {
  const t = useTranslations("panel.enlazar");
  const [copiado, setCopiado] = useState(false);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(valor);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    } catch {
      // Sin permiso para el portapapeles: el texto está a la vista para copiarlo a mano.
    }
  }

  const boton = (
    <button
      type="button"
      onClick={copiar}
      className="inline-flex flex-none items-center justify-center gap-2 rounded-lg bg-accion px-4 py-2.5 text-sm font-semibold text-sobre-color transition-colors hover:bg-accion-fuerte"
    >
      {copiado ? `✓ ${t("copiado")}` : (textoBoton ?? t("copiar"))}
    </button>
  );

  if (multilinea) {
    return (
      <div className="flex flex-col items-start gap-3">
        <textarea
          readOnly
          value={valor}
          rows={4}
          onFocus={(e) => e.currentTarget.select()}
          className="w-full resize-none rounded-lg border border-zinc-300 bg-zinc-50 p-3 font-mono text-xs text-zinc-700"
        />
        {boton}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <input
        readOnly
        value={valor}
        onFocus={(e) => e.currentTarget.select()}
        className="w-full min-w-0 rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-2.5 text-sm text-zinc-800"
      />
      {boton}
    </div>
  );
}
