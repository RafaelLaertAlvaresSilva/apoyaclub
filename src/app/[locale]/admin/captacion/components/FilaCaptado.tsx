"use client";

import { useState, useTransition } from "react";
import { esMovilEspanol, type ClubCaptado } from "@/lib/captacion";
import { DEPORTES } from "@/lib/deportes";
import { CLASES_ESTADO, ESTADOS, fechaDelPaso } from "@/lib/prospectos";
import { enlaceDeWhatsApp, numeroParaWhatsApp } from "@/lib/whatsapp";
import {
  borrarCaptado,
  buscarRedesCaptado,
  cambiarEstadoCaptado,
  cambiarProximoPasoCaptado,
  guardarDatosCaptado,
  marcarContactadoCaptado,
} from "../actions";
import { ETIQUETA_CAPTACION } from "./etiquetas";

const clasesCampo =
  "w-full rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-sm text-zinc-900 outline-none focus:border-teal-600";

/** El primer mensaje de Rafael a un club. Corto, de persona a persona, sin promesas. */
export function mensajeAlClub(nombre: string, insistir: boolean): string {
  return insistir
    ? `¡Hola! Soy Rafael, de ApoyaClub. Os escribí hace unos días por el ${nombre}. ¿Os viene bien que os llame esta semana? Son cinco minutos. ¡Gracias!`
    : `¡Hola! Soy Rafael Alvares, de ApoyaClub (apoyaclub.com). Ayudamos a clubes como el ${nombre} a buscar patrocinadores en su zona: la página del club, el dossier para cada empresa y la lista de negocios a los que escribir. ¿Os puedo llamar un momento para contároslo?`;
}

