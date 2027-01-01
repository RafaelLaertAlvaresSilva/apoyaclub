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

const DOSSIER_ES: Tutorial = {
  intro:
    "El dossier es el documento que le mandas a una empresa: tu club en un PDF, con vuestras cifras, vuestros patrocinadores y las oportunidades que tú elijas. Se hace solo con los datos de tu panel; tú decides qué sale y en qué orden.",
  pasos: [
    {
      titulo: "Elige qué apartados salen y en qué orden",
      texto:
        "En el menú del panel, dentro de «Buscar patrocinadores», pulsa «Dossier». En «Secciones y orden» marca los apartados que quieres (identidad, historia, equipos, cantera…) y súbelos o bájalos con las flechas. Lo que no marques no sale.",
      imagen: "dossier-1.webp",
      ancho: 1130,
      alto: 763,
      alt: "La página «Dossier comercial en PDF» con la lista «Secciones y orden» marcada.",
    },
    {
      titulo: "Decide cómo salen tus patrocinadores",
      texto:
        "En «Patrocinadores en el dossier» eliges qué categorías salen (principal, oficiales…) y cómo: con su logo o solo con el nombre, y separados por categoría o todos juntos. Enseñar a quién ya os apoya da confianza a la empresa nueva.",
      imagen: "dossier-2.webp",
      ancho: 1130,
      alto: 515,
      alt: "El apartado «Patrocinadores en el dossier» marcado, con las categorías y las opciones «Con su logo» y «Separados por categoría».",
      consejo:
        "Los patrocinadores y su categoría se cambian en «Patrocinadores», en el menú del panel.",
    },
    {
      titulo: "Marca las oportunidades que le ofreces",
      texto:
        "En «Oportunidades a incluir» salen todas tus oportunidades con su precio, y también lo que necesitáis a cambio de visibilidad. Deja marcadas las que encajen con la empresa a la que se lo vas a mandar.",
      imagen: "dossier-3.webp",
      ancho: 1130,
      alto: 565,
      alt: "La lista «Oportunidades a incluir» marcada, con cada oportunidad y su precio.",
    },
    {
      titulo: "Fotos y código QR",
      texto:
        "En «Fotos» eliges si salen las fotos de las oportunidades y las de los primeros equipos. En «Código QR» eliges a dónde lleva el QR del dossier: a tu página en ApoyaClub, a tu vídeo de presentación o a otro enlace.",
      imagen: "dossier-4.webp",
      ancho: 1130,
      alto: 745,
      alt: "Los apartados «Fotos» y «Código QR» marcados.",
    },
    {
      titulo: "Descárgalo o compártelo con un enlace",
      texto:
        "Pulsa «Descargar PDF» para tenerlo con lo que tengas marcado en ese momento, sin guardar antes. El PDF es el que se manda a la empresa; el Word es para ti, por si quieres cambiar textos. Si prefieres mandar un enlace, marca «Activar enlace público» y pulsa «Guardar selección»: te sale la dirección con el botón «Copiar enlace».",
      imagen: "dossier-5.webp",
      ancho: 1130,
      alto: 670,
      alt: "Los botones «Descargar PDF» y «Descargar Word» y el apartado «Compartir con un enlace público» marcados.",
      consejo:
        "Antes de mandarlo, descárgalo y míralo entero. Con «Caducidad» puedes hacer que el enlace deje de funcionar en una fecha.",
    },
    {
      titulo: "Así queda tu dossier",
      texto:
        "La primera página lleva tu portada y tu escudo, las cifras del club (público, jugadores, familias, socios) y desde cuánto se puede colaborar. Detrás van los apartados que marcaste, en tu orden. Las cifras salen de lo que tengas rellenado en el panel: cuanto más completo, mejor dossier.",
      imagen: "dossier-6.webp",
      ancho: 762,
      alto: 708,
      alt: "La primera página del dossier en PDF del club, con la portada, el escudo, las cifras del club y el precio desde el que se puede colaborar.",
    },
  ],
};

