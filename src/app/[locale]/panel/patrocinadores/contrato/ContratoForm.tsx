"use client";
import { BotonInformacion } from "@/components/BotonInformacion";

import { useLocale, useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";
import { Link } from "@/i18n/navigation";

type Props = {
  nombreDelClub: string;
  ciudadDelClub: string;
  /** El escudo que el club tiene subido en Identidad, si lo tiene. */
  escudoUrl: string | null;
  patrocinadores: string[];
  /** Lo apuntado en Tareas para cada empresa (clave en minúsculas). */
  tareasPorEmpresa: Record<string, string[]>;
};

const clasesInput =
  "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-base text-zinc-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-200";

function Campo({ etiqueta, ayuda, children }: { etiqueta: string; ayuda?: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-sm font-semibold text-zinc-800">
        {etiqueta}
        {ayuda && (
          <>
            {" "}
            <BotonInformacion texto={ayuda} />
          </>
        )}
      </span>
      {children}
    </label>
  );
}

function Bloque({ numero, titulo, children }: { numero: number; titulo: string; children: ReactNode }) {
  return (
    <section className="tonal tonal-auto rounded-xl border border-(--tono-borde) border-l-[6px] border-l-(--tono-fuerte) bg-white p-5 shadow-sm sm:p-6">
      <h2 className="flex items-center gap-3 text-lg font-bold text-zinc-900">
        <span className="flex size-8 items-center justify-center rounded-full bg-(--tono-fuerte) text-sm font-extrabold text-sobre-color">
          {numero}
        </span>
        {titulo}
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">{children}</div>
    </section>
  );
}

/**
 * El formulario del modelo de contrato. Todo es opcional salvo el tipo y
 * los dos nombres: lo que falte sale como «[a completar]» en el Word.
 * No se puede descargar sin marcar que el club lo revisará con un
 * abogado o un gestor antes de mandarlo (pedido por Rafael, 2/12/2026).
 */
export function ContratoForm({ nombreDelClub, ciudadDelClub, escudoUrl, patrocinadores, tareasPorEmpresa }: Props) {
  const t = useTranslations("panel.contrato");
  const locale = useLocale();
  const [tipo, setTipo] = useState<"dinero" | "servicio">("dinero");
  const [pago, setPago] = useState<"unico" | "plazos">("unico");
  const [empresa, setEmpresa] = useState("");
  const [contraprestaciones, setContraprestaciones] = useState("");

  const tareasDeLaEmpresa = tareasPorEmpresa[empresa.trim().toLowerCase()] ?? [];

  return (
    <form
      action={`/${locale}/panel/patrocinadores/contrato/descargar`}
      method="post"
      className="flex flex-col gap-6"
    >
      {/* El aviso, lo primero y bien visible. */}
      <div className="rounded-xl border-2 border-amber-300 bg-amber-50 p-5 text-amber-900">
        <p className="font-bold">{t("aviso.titulo")}</p>
        <p className="mt-2 text-sm leading-relaxed">{t("aviso.texto")}</p>
        <p className="mt-2 text-sm leading-relaxed">{t("aviso.apoyaclub")}</p>
      </div>

      <section className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-bold text-zinc-900">{t("tipo.titulo")}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {(["dinero", "servicio"] as const).map((opcion) => (
            <label
              key={opcion}
              className={`flex cursor-pointer flex-col gap-1 rounded-xl border-2 p-4 transition-colors ${
                tipo === opcion ? "border-teal-600 bg-teal-50" : "border-zinc-200 hover:border-zinc-300"
              }`}
            >
              <span className="flex items-center gap-2 font-bold text-zinc-900">
                <input
                  type="radio"
                  name="tipo"
                  value={opcion}
                  checked={tipo === opcion}
                  onChange={() => setTipo(opcion)}
                  className="h-4 w-4 text-teal-600"
                />
                {t(`tipo.${opcion}`)}
              </span>
              <span className="pl-6 text-sm text-zinc-600">{t(`tipo.${opcion}Ayuda`)}</span>
            </label>
          ))}
        </div>
      </section>

      <Bloque numero={1} titulo={t("club.titulo")}>
        {/* El escudo arriba a la derecha del contrato (Rafael,
            2/12/2026). Se usa el que ya tiene subido en Identidad. */}
        <div className="flex items-center gap-4 rounded-lg border border-zinc-200 bg-zinc-50 p-3 sm:col-span-2">
          {escudoUrl ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={escudoUrl} alt="" className="size-14 flex-none rounded-md bg-white object-contain p-1" />
              <label className="flex items-start gap-2 text-sm text-zinc-800">
                <input type="checkbox" name="conEscudo" defaultChecked className="mt-0.5 h-4 w-4 flex-none text-teal-600" />
                <span>
                  <span className="font-semibold">{t("escudo.poner")}</span>
                  <span className="block text-xs text-zinc-500">{t("escudo.ayuda")}</span>
                </span>
              </label>
            </>
          ) : (
            <p className="text-sm text-zinc-700">
              {t("escudo.sinEscudo")}{" "}
              <Link href="/panel/perfil#identidad" className="font-semibold text-teal-800 underline">
                {t("escudo.subir")}
              </Link>
            </p>
          )}
        </div>
        <Campo etiqueta={t("nombre")}>
          <input name="clubNombre" required defaultValue={nombreDelClub} maxLength={160} className={clasesInput} />
        </Campo>
        <Campo etiqueta={t("nif")} ayuda={t("nifAyuda")}>
          <input name="clubNif" maxLength={40} className={clasesInput} />
        </Campo>
        <Campo etiqueta={t("domicilio")}>
          <input name="clubDomicilio" maxLength={240} className={clasesInput} />
        </Campo>
        <Campo etiqueta={t("representante")} ayuda={t("representanteAyudaClub")}>
          <input name="clubRepresentante" maxLength={160} className={clasesInput} />
        </Campo>
        <Campo etiqueta={t("cargo")}>
          <input name="clubCargo" maxLength={80} placeholder={t("cargoEjemploClub")} className={clasesInput} />
        </Campo>
      </Bloque>

      <Bloque numero={2} titulo={t("empresa.titulo")}>
        <Campo etiqueta={t("nombre")} ayuda={patrocinadores.length ? t("empresa.ayuda") : undefined}>
          <input
            name="empresaNombre"
            required
            list="patrocinadores-del-club"
            value={empresa}
            onChange={(e) => setEmpresa(e.target.value)}
            maxLength={160}
            className={clasesInput}
          />
          <datalist id="patrocinadores-del-club">
            {patrocinadores.map((nombre) => (
              <option key={nombre} value={nombre} />
            ))}
          </datalist>
        </Campo>
        <Campo etiqueta={t("nif")}>
          <input name="empresaNif" maxLength={40} className={clasesInput} />
        </Campo>
        <Campo etiqueta={t("domicilio")}>
          <input name="empresaDomicilio" maxLength={240} className={clasesInput} />
        </Campo>
        <Campo etiqueta={t("representante")}>
          <input name="empresaRepresentante" maxLength={160} className={clasesInput} />
        </Campo>
        <Campo etiqueta={t("cargo")}>
          <input name="empresaCargo" maxLength={80} placeholder={t("cargoEjemploEmpresa")} className={clasesInput} />
        </Campo>
      </Bloque>

      <Bloque numero={3} titulo={t(`aportacion.titulo.${tipo}`)}>
        {tipo === "dinero" ? (
          <>
            <Campo etiqueta={t("aportacion.importe")} ayuda={t("aportacion.importeAyuda")}>
              <input name="importe" maxLength={40} placeholder="1.200 €" className={clasesInput} />
            </Campo>
            <Campo etiqueta={t("aportacion.impuestos")}>
              <select name="impuestos" defaultValue="incluidos" className={clasesInput}>
                <option value="incluidos">{t("aportacion.impuestosIncluidos")}</option>
                <option value="aparte">{t("aportacion.impuestosAparte")}</option>
              </select>
            </Campo>
            <Campo etiqueta={t("aportacion.pago")}>
              <select
                name="pago"
                value={pago}
                onChange={(e) => setPago(e.target.value === "plazos" ? "plazos" : "unico")}
                className={clasesInput}
              >
                <option value="unico">{t("aportacion.pagoUnico")}</option>
                <option value="plazos">{t("aportacion.pagoPlazos")}</option>
              </select>
            </Campo>
            {pago === "unico" ? (
              <Campo etiqueta={t("aportacion.fechaPago")}>
                <input type="date" name="fechaPago" className={clasesInput} />
              </Campo>
            ) : (
              <Campo etiqueta={t("aportacion.plazos")} ayuda={t("aportacion.plazosAyuda")}>
                <input name="plazos" maxLength={600} className={clasesInput} />
              </Campo>
            )}
          </>
        ) : (
          <>
            <div className="sm:col-span-2">
              <Campo etiqueta={t("aportacion.servicio")} ayuda={t("aportacion.servicioAyuda")}>
                <textarea name="servicio" rows={3} maxLength={800} className={clasesInput} />
              </Campo>
            </div>
            <Campo etiqueta={t("aportacion.entrega")} ayuda={t("aportacion.entregaAyuda")}>
              <input name="entrega" maxLength={200} className={clasesInput} />
            </Campo>
            <Campo etiqueta={t("aportacion.valor")} ayuda={t("aportacion.valorAyuda")}>
              <input name="valorEstimado" maxLength={40} className={clasesInput} />
            </Campo>
          </>
        )}
      </Bloque>

      <Bloque numero={4} titulo={t("contraprestaciones.titulo")}>
        <div className="flex flex-col gap-2 sm:col-span-2">
          <Campo etiqueta={t("contraprestaciones.etiqueta")} ayuda={t("contraprestaciones.ayuda")}>
            <textarea
              name="contraprestaciones"
              rows={5}
              value={contraprestaciones}
              onChange={(e) => setContraprestaciones(e.target.value)}
              placeholder={t("contraprestaciones.ejemplo")}
              className={clasesInput}
            />
          </Campo>
          {tareasDeLaEmpresa.length > 0 && (
            <button
              type="button"
              onClick={() => setContraprestaciones(tareasDeLaEmpresa.join("\n"))}
              className="self-start rounded-lg border border-teal-300 bg-teal-50 px-3 py-1.5 text-sm font-semibold text-teal-800 hover:bg-teal-100"
            >
              {t("contraprestaciones.usarTareas", { n: tareasDeLaEmpresa.length })}
            </button>
          )}
        </div>
      </Bloque>

      <Bloque numero={5} titulo={t("condiciones.titulo")}>
        <Campo etiqueta={t("condiciones.inicio")}>
          <input type="date" name="inicio" className={clasesInput} />
        </Campo>
        <Campo etiqueta={t("condiciones.fin")}>
          <input type="date" name="fin" className={clasesInput} />
        </Campo>
        <Campo etiqueta={t("condiciones.exclusividad")} ayuda={t("condiciones.exclusividadAyuda")}>
          <input name="exclusividad" maxLength={200} className={clasesInput} />
        </Campo>
        <Campo etiqueta={t("condiciones.ciudad")} ayuda={t("condiciones.ciudadAyuda")}>
          <input name="ciudad" defaultValue={ciudadDelClub} maxLength={80} className={clasesInput} />
        </Campo>
      </Bloque>

      <section className="flex flex-col gap-4 rounded-xl border-2 border-amber-300 bg-amber-50 p-5">
        <label className="flex items-start gap-3 text-sm text-amber-900">
          <input type="checkbox" name="revisara" required className="mt-0.5 h-5 w-5 flex-none rounded border-amber-400 text-teal-600" />
          <span className="font-semibold">{t("confirmar")}</span>
        </label>
        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            name="formato"
            value="word"
            className="rounded-lg bg-accion px-5 py-2.5 font-semibold text-sobre-color hover:bg-accion-fuerte"
          >
            {t("descargarWord")}
          </button>
          <button
            type="submit"
            name="formato"
            value="pdf"
            className="rounded-lg border border-accion bg-white px-5 py-2.5 font-semibold text-teal-800 hover:bg-teal-50"
          >
            {t("descargarPdf")}
          </button>
        </div>
        <p className="text-xs text-amber-900/80">{t("consejoWord")}</p>
      </section>
    </form>
  );
}
