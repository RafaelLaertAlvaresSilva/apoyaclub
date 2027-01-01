/**
 * «Cómo se usa» de cada herramienta del club (Rafael, 1/1/2027): unos
 * pocos pasos, cada uno con una captura del panel con lo importante
 * marcado y una o dos frases, y al final un botón para probarlo.
 *
 * Las capturas las hace Rafael con su club de prueba («Club Balonmano
 * Rafael Alvares», fotos generadas con IA) y se marcan después, quitando
 * el aviso amarillo del modo de pruebas, que un club normal no ve. Van
 * en `public/tutoriales/<herramienta>-<n>.webp`.
 *
 * De momento solo en español: las capturas son del panel en español y
 * a un club de Portugal o de Brasil le confundiría ver otro idioma.
 * Cuando haya capturas en portugués, se añade su idioma aquí.
 *
 * La clave de cada tutorial es el `id` de `HERRAMIENTAS_DEL_CLUB`.
 */
import type { AppLocale } from "@/i18n/routing";

export type PasoDeTutorial = {
  titulo: string;
  texto: string;
  /** Nombre del archivo en `public/tutoriales`. */
  imagen: string;
  ancho: number;
  alto: number;
  /** Lo que se ve en la captura, para quien no la ve. */
  alt: string;
  /** Un consejo corto, opcional. */
  consejo?: string;
};

export type Tutorial = {
  /** Una o dos frases: para qué sirve la herramienta. */
  intro: string;
  pasos: PasoDeTutorial[];
};

const PAGINA_ES: Tutorial = {
  intro:
    "Tu página es lo primero que ve una empresa de tu club: la portada, el escudo, los equipos y la historia, todo en una dirección que puedes compartir. Se rellena por partes, y cada parte se guarda por separado.",
  pasos: [
    {
      titulo: "Abre «Perfil del club»",
      texto:
        "En el menú del panel, dentro de «Mi club», pulsa «Perfil del club» (en el ordenador el menú está a la izquierda; en el móvil, ábrelo con el botón «Menú del panel» de arriba). Se despliegan sus seis partes: Identidad, Nivel deportivo, Equipos, Instalaciones, Historia y Acción social. Puedes rellenarlas en el orden que quieras.",
      imagen: "pagina-1.webp",
      ancho: 1130,
      alto: 593,
      alt: "El panel del club con «Perfil del club» y sus seis partes marcados en el menú de la izquierda.",
    },
    {
      titulo: "Pon la portada y el escudo",
      texto:
        "En «Identidad» sube la imagen de portada con «Cambiar portada» y el escudo con «Cambiar logo». Con la barra «Qué parte de la foto se ve» eliges qué trozo de la portada sale arriba de tu página.",
      imagen: "pagina-2.webp",
      ancho: 1128,
      alto: 558,
      alt: "La parte «Identidad» con la imagen de portada del club marcada.",
    },
    {
      titulo: "Cuenta en qué categoría jugáis",
      texto:
        "En «Nivel deportivo» escribe la máxima categoría del equipo masculino y del femenino, con una foto de cada uno y una frase sobre la foto. Debajo, en «Competiciones», puedes contar en qué ligas jugáis.",
      imagen: "pagina-3.webp",
      ancho: 1128,
      alto: 594,
      alt: "La parte «Nivel deportivo» con la máxima categoría y la foto de cada primer equipo marcadas.",
    },
    {
      titulo: "Añade tus equipos",
      texto:
        "En «Equipos» sale cada equipo del club con su categoría, cuántos jugadores tiene y sus resultados. Con «Editar datos» cambias lo que haga falta y con «Cambiar foto» pones la foto del equipo.",
      imagen: "pagina-4.webp",
      ancho: 1129,
      alto: 456,
      alt: "La lista de equipos del club con el primero marcado.",
      consejo:
        "Las fotos las subes tú: necesitas el permiso de quien aparece en ellas y, si salen menores, el de sus padres o tutores.",
    },
    {
      titulo: "Mira cómo la ve una empresa",
      texto:
        "Cuando quieras ver el resultado, pulsa «Ver tu página pública», en el mismo menú del panel. Se abre tu página tal como la ve una empresa.",
      imagen: "pagina-5.webp",
      ancho: 1130,
      alto: 590,
      alt: "El botón «Ver tu página pública» marcado en el menú del panel.",
    },
    {
      titulo: "Repásala y compártela",
      texto:
        "Arriba salen el escudo, el nombre y las cifras del club: deporte, máxima categoría, jugadores, equipos de cantera y dónde está. Si algo no está bien, vuelve a su parte del perfil y cámbialo. Con «Compartir enlace» tienes la dirección de tu página para mandarla a una empresa.",
      imagen: "pagina-6.webp",
      ancho: 990,
      alto: 652,
      alt: "La página pública del club con el escudo, el nombre y las cifras del club marcados.",
    },
  ],
};

const TUTORIALES: Partial<Record<AppLocale, Record<string, Tutorial>>> = {
  es: { pagina: PAGINA_ES },
};

/** El tutorial de una herramienta en ese idioma, si lo hay. */
export function tutorialDe(locale: string, id: string): Tutorial | null {
  return TUTORIALES[locale as AppLocale]?.[id] ?? null;
}

/** Los ids que tienen tutorial en ese idioma. */
export function tutorialesEn(locale: string): string[] {
  return Object.keys(TUTORIALES[locale as AppLocale] ?? {});
}

export { TUTORIALES };