const BUSCAR_EMPRESAS_ES: Tutorial = {
  intro:
    "Te saca los negocios que hay cerca de tu club, por tipo (cafeterías, gimnasios, inmobiliarias…), con su teléfono y a cuántos kilómetros están. Así sabes a quién ofrecerle el patrocinio sin buscar uno por uno.",
  pasos: [
    {
      titulo: "Elige qué negocios buscar",
      texto:
        "En el menú del panel, dentro de «Buscar patrocinadores», pulsa «Buscar empresas». Marca hasta cuatro tipos de negocio y elige hasta qué distancia (5, 15, 30 o 50 km), o escribe otra localidad. Luego pulsa «Buscar cerca de mi club».",
      imagen: "buscar-empresas-1.webp",
      ancho: 1130,
      alto: 560,
      alt: "La página «Buscar negocios cerca de tu club» con tres tipos de negocio marcados y la distancia y el botón de buscar marcados.",
      consejo:
        "Tienes 12 búsquedas al mes y cada tipo cuenta como una. Si no sabes por dónde empezar, «Mezcla recomendada» te marca unos cuantos tipos de golpe.",
    },
    {
      titulo: "Mira los negocios que salen",
      texto:
        "Salen agrupados por tipo. De cada negocio ves su nombre, su valoración en Google, a cuántos kilómetros está, su dirección y su teléfono, y con «Ver en Google Maps» lo ves en el mapa. Debajo de cada tipo, «Ver más» enseña el resto.",
      imagen: "buscar-empresas-2.webp",
      ancho: 1130,
      alto: 771,
      alt: "Los resultados de inmobiliarias cerca del club, con una tarjeta de negocio marcada. Los datos de los negocios están difuminados.",
    },
    {
      titulo: "Apunta los que te interesan",
      texto:
        "Pulsa «Apuntar en A quién escribir» en los negocios a los que quieras ofrecer el patrocinio: el botón cambia a «Apuntado» y el negocio pasa a tu lista de «A quién escribir», donde llevas el seguimiento. Si ya estaba en tu lista, te lo avisa.",
      imagen: "buscar-empresas-3.webp",
      ancho: 1130,
      alto: 755,
      alt: "Un negocio ya apuntado, con el botón «Apuntado», y el recuadro «Cómo hacer el primer contacto» marcados. Los datos de los negocios están difuminados.",
      consejo:
        "Para el primer contacto, mejor una llamada corta o pasarte por el local que un correo sin avisar: di quién eres, de qué club, y pregunta si te dejan enseñarle el dossier en dos minutos.",
    },
  ],
};

const IDEAS_ES: Tutorial = {
  intro:
    "Más de 100 ideas de patrocinio ya escritas, ordenadas por temas: qué es cada una, qué se lleva la empresa y cuánto dura. Sirven para no empezar de cero y para descubrir huecos que tu club puede vender y no se te habían ocurrido.",
  pasos: [
    {
      titulo: "Abre «+ Nueva oportunidad»",
      texto:
        "Las ideas están dentro de «Oportunidades», en el menú del panel. Pulsa «+ Nueva oportunidad» y se abre el formulario con las ideas arriba.",
      imagen: "ideas-1.webp",
      ancho: 1400,
      alto: 914,
      alt: "La página «Oportunidades de patrocinio» con el botón «+ Nueva oportunidad» marcado.",
    },
    {
      titulo: "Elige un tema",
      texto:
        "En el paso 1 las ideas están agrupadas por temas: equipos, equipaciones, instalaciones, redes sociales, cantera, eventos, familias y socios… Pulsa un tema y debajo salen sus ideas.",
      imagen: "ideas-2.webp",
      ancho: 1400,
      alto: 954,
      alt: "Los temas de ideas del paso 1 marcados.",
    },
    {
      titulo: "Lee la idea y úsala",
      texto:
        "Cada idea dice qué es, qué se lleva la empresa y cuánto dura. Por ejemplo, en «Equipaciones» cada hueco de la ropa se vende por separado: el pecho, la espalda, la manga, el pantalón… Cuando veas una que encaje, pulsa «Usar esta idea».",
      imagen: "ideas-3.webp",
      ancho: 1400,
      alto: 954,
      alt: "Las ideas del tema «Equipaciones», con la idea «Pecho de la camiseta de juego» y su botón «Usar esta idea» marcados.",
    },
    {
      titulo: "Hazla tuya antes de publicarla",
      texto:
        "El formulario de abajo se rellena casi entero con la idea. Antes de publicarla, añade algo vuestro: cuánta gente va a vuestros partidos, cuántos equipos sois, cuántos seguidores tenéis. Si todos los clubes publican el mismo texto, la empresa no sabrá por qué elegiros a vosotros.",
      imagen: "ideas-4.webp",
      ancho: 1400,
      alto: 920,
      alt: "El aviso «Añade algo tuyo antes de publicarla» y el nombre de la oportunidad ya rellenado, marcados.",
      consejo:
        "El resto (precio, fotos, publicar) se hace igual que en cualquier oportunidad: lo tienes en el tutorial de «Oportunidades de patrocinio».",
    },
  ],
};

