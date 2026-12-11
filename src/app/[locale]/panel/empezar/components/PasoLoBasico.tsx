"use client";

import { useTranslations } from "next-intl";
import { useActionState, useEffect, useRef, useState } from "react";
import { AvisoError } from "@/components/AvisoError";
import { BotonEnviar } from "@/components/BotonEnviar";
import { useRouter } from "@/i18n/navigation";
import { deporteDeLaLista } from "@/lib/deportes";
import { guardarLoBasico } from "../../actions";
import { SelectorDeDeporte } from "../../components/EquiposForm";
import { Campo, clasesInput, clasesTextarea } from "../../components/SeccionCard";

/**
 * Paso 1 del asistente: nombre, deporte, localidad, provincia y unas
 * líneas sobre el club. Al guardar bien, pasa solo al paso 2.
 *
 * Modo rápido (Rafael, 11/12/2026: «para ellos es poner a una persona
 * solo para esto»):
 *   - El deporte se pide aquí, solo si el club aún no tiene ningún
 *     equipo. Al guardar se crea su primer equipo con ese deporte, así no
 *     hace falta dar de alta los equipos uno a uno para empezar.
 *   - «Escríbela por mí» deja un borrador de la descripción con lo que ya
 *     ha escrito (nombre, deporte y localidad), para no empezar con el
 *     cuadro en blanco. No inventa nada: solo usa esos tres datos.
 */
export function PasoLoBasico({
  nombre,
  ciudad,
  provincia,
  descripcion,
  pedirDeporte,
}: {
  nombre: string;
  ciudad: string;
  provincia: string;
  descripcion: string;
  /** Solo si el club todavía no tiene equipos. */
  pedirDeporte: boolean;
}) {
  const t = useTranslations("panel.empezar.pasos.club");
  const tPerfil = useTranslations("panel.perfil");
  const tEtiquetas = useTranslations("common.etiquetas");
  const [estado, formAction] = useActionState(guardarLoBasico, null);
  const router = useRouter();
  const formulario = useRef<HTMLFormElement>(null);
  const [texto, setTexto] = useState(descripcion);
  const [faltaParaBorrador, setFaltaParaBorrador] = useState(false);

  useEffect(() => {
    if (estado && "ok" in estado && estado.ok) {
      router.push("/panel/empezar?paso=2");
      router.refresh();
    }
  }, [estado, router]);

  function escribirBorrador() {
    const datos = new FormData(formulario.current ?? undefined);
    const club = String(datos.get("name") ?? "").trim();
    const localidad = String(datos.get("city") ?? "").trim();
    const deporteElegido = String(datos.get("sport") ?? "").trim();
    if (!club || !localidad) {
      setFaltaParaBorrador(true);
      return;
    }
    setFaltaParaBorrador(false);
    // Si ya hay algo escrito, se pregunta antes de cambiarlo.
    if (texto.trim() && !window.confirm(t("borrador.confirmar"))) return;
    const deLaLista = deporteDeLaLista(deporteElegido);
    const deporte = deLaLista ? tEtiquetas(`deporte.${deLaLista.clave}`) : deporteElegido;
    setTexto(
      deporte
        ? t("borrador.conDeporte", { club, deporte: deporte.toLocaleLowerCase(), localidad })
        : t("borrador.sinDeporte", { club, localidad }),
    );
  }

  return (
    <form ref={formulario} action={formAction} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Campo etiqueta={tPerfil("nombreDelClub")}>
          <input name="name" defaultValue={nombre} required className={clasesInput} />
        </Campo>
        {pedirDeporte && (
          <Campo etiqueta={t("deporte")}>
            <SelectorDeDeporte />
          </Campo>
        )}
        <Campo etiqueta={tPerfil("localidad")}>
          <input name="city" defaultValue={ciudad} required className={clasesInput} />
        </Campo>
        <Campo etiqueta={tPerfil("provincia")}>
          <input name="province" defaultValue={provincia} className={clasesInput} />
        </Campo>
      </div>

      <Campo etiqueta={t("quienesSomos")} ayuda={t("ayudaDescripcion")}>
        <textarea
          name="description"
          value={texto}
          onChange={(evento) => setTexto(evento.target.value)}
          rows={5}
          className={clasesTextarea}
        />
      </Campo>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={escribirBorrador}
          className="inline-flex items-center gap-2 rounded-lg border border-teal-300 bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-900 transition hover:bg-teal-100"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
          </svg>
          {texto.trim() ? t("borrador.otraVez") : t("borrador.boton")}
        </button>
        <span className="text-sm text-zinc-600">{faltaParaBorrador ? t("borrador.falta") : t("borrador.ayuda")}</span>
      </div>

      <AvisoError mensaje={estado && "error" in estado ? estado.error : null} />
      <div>
        <BotonEnviar>{t("boton")}</BotonEnviar>
      </div>
    </form>
  );
}
