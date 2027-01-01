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

const OPORTUNIDADES_ES: Tutorial = {
  intro:
    "Una oportunidad es lo que ofreces a una empresa a cambio de su patrocinio, con su precio: un reel, un entrenamiento abierto, una lona en el pabellón… Es lo que la empresa mira y elige en tu página.",
  pasos: [
    {
      titulo: "Entra en «Oportunidades»",
      texto:
        "En el menú del panel, dentro de «Buscar patrocinadores», pulsa «Oportunidades». Para crear una, pulsa «+ Nueva oportunidad».",
      imagen: "oportunidades-1.webp",
      ancho: 1130,
      alto: 707,
      alt: "La página «Oportunidades de patrocinio» con el recuadro «Generar mis oportunidades» y el botón «+ Nueva oportunidad» marcados.",
      consejo:
        "Si no sabes qué ofrecer, pulsa «Generar mis oportunidades»: te propone varias con los datos de tu ficha y solo tienes que revisarlas y publicarlas.",
    },
    {
      titulo: "Elige una idea",
      texto:
        "En el paso 1 tienes las ideas ordenadas por temas: equipos, redes sociales, eventos, cantera, tienda del club… Pulsa el tema que te interese para ver sus ideas. Si prefieres escribirla tú desde cero, baja directamente al paso 2.",
      imagen: "oportunidades-2.webp",
      ancho: 1130,
      alto: 760,
      alt: "El paso 1 de «Nueva oportunidad» con los temas de ideas marcados.",
    },
    {
      titulo: "Pulsa «Usar esta idea»",
      texto:
        "Cada idea explica qué es, qué se lleva la empresa y cuánto dura. Cuando veas una que encaje con tu club, pulsa «Usar esta idea» y el formulario de abajo se rellena casi entero.",
      imagen: "oportunidades-3.webp",
      ancho: 1130,
      alto: 718,
      alt: "Varias ideas de patrocinio con la primera marcada, con su botón «Usar esta idea».",
    },
    {
      titulo: "Revisa lo básico y pon el precio",
      texto:
        "En el paso 2 marca si ofreces patrocinio o si necesitas un servicio o producto (un fisio, un autobús, material…), y revisa el nombre y el tipo. En el paso 3 escribe el valor en euros y cuánto dura.",
      imagen: "oportunidades-4.webp",
      ancho: 1130,
      alto: 682,
      alt: "Los pasos «Lo básico» y «Precio y duración» con «¿Qué es esto?» y el valor marcados.",
      consejo:
        "El precio lo fijas tú. Si no sabes cuánto pedir, arriba de la página tienes la «Calculadora de patrocinio».",
    },
    {
      titulo: "Añade una foto y publica",
      texto:
        "En el paso 4 puedes añadir hasta tres fotos: ver dónde irá su lona o su logo convence más que cualquier descripción. El paso 5 es opcional. Cuando los pasos con * estén rellenos, pulsa «Publicar oportunidad».",
      imagen: "oportunidades-5.webp",
      ancho: 1130,
      alto: 760,
      alt: "Los pasos «Fotos» y «Para convencer más» con los botones «Añadir una foto» y «Publicar oportunidad» marcados.",
    },
    {
      titulo: "Llévala al día",
      texto:
        "Tus oportunidades salen en la lista. Cuando la estés hablando con una empresa, márcala como «Reservada», y como «Cerrada» cuando ya no esté disponible. Con «Editar» la cambias, y en «Más» puedes duplicarla o archivarla.",
      imagen: "oportunidades-6.webp",
      ancho: 1130,
      alto: 595,
      alt: "Una oportunidad de la lista con los botones «Disponible», «Reservada», «Cerrada», «Visualizar», «Editar» y «Más» marcados.",
    },
    {
      titulo: "Mira cómo la ve una empresa",
      texto:
        "Pulsa «Visualizar» para ver la oportunidad tal como le sale a una empresa: la foto, el precio y lo que recibe. Repasa que se entienda bien y que no haya erratas.",
      imagen: "oportunidades-7.webp",
      ancho: 880,
      alto: 761,
      alt: "La oportunidad «Entrenamiento abierto patrocinado» vista como la ve una empresa, con el precio y lo que recibe marcados.",
    },
  ],
};

const TUTORIALES: Partial<Record<AppLocale, Record<string, Tutorial>>> = {
  es: { pagina: PAGINA_ES, oportunidades: OPORTUNIDADES_ES },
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