const OBJETIVOS_ES: Tutorial = {
  intro:
    "Tu lista de empresas a las que ofrecer el patrocinio: con quién hablar, cuándo volver a llamar y cómo va cada una. Así no se te olvida ninguna y sabes siempre a quién toca insistir.",
  pasos: [
    {
      titulo: "Mira cómo va tu lista",
      texto:
        "En el menú del panel, dentro de «Buscar patrocinadores», pulsa «A quién escribir». Arriba tienes el resumen: a cuántas toca llamar hoy, cuántas están por contactar, contactadas, interesadas, con acuerdo cerrado o que dijeron que no. Para apuntar una empresa nueva, pulsa «+ Añadir empresa».",
      imagen: "objetivos-1.webp",
      ancho: 1408,
      alto: 928,
      alt: "La página «A quién escribir» con el recuadro para buscar negocios cerca, el resumen de la lista y el botón «+ Añadir empresa» marcados. Las empresas de la lista están difuminadas.",
      consejo:
        "Si no sabes a quién llamar, «Buscar negocios cerca» te saca negocios de tu zona con su teléfono, y los apuntas aquí con un clic.",
    },
    {
      titulo: "Apunta la empresa",
      texto:
        "Escribe el nombre de la empresa y, si quieres, a qué se dedica, de dónde sale (familia del club, comercio de la zona, contacto personal…), con quién hablar, su teléfono o correo, cuándo volver a llamar y una nota. Luego pulsa «Apuntar».",
      imagen: "objetivos-2.webp",
      ancho: 1408,
      alto: 954,
      alt: "El formulario «Apuntar una empresa» rellenado con una empresa inventada, Ferretería Martínez, marcado.",
    },
    {
      titulo: "Lleva el seguimiento",
      texto:
        "Cada empresa sale en tu lista con sus datos. Cuando hables con ella, márcala como «Contactado», «Interesado», «Acuerdo cerrado» o «Dijo que no», y pon en «Volver a llamar el» la fecha en que te toca insistir. Con «Escribirle» tienes el correo ya escrito y, si tiene teléfono, «Enviar por WhatsApp».",
      imagen: "objetivos-3.webp",
      ancho: 1408,
      alto: 954,
      alt: "Una empresa de la lista con sus botones de estado y su fecha para volver a llamar, y el botón «Descargar en Excel», marcados. Las demás empresas están difuminadas.",
      consejo: "Con «Descargar en Excel» te llevas toda la lista a una hoja de cálculo.",
    },
  ],
};

const CORREOS_ES: Tutorial = {
  intro:
    "Correos ya escritos para cada situación, con los datos de tu club y de la empresa puestos: para una empresa que ya os conoce, para una que no, para pedir un servicio en vez de dinero, para volver a intentarlo, para renovar o para cuando os dicen que no.",
  pasos: [
    {
      titulo: "Pulsa «Escribirle»",
      texto:
        "Los correos están en «A quién escribir». En la empresa a la que quieras escribir, pulsa «Escribirle» y se abre el correo debajo.",
      imagen: "correos-1.webp",
      ancho: 1408,
      alto: 954,
      alt: "Una empresa de la lista «A quién escribir» con el botón «Escribirle» marcado. Las demás empresas están difuminadas.",
    },
    {
      titulo: "Elige la situación y el asunto",
      texto:
        "En «Qué situación es» elige la que toca: una empresa que ya os conoce, una que no os conoce, pedir un servicio en vez de dinero, volver a intentarlo, contestar a quien ha preguntado, renovar con quien ya os apoya o cuando os dicen que no. El correo cambia solo. Después elige uno de los asuntos.",
      imagen: "correos-2.webp",
      ancho: 1408,
      alto: 954,
      alt: "El apartado «Escribir a Ferretería Martínez» con «Qué situación es» y los asuntos marcados.",
    },
    {
      titulo: "Repásalo y mándalo",
      texto:
        "El correo ya lleva el nombre de la persona, tus cifras y el enlace a tu página. Cámbialo a tu manera y rellena lo que esté entre corchetes. Luego pulsa «Copiar el correo» para pegarlo donde quieras, o «Abrir en mi correo» para mandarlo desde tu correo.",
      imagen: "correos-3.webp",
      ancho: 1408,
      alto: 840,
      alt: "El correo ya escrito con los botones «Copiar el correo» y «Abrir en mi correo» marcados.",
      consejo:
        "Si te sale un aviso amarillo, te dice qué le falta al correo para quedar mejor, como el enlace a tu dossier.",
    },
  ],
};

const TUTORIALES: Partial<Record<AppLocale, Record<string, Tutorial>>> = {
  es: { pagina: PAGINA_ES, oportunidades: OPORTUNIDADES_ES, dossier: DOSSIER_ES, buscarEmpresas: BUSCAR_EMPRESAS_ES, ideas: IDEAS_ES, objetivos: OBJETIVOS_ES, correos: CORREOS_ES },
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
