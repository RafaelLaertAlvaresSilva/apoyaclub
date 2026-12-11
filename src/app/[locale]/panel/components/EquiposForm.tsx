"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useActionState, useState, useTransition } from "react";
import { AvisoError, AvisoExito } from "@/components/AvisoError";
import { AccionConConfirmacion } from "@/components/AccionConConfirmacion";
import { BotonEnviar } from "@/components/BotonEnviar";
import { DEPORTES, deporteDeLaLista, esDeporteDeRaqueta } from "@/lib/deportes";
import { tieneEjemplo } from "@/lib/ejemplos-club";
import { etiquetador } from "@/lib/etiquetas-traducidas";
import { etiquetaEquipo } from "@/lib/opportunities";
import type { ClubTeam } from "@/lib/types";
import { actualizarEquipo, agregarEquipo, eliminarEquipo, guardarFotoEquipo } from "../actions";
import { AvisoDerechosDeImagen } from "./AvisoDerechosDeImagen";
import { ImageUploader } from "./ImageUploader";
import { Campo, SeccionCard, clasesInput, clasesTextarea } from "./SeccionCard";

/** Los valores que se guardan tal cual (en español) en `club_teams.gender`. */
const SEXOS = ["Masculino", "Femenino", "Mixto"];

export function EquiposForm({ equipos, userId }: { equipos: ClubTeam[]; userId: string }) {
  const t = useTranslations("panel.perfil");
  const [estado, formAction] = useActionState(agregarEquipo, null);
  // Lo que se va eligiendo, para adaptar el formulario a los deportes de
  // raqueta: un club de tenis o de bádminton no tiene "cadetes" y
  // "sénior", tiene escuela, competición y socios.
  const [deporte, setDeporte] = useState("");
  const [categoria, setCategoria] = useState("");
  const [nivel, setNivel] = useState<"primer_equipo" | "cantera">("primer_equipo");
  const raqueta = esDeporteDeRaqueta(deporte);
  // Si su deporte tiene página de club de ejemplo (`/ejemplo/...`), se
  // la enseñamos: es lo que más anima a rellenar lo suyo.
  const claveDeporte = deporteDeLaLista(deporte)?.clave;
  const ejemplo = tieneEjemplo(claveDeporte) ? claveDeporte : null;
  const locale = useLocale();
  const grupos = raqueta ? (t.raw("gruposRaqueta") as { etiqueta: string; cantera: boolean }[]) : [];

  return (
    <SeccionCard
      titulo={t("equipos")}
      descripcion={t("anadeCadaEquipoDel")}
    >
      <div className="mb-4">
        <AvisoDerechosDeImagen />
      </div>

      {equipos.length > 0 && (
        <ul className="mb-6 divide-y divide-zinc-100 rounded-lg border border-zinc-200">
          {equipos.map((equipo) => (
            <FilaEquipo key={equipo.id} equipo={equipo} userId={userId} etiquetaEliminar={t("eliminar")} />
          ))}
        </ul>
      )}

      {/* La key cambia cuando se añade un equipo (revalidatePath refresca
          `equipos`), lo que remonta el formulario y limpia sus campos. */}
      <form key={equipos.length} action={formAction} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Campo etiqueta={t("deporte")}>
            <SelectorDeDeporte alCambiar={setDeporte} />
          </Campo>
          <Campo etiqueta={raqueta ? t("grupo") : t("categoria")}>
            <input
              name="category"
              value={categoria}
              onChange={(evento) => setCategoria(evento.target.value)}
              placeholder={raqueta ? t("categoriaRaqueta") : t("cadeteSenior")}
              className={clasesInput}
            />
          </Campo>
        </div>

        {ejemplo && (
          <a
            href={`/${locale}/ejemplo/${ejemplo}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm transition-colors hover:border-accion"
          >
            <span aria-hidden="true" className="flex size-9 flex-none items-center justify-center rounded-lg bg-accion text-sobre-color">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4.5 w-4.5">
                <path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0" />
              </svg>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-titular">{t("verEjemplo")} ↗</span>
              <span className="block text-zinc-600">{t("verEjemploAyuda")}</span>
            </span>
          </a>
        )}

        {/* En raqueta, los grupos de siempre a un clic. "Escuela" va como
            cantera, que es lo que entienden el buscador y las ideas. */}
        {raqueta && (
          <div className="rounded-xl border border-brand-teal/30 bg-brand-teal-light/40 p-4">
            <p className="text-sm text-zinc-700">{t("ayudaRaqueta")}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {grupos.map((grupo) => (
                <button
                  key={grupo.etiqueta}
                  type="button"
                  onClick={() => {
                    setCategoria(grupo.etiqueta);
                    setNivel(grupo.cantera ? "cantera" : "primer_equipo");
                  }}
                  aria-pressed={categoria === grupo.etiqueta}
                  className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                    categoria === grupo.etiqueta
                      ? "border-accion bg-accion text-sobre-color"
                      : "border-zinc-300 bg-white text-zinc-700 hover:border-accion hover:text-accion-tinta"
                  }`}
                >
                  {grupo.etiqueta}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <Campo etiqueta={t("genero")}>
            <SelectorDeSexo nombre="gender" />
          </Campo>
          <Campo etiqueta={raqueta ? t("numeroDeJugadoresRaqueta") : t("numeroDeJugadores")}>
            <input name="playerCount" type="number" min={0} className={clasesInput} />
          </Campo>
        </div>

        <Campo etiqueta={t("tipoDeEquipo")}>
          <select
            name="teamLevel"
            value={nivel}
            onChange={(evento) => setNivel(evento.target.value as "primer_equipo" | "cantera")}
            className={clasesInput}
          >
            <option value="primer_equipo">{raqueta ? t("primerEquipoRaqueta") : t("primerEquipo")}</option>
            <option value="cantera">{raqueta ? t("canteraRaqueta") : t("cantera")}</option>
          </select>
        </Campo>

        {/* Lo que de verdad le dice algo a una empresa. "Cadete" no
            significa nada fuera del mundillo; "Primera Autonómica,
            campeón provincial 2025" sí. */}
        <Campo etiqueta={t("enQueCompite")} ayuda={t("enQueCompiteAyuda")}>
          <input name="competitionLevel" maxLength={200} className={clasesInput} />
        </Campo>

        <Campo etiqueta={t("logrosEquipo")} ayuda={t("logrosEquipoAyuda")}>
          <textarea name="achievements" maxLength={1000} className={clasesTextarea} />
        </Campo>

        <AvisoError mensaje={estado && "error" in estado ? estado.error : null} />
        <AvisoExito mensaje={estado && "ok" in estado && estado.ok ? t("equipoAnadido") : null} />

        <BotonEnviar>{t("anadirEquipo")}</BotonEnviar>
      </form>
    </SeccionCard>
  );
}

/**
 * Un equipo de la lista, con su foto.
 *
 * La foto se guarda al subirla, sin pasar por el botón de guardar del
 * formulario de abajo: ese es para dar de alta un equipo nuevo, y
 * mezclar las dos cosas haría que subir una foto borrase lo que el club
 * estuviera escribiendo.
 */
function FilaEquipo({
  equipo,
  userId,
  etiquetaEliminar,
}: {
  equipo: ClubTeam;
  userId: string;
  etiquetaEliminar: string;
}) {
  const t = useTranslations("panel.perfil");
  const E = etiquetador(useTranslations("common.etiquetas"));
  const [errorFoto, setErrorFoto] = useState<string | null>(null);
  const [editando, setEditando] = useState(false);
  const [, iniciarTransicion] = useTransition();

  function guardar(url: string | null) {
    iniciarTransicion(async () => {
      const resultado = await guardarFotoEquipo(equipo.id, url);
      setErrorFoto(resultado && "error" in resultado ? (resultado.error ?? null) : null);
    });
  }

  return (
    <li className="flex flex-wrap items-center gap-4 px-4 py-3 text-sm">
      {equipo.photoUrl ? (
        <Image
          src={equipo.photoUrl}
          alt={t("fotoDe", { deporte: equipo.sport })}
          width={96}
          height={64}
          className="h-16 w-24 shrink-0 rounded-lg border border-zinc-200 object-cover"
          unoptimized
        />
      ) : (
        <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-lg border border-dashed border-zinc-300 bg-zinc-50 text-xs text-zinc-400">
          {t("sinFoto")}
        </div>
      )}

      {/* Con un ancho mínimo: en el móvil los datos bajan debajo de la
          foto en vez de quedar en una columna de una palabra. */}
      <div className="min-w-0 flex-1 basis-56">
        <p className="font-medium text-zinc-900">
          {E.deporte(equipo.sport)}
          {equipo.category ? ` · ${equipo.category}` : ""}
        </p>
        <p className="text-zinc-500">
          {equipo.teamLevel === "cantera" ? t("cantera") : t("primerEquipo")}
          {equipo.gender ? ` · ${SEXOS.includes(equipo.gender) ? t(`sexo.${equipo.gender}`) : equipo.gender}` : ""}
          {equipo.playerCount != null ? ` · ${t("jugadoresN", { n: equipo.playerCount })}` : ""}
        </p>
        {equipo.competitionLevel && (
          <p className="mt-0.5 text-zinc-600">{equipo.competitionLevel}</p>
        )}
        {equipo.achievements && (
          <p className="mt-0.5 whitespace-pre-line text-xs text-zinc-500">{equipo.achievements}</p>
        )}

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setEditando((abierto) => !abierto)}
            className="rounded-lg px-2 py-1 text-xs font-medium text-teal-700 transition-colors hover:bg-teal-50"
          >
            {editando ? t("cerrar") : t("editarDatos")}
          </button>
          <ImageUploader
            userId={userId}
            carpeta="equipos"
            label={equipo.photoUrl ? t("cambiarFoto") : t("subirFoto")}
            onSubido={async (url) => guardar(url)}
          />
          {equipo.photoUrl && (
            <button
              type="button"
              onClick={() => guardar(null)}
              className="rounded-lg px-2 py-1 text-xs font-medium text-zinc-500 transition-colors hover:bg-red-50 hover:text-red-700"
            >
              {t("quitarFoto")}
            </button>
          )}
        </div>

        {errorFoto && <p className="mt-2 text-xs text-red-700">{errorFoto}</p>}

        {editando && <EditorDeEquipo equipo={equipo} />}
      </div>

      <AccionConConfirmacion
        accion={eliminarEquipo}
        id={equipo.id}
        nombre={etiquetaEquipo(equipo) ?? equipo.sport}
        etiqueta={etiquetaEliminar}
        clases="text-sm font-medium text-red-600 hover:underline"
      />
    </li>
  );
}


/**
 * Las tres opciones normales, en un desplegable en vez de texto libre.
 *
 * Antes era una casilla abierta y salían "Masculino", "masculino", "M" y
 * "Masc." para lo mismo, así que separar la información de los equipos
 * masculinos y los femeninos —que es justo lo que una empresa quiere
 * mirar— no había manera. Lo que ya estuviera escrito se respeta: sale
 * como una opción más.
 */
function SelectorDeSexo({ nombre, valor }: { nombre: string; valor?: string | null }) {
  const t = useTranslations("panel.perfil");
  const normales = SEXOS;
  const guardado = valor ?? "";
  const conocido = guardado === "" || normales.includes(guardado);

  return (
    <select name={nombre} defaultValue={guardado} className={clasesInput}>
      <option value="">{t("sinEspecificar")}</option>
      {normales.map((opcion) => (
        <option key={opcion} value={opcion}>
          {t(`sexo.${opcion}`)}
        </option>
      ))}
      {!conocido && <option value={guardado}>{guardado}</option>}
    </select>
  );
}

/** Los datos de un equipo ya creado, para poder corregirlos sin
 * borrarlo y volver a crearlo (que se llevaba por delante la foto y las
 * oportunidades asociadas). */
function EditorDeEquipo({ equipo }: { equipo: ClubTeam }) {
  const t = useTranslations("panel.perfil");
  const [estado, formAction] = useActionState(actualizarEquipo, null);

  return (
    <form action={formAction} className="mt-3 space-y-3 rounded-lg border border-teal-200 bg-teal-50/40 p-3">
      <input type="hidden" name="id" value={equipo.id} />

      <div className="grid gap-3 sm:grid-cols-2">
        <Campo etiqueta={t("deporte")}>
          <SelectorDeDeporte valor={equipo.sport} />
        </Campo>
        <Campo etiqueta={t("categoria")}>
          <input name="category" defaultValue={equipo.category ?? ""} className={clasesInput} />
        </Campo>
        <Campo etiqueta={t("genero")}>
          <SelectorDeSexo nombre="gender" valor={equipo.gender} />
        </Campo>
        <Campo etiqueta={t("numeroDeJugadores")}>
          <input
            name="playerCount"
            type="number"
            min={0}
            defaultValue={equipo.playerCount ?? ""}
            className={clasesInput}
          />
        </Campo>
      </div>

      <Campo etiqueta={t("tipoDeEquipo")}>
        <select name="teamLevel" defaultValue={equipo.teamLevel} className={clasesInput}>
          <option value="primer_equipo">{t("primerEquipo")}</option>
          <option value="cantera">{t("cantera")}</option>
        </select>
      </Campo>

      <Campo etiqueta={t("enQueCompite")} ayuda={t("enQueCompiteAyudaCorta")}>
        <input
          name="competitionLevel"
          maxLength={200}
          defaultValue={equipo.competitionLevel ?? ""}
          className={clasesInput}
        />
      </Campo>

      <Campo etiqueta={t("logrosEquipo")}>
        <textarea
          name="achievements"
          maxLength={1000}
          defaultValue={equipo.achievements ?? ""}
          className={clasesTextarea}
        />
      </Campo>

      <AvisoError mensaje={estado && "error" in estado ? estado.error : null} />
      <AvisoExito mensaje={estado && "ok" in estado && estado.ok ? t("guardado") : null} />

      <BotonEnviar>{t("guardarCambiosEquipo")}</BotonEnviar>
    </form>
  );
}

/** Lo que vale el desplegable cuando el club elige "Otro" y lo escribe. */
const OTRO_DEPORTE = "__otro";

/**
 * El deporte del equipo, de una lista (`lib/deportes.ts`).
 *
 * Escrito a mano, "Voleibol", "Vóley" y "voley" salían en el buscador
 * como tres deportes distintos. "Otro" deja escribirlo para lo que no
 * está en la lista. Lo que se envía es siempre un único campo `sport`.
 */
export function SelectorDeDeporte({ valor, alCambiar }: { valor?: string; alCambiar?: (deporte: string) => void }) {
  const t = useTranslations("panel.perfil");
  const tEtiquetas = useTranslations("common.etiquetas");
  const deLaLista = valor ? deporteDeLaLista(valor) : null;
  const [elegido, setElegido] = useState(valor ? (deLaLista ? deLaLista.nombre : OTRO_DEPORTE) : "");
  const [otro, setOtro] = useState(valor && !deLaLista ? valor : "");

  // Ordenados por su nombre en el idioma de la pantalla.
  const opciones = DEPORTES.map((deporte) => ({
    nombre: deporte.nombre,
    etiqueta: tEtiquetas(`deporte.${deporte.clave}`),
  })).sort((a, b) => a.etiqueta.localeCompare(b.etiqueta));

  return (
    <>
      <select
        required
        value={elegido}
        onChange={(evento) => {
          setElegido(evento.target.value);
          alCambiar?.(evento.target.value);
        }}
        className={clasesInput}
      >
        <option value="" disabled>
          {t("eligeDeporte")}
        </option>
        {opciones.map((opcion) => (
          <option key={opcion.nombre} value={opcion.nombre}>
            {opcion.etiqueta}
          </option>
        ))}
        <option value={OTRO_DEPORTE}>{t("otroDeporte")}</option>
      </select>
      {elegido === OTRO_DEPORTE && (
        <input
          required
          maxLength={60}
          value={otro}
          onChange={(evento) => setOtro(evento.target.value)}
          placeholder={t("escribeDeporte")}
          aria-label={t("escribeDeporte")}
          className={`${clasesInput} mt-2`}
        />
      )}
      <input type="hidden" name="sport" value={elegido === OTRO_DEPORTE ? otro : elegido} />
    </>
  );
}