function Icono({ d }: { d: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

/** Un club de la libreta de captación, con todo lo que Rafael hace con él. */
export function FilaCaptado({ club, hoy }: { club: ClubCaptado; hoy: string }) {
  const [editando, setEditando] = useState(false);
  const [aviso, setAviso] = useState<string | null>(null);
  const [pendiente, empezar] = useTransition();
  const abierto = ["pendiente", "contactado", "interesado"].includes(club.estado);
  const toca = abierto && club.proximoPaso !== null && club.proximoPaso <= hoy;
  const insistir = club.estado !== "pendiente";
  const deporte = DEPORTES.find((d) => d.clave === club.deporte)?.nombre ?? club.deporte;

  const numero = abierto && esMovilEspanol(club.telefono) ? numeroParaWhatsApp(club.telefono, "ES") : null;
  const whatsapp = numero ? enlaceDeWhatsApp(numero, mensajeAlClub(club.nombre, insistir)) : null;
  const correo = club.email
    ? `mailto:${club.email}?subject=${encodeURIComponent(`ApoyaClub · patrocinadores para el ${club.nombre}`)}&body=${encodeURIComponent(
        `${mensajeAlClub(club.nombre, insistir)}\n\nUn saludo,\nRafael Alvares\nApoyaClub · apoyaclub.com`,
      )}`
    : null;
  const marcar = () => empezar(() => marcarContactadoCaptado(club.id));

  function guardar(formData: FormData) {
    const campo = (n: string) => String(formData.get(n) ?? "");
    empezar(async () => {
      const r = await guardarDatosCaptado(club.id, {
        telefono: campo("telefono"),
        email: campo("email"),
        web: campo("web"),
        instagram: campo("instagram"),
        facebook: campo("facebook"),
        contacto: campo("contacto"),
        notas: campo("notas"),
        deporte: campo("deporte"),
        ciudad: campo("ciudad"),
        provincia: campo("provincia"),
      });
      if ("ok" in r) setEditando(false);
      else setAviso(r.error);
    });
  }

  return (
    <li className={`rounded-xl border bg-white p-4 ${toca ? "border-amber-300 ring-1 ring-amber-100" : "border-zinc-200"}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-semibold text-zinc-900">{club.nombre}</p>
            <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${CLASES_ESTADO[club.estado]}`}>
              {ETIQUETA_CAPTACION[club.estado]}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-zinc-500">
            {[deporte, club.ciudad, club.provincia].filter(Boolean).join(" · ")}
            {club.contactoNombre ? ` · ${club.contactoNombre}` : ""}
          </p>
          {club.federacion && (
            <p className="mt-0.5 text-xs text-zinc-500">
              Federado en {club.federacion}
              {club.equipos ? ` · ${club.equipos} ${club.equipos === 1 ? "equipo" : "equipos"} esta temporada` : ""}
            </p>
          )}
        </div>
        <div className="flex gap-3 text-xs">
          <button type="button" onClick={() => setEditando((v) => !v)} className="font-semibold text-teal-700 hover:underline">
            {editando ? "Cerrar" : "Editar datos"}
          </button>
          <button
            type="button"
            onClick={() => window.confirm(`¿Borrar «${club.nombre}» de la lista?`) && empezar(() => borrarCaptado(club.id))}
            className="text-zinc-400 hover:text-red-600"
          >
            Borrar
          </button>
        </div>
      </div>

      {/* Los contactos: lo que Rafael viene a usar aquí. */}
      <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
        {club.telefono && (
          <a href={`tel:${club.telefono.replace(/\s+/g, "")}`} className="inline-flex items-center gap-1.5 rounded-lg bg-brand-teal-dark px-3 py-1.5 font-semibold text-sobre-color hover:bg-brand-navy">
            <Icono d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
            {club.telefono}
          </a>
        )}
        {whatsapp && (
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={marcar} className="inline-flex items-center gap-1.5 rounded-lg bg-[#1f9d55] px-3 py-1.5 font-semibold hover:bg-[#178246]" style={{ color: "#FFFFFF" }}>
            <Icono d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
            {insistir ? "Volver a escribir" : "WhatsApp"}
          </a>
        )}
        {correo && (
          <a href={correo} onClick={marcar} className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 px-3 py-1.5 font-semibold text-zinc-700 hover:border-teal-500 hover:text-teal-700">
            <Icono d="M4 4h16v16H4zM22 6l-10 7L2 6" />
            {club.email}
          </a>
        )}
        {club.web && (
          <a href={club.web} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-zinc-300 px-3 py-1.5 font-semibold text-zinc-700 hover:border-teal-500 hover:text-teal-700">
            Web
          </a>
        )}
        {club.instagram && (
          <a href={club.instagram} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-zinc-300 px-3 py-1.5 font-semibold text-zinc-700 hover:border-teal-500 hover:text-teal-700">
            Instagram
          </a>
        )}
        {club.facebook && (
          <a href={club.facebook} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-zinc-300 px-3 py-1.5 font-semibold text-zinc-700 hover:border-teal-500 hover:text-teal-700">
            Facebook
          </a>
        )}
        {club.web && (!club.email || !club.instagram || !club.facebook) && (
          <button
            type="button"
            disabled={pendiente}
            onClick={() =>
              empezar(async () => {
                const r = await buscarRedesCaptado(club.id);
                setAviso("error" in r ? r.error : r.encontrados > 0 ? `Encontrados ${r.encontrados} datos nuevos en su web.` : "Su web no tiene más datos de contacto a la vista.");
              })
            }
            className="rounded-lg px-2 py-1.5 font-semibold text-teal-700 hover:underline disabled:opacity-60"
          >
            {pendiente ? "Leyendo su web…" : "Buscar correo y redes en su web"}
          </button>
        )}
        {!club.telefono && !club.email && !club.instagram && !club.facebook && (
          <span className="text-zinc-400">Sin datos de contacto: añádelos en «Editar datos».</span>
        )}
      </div>
      {aviso && <p className="mt-2 text-xs text-zinc-600">{aviso}</p>}

      {club.notas && !editando && <p className="mt-2 whitespace-pre-line text-sm text-zinc-600">{club.notas}</p>}

      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-zinc-100 pt-3">
        <label className="text-xs text-zinc-500">
          Volver a llamar el{" "}
          <input
            type="date"
            defaultValue={club.proximoPaso ?? ""}
            onChange={(e) => empezar(() => cambiarProximoPasoCaptado(club.id, e.target.value))}
            className="ml-1 rounded-lg border border-zinc-300 px-2 py-1 text-xs text-zinc-700"
          />
        </label>
        {toca && club.proximoPaso && (
          <span className="text-xs font-medium text-amber-700">Toca hoy · era el {fechaDelPaso(club.proximoPaso)}</span>
        )}
        <span className="mx-1 hidden h-4 w-px bg-zinc-200 sm:block" />
        {ESTADOS.filter((e) => e.id !== club.estado).map((e) => (
          <button
            key={e.id}
            type="button"
            onClick={() => empezar(() => cambiarEstadoCaptado(club.id, e.id))}
            className="rounded-lg border border-zinc-300 px-2.5 py-1 text-xs font-medium text-zinc-600 hover:border-teal-500 hover:text-teal-700"
          >
            {ETIQUETA_CAPTACION[e.id]}
          </button>
        ))}
      </div>

      {editando && (
        <form action={guardar} className="mt-3 grid gap-3 rounded-lg bg-zinc-50 p-3 sm:grid-cols-3">
          {(
            [
              ["telefono", "Teléfono", club.telefono],
              ["email", "Correo", club.email],
              ["contacto", "Con quién hablar", club.contactoNombre],
              ["web", "Web", club.web],
              ["instagram", "Instagram", club.instagram],
              ["facebook", "Facebook", club.facebook],
              ["ciudad", "Ciudad", club.ciudad],
              ["provincia", "Provincia", club.provincia],
            ] as const
          ).map(([nombre, etiqueta, valor]) => (
            <label key={nombre} className="text-xs font-semibold text-zinc-600">
              {etiqueta}
              <input name={nombre} defaultValue={valor ?? ""} className={`mt-1 ${clasesCampo}`} />
            </label>
          ))}
          <label className="text-xs font-semibold text-zinc-600">
            Deporte
            <select name="deporte" defaultValue={club.deporte ?? ""} className={`mt-1 ${clasesCampo}`}>
              <option value="">Sin deporte</option>
              {DEPORTES.map((d) => (
                <option key={d.clave} value={d.clave}>
                  {d.nombre}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs font-semibold text-zinc-600 sm:col-span-3">
            Notas
            <textarea name="notas" rows={2} defaultValue={club.notas ?? ""} className={`mt-1 ${clasesCampo}`} />
          </label>
          <button type="submit" disabled={pendiente} className="self-start rounded-lg bg-accion px-4 py-1.5 text-sm font-semibold text-sobre-color hover:bg-accion-fuerte disabled:opacity-60">
            Guardar
          </button>
        </form>
      )}
    </li>
  );
}
