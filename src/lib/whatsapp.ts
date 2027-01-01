import type { Pais } from "@/lib/paises";
import { nombreParaSaludo, type DatosDelClub, type Traducir } from "@/lib/plantillas-correo-club";

const PREFIJO_DEL_PAIS: Record<Pais, string> = { ES: "34", PT: "351", BR: "55" };

/**
 * El enlace para abrir un chat de WhatsApp con un teléfono que el club
 * escribió a mano: "600 12 34 56", "+34 600123456", "0034 600…",
 * "(11) 91234-5678". WhatsApp necesita el número entero con el prefijo
 * del país y sin nada más; si el club no lo puso, se pone el de su país.
 *
 * Null si no queda un número con sentido.
 */
export function enlaceWhatsapp(telefono: string | null | undefined, pais: Pais): string | null {
  if (!telefono) return null;
  const limpio = telefono.trim();
  let digitos = limpio.replace(/\D/g, "");
  if (!digitos) return null;

  if (limpio.startsWith("+")) {
    // Ya trae el prefijo.
  } else if (digitos.startsWith("00")) {
    digitos = digitos.slice(2);
  } else {
    const prefijo = PREFIJO_DEL_PAIS[pais];
    // En Brasil a veces se marca el 0 delante del código de zona.
    if (pais === "BR" && digitos.startsWith("0")) digitos = digitos.slice(1);
    // Ya lo trae si empieza por el prefijo Y es más largo que un número
    // nacional (9 cifras en España y Portugal; 10 u 11 en Brasil, donde
    // además hay una zona, Rio Grande do Sul, que empieza por 55).
    const largoNacional = pais === "BR" ? 11 : 9;
    if (!(digitos.startsWith(prefijo) && digitos.length > largoNacional)) digitos = `${prefijo}${digitos}`;
  }

  if (digitos.length < 10 || digitos.length > 15) return null;
  return `https://wa.me/${digitos}`;
}

/**
 * "Un toque por empresa" (Rafael, 11/12/2026): desde «A quién escribir»,
 * el club abre WhatsApp con el mensaje ya escrito y el enlace a su
 * dossier. Lo envía una persona con un toque: ApoyaClub no manda nada
 * solo, a propósito (no es correo masivo, y la respuesta le llega al
 * móvil de quien escribe, que es quien conoce el negocio).
 *
 * Aquí solo hay cálculo puro: sacar el número, escribir el mensaje y
 * armar el enlace `wa.me`. Sin base de datos, para poder probarlo entero.
 */


/**
 * El número para `wa.me`: solo cifras, con el prefijo del país delante.
 *
 * Acepta lo que el club haya escrito en "contacto" o lo que trajo
 * Google ("965 12 34 56", "+34 612 345 678", "612345678 (Marta)").
 * Si el texto ya trae prefijo (+ o 00), se respeta. Si no se reconoce
 * un número con sentido, devuelve null y no se enseña el botón: mejor
 * no enseñarlo que abrir un WhatsApp a un número que no es.
 */
export function numeroParaWhatsApp(texto: string | null | undefined, pais: Pais = "ES"): string | null {
  const prefijo = PREFIJO_DEL_PAIS[pais];
  if (!texto) return null;
  // El primer trozo que parezca un teléfono: cifras, espacios, puntos,
  // guiones y paréntesis, con un + opcional delante.
  const trozo = texto.match(/(\+|00)?[\d][\d\s().-]{7,}\d/);
  if (!trozo) return null;
  const crudo = trozo[0];
  const cifras = crudo.replace(/\D/g, "");

  if (crudo.startsWith("+")) return cifras.length >= 10 && cifras.length <= 15 ? cifras : null;
  if (crudo.startsWith("00")) {
    const sinCeros = cifras.slice(2);
    return sinCeros.length >= 10 && sinCeros.length <= 15 ? sinCeros : null;
  }

  // Sin prefijo: el número nacional del país del club.
  const largos: Record<string, number[]> = { "34": [9], "351": [9], "55": [10, 11] };
  const validos = largos[prefijo] ?? [9];
  // En Brasil se marca a veces con un 0 delante del código de zona.
  const nacional = prefijo === "55" && cifras.startsWith("0") ? cifras.slice(1) : cifras;
  return validos.includes(nacional.length) ? `${prefijo}${nacional}` : null;
}

/**
 * El mensaje de WhatsApp, corto: WhatsApp no es un correo. Dos versiones,
 * la primera vez y la de volver a escribir unos días después.
 *
 * Los textos viven en `panel.objetivos.whatsapp`, como los de los
 * correos, para que salgan en el idioma del panel.
 */
export function mensajeDeWhatsApp(
  club: DatosDelClub,
  empresa: { nombre: string; contactoNombre: string | null },
  insistir: boolean,
  t: Traducir,
): string {
  const enlace = club.urlDossier ?? club.urlFicha;
  const datos = {
    club: club.nombre,
    empresa: empresa.nombre,
    deporte: club.deporte ?? "",
    localidad: club.localidad ?? "",
    firmante: club.firmante ?? "",
    enlace,
  };

  const nombreSaludo = nombreParaSaludo(empresa.contactoNombre);
  const saludo = nombreSaludo ? t("saludoNombre", { nombre: nombreSaludo }) : t("saludo");

  if (insistir) {
    return [saludo + " " + t("insistir.texto", datos), t("insistir.enlace", datos), t("insistir.cierre", datos)].join("\n\n");
  }

  // Quién escribe: con nombre si el club lo tiene puesto en su ficha.
  const quien = club.firmante ? t("quienConNombre", datos) : t("quienSinNombre", datos);
  // Qué club es: con deporte y localidad si los hay.
  const queClub =
    club.deporte && club.localidad
      ? t("queClub.completo", datos)
      : club.deporte
        ? t("queClub.deporte", datos)
        : club.localidad
          ? t("queClub.localidad", datos)
          : "";

  return [
    `${saludo} ${quien}${queClub ? `, ${queClub}` : ""}.`,
    t("primero.texto", datos),
    t("primero.enlace", datos),
    t("primero.cierre", datos),
  ].join("\n\n");
}

/** El enlace que abre WhatsApp (móvil o web) con el mensaje ya puesto. */
export function enlaceDeWhatsApp(numero: string, mensaje: string): string {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
}

/** Días hasta volver a escribir si no contestan. */
export const DIAS_PARA_INSISTIR = 5;

/**
 * La fecha de volver a escribir, como texto "AAAA-MM-DD", sumando días a
 * otra fecha en el mismo formato. Se hace en UTC a propósito: con una
 * fecha sin hora, sumar días en hora local puede saltarse uno al cambiar
 * la hora en marzo y octubre.
 */
export function sumarDias(fecha: string, dias: number): string {
  const [anio, mes, dia] = fecha.split("-").map(Number);
  const resultado = new Date(Date.UTC(anio, mes - 1, dia + dias));
  return resultado.toISOString().slice(0, 10);
}
