import type { Guia } from "@/lib/guias";

/**
 * Cómo promocionar un club deportivo (Rafael, 26/12/2026).
 *
 * Nace de Search Console: «como promocionar un club deportivo» salía en el
 * puesto 65 sin que hubiera una página sobre eso.
 *
 * Fuentes (abiertas el 26/12/2026):
 * - CNMC, Panel de Hogares IV-2025 (nota del 22/5/2026): Instagram 57,9 %
 *   de usuarios habituales, Facebook 52 %, TikTok 31 %; WhatsApp lo usa
 *   habitualmente el 94,6 % de los internautas.
 *   https://cnmc.es/prensa/panel-hogares-ott-internet-20260522
 * - Google, requisitos del Perfil de Empresa: hace falta atender a la
 *   gente en persona en el horario que se indica.
 *   https://support.google.com/business/answer/13763036
 * - AEPD sobre la LO 3/2018, art. 7: un menor puede consentir el uso de sus
 *   datos (también su imagen) desde los 14 años; por debajo, hace falta el
 *   de sus padres o tutores.
 *   https://www.aepd.es/preguntas-frecuentes/10-menores-y-educacion/FAQ-1001-cual-es-la-edad-para-que-los-menores-puedan-prestar-consentimiento-para-tratar-sus-datos-personales
 */
export const promocionarUnClub: Guia = {
  slug: "como-promocionar-un-club-deportivo",
  categoria: "clubes",
  titulo: "Cómo promocionar un club deportivo: más jugadores, más público y más patrocinadores",
  tituloSeo: "Cómo promocionar un club deportivo: ideas que funcionan",
  descripcion:
    "Cómo dar a conocer tu club deportivo: tu página y Google, qué publicar en redes, colegios, barrio y prensa local, y cuándo hacerlo para llenar los equipos.",
  entradilla:
    "Un club que se conoce en su barrio llena más fácil los equipos, tiene más gente en la grada y convence antes a una empresa. Para conseguirlo no hace falta presupuesto: hace falta estar donde están las familias, contar bien lo que hacéis y hacerlo en el momento justo. Aquí tienes cómo, paso a paso.",
  portada: "/guias/promocionar-un-club.webp",
  portadaAlt: "Cómo promocionar un club deportivo: tu página, redes, colegios y barrio, y el calendario de la temporada",
  publicada: "2026-12-26",
  actualizada: "2026-12-26",
  resumen: [
    "Decide primero para qué quieres promocionar el club: más jugadores, más público o más patrocinadores. Cada objetivo pide cosas distintas.",
    "Ten una página del club con lo que pregunta una familia (categorías, horarios, dónde entrenáis, cómo apuntarse) y una dirección que se pueda mandar por WhatsApp.",
    "En redes, Instagram es la red más usada en España y WhatsApp la usa casi todo el mundo: publica poco pero con constancia, y pide permiso antes de subir fotos de menores.",
    "Fuera de internet funcionan los colegios, el entrenamiento abierto, «trae a un amigo», los comercios del barrio y la prensa local. Y todo rinde más en las fechas de inscripción.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "objetivo", antetitulo: "Antes de empezar", titulo: "Para qué quieres promocionar el club" },
    {
      tipo: "parrafo",
      texto:
        "«Darnos a conocer» es demasiado general. Elige un objetivo para esta temporada, porque cambia a quién te diriges y qué cuentas:",
    },
    {
      tipo: "tabla",
      filas: [
        ["Si quieres…", "Te diriges a…", "Lo que más funciona"],
        ["Más jugadores", "Familias con niños y niñas de la edad que te falta", "Colegios, entrenamiento abierto, «trae a un amigo»"],
        ["Más público y socios", "Vecinos y familias del club", "Calendario de partidos, redes, eventos en el pabellón o el campo"],
        ["Más patrocinadores", "Negocios de tu zona", "Una página del club con números y fotos, y patrocinadores actuales a la vista"],
      ],
      nota: "Los tres se ayudan entre sí: más jugadores traen más familias, y más familias hacen que el club valga más para una empresa.",
    },

    { tipo: "apartado", id: "pagina", antetitulo: "Lo básico", titulo: "Una página del club que responda lo que pregunta una familia" },
    {
      tipo: "parrafo",
      texto:
        "Cuando alguien oye hablar de tu club, lo primero que hace es buscarlo en el móvil. Si no encuentra nada, o encuentra un perfil sin actualizar, se va. Ten una página con lo que de verdad se pregunta:",
    },
    {
      tipo: "checklist",
      titulo: "Lo que debe tener la página de tu club",
      elementos: [
        "Qué deporte, qué categorías y para qué edades.",
        "Dónde y cuándo entrenáis y jugáis.",
        "Cómo apuntarse o probar un día, y a quién preguntar.",
        "Fotos reales del equipo y de la instalación.",
        "Vuestras redes y un contacto que conteste.",
        "Vuestros patrocinadores, con su logo: a las empresas les da confianza ver que otras ya os apoyan.",
      ],
    },
    {
      tipo: "subtitulo",
      titulo: "Aparece en Google Maps",
    },
    {
      tipo: "parrafo",
      texto:
        "Muchas familias buscan «club de balonmano cerca de mí» en Google. Si tu club tiene un sitio donde atiende a la gente en un horario fijo (una sede, una oficina o su propia instalación), puede tener una ficha gratuita en Google Maps con el Perfil de Empresa de Google. Google pide que haya **atención en persona en el horario que indiques** ([requisitos de Google](https://support.google.com/business/answer/13763036)). Pon el horario real, fotos, el enlace a vuestra página y contesta a las reseñas.",
    },

    { tipo: "apartado", id: "redes", antetitulo: "En internet", titulo: "Qué redes usar y qué publicar" },
    {
      tipo: "parrafo",
      texto:
        "No hace falta estar en todas. En España, **Instagram es la red social más usada** (el 57,9 % de los internautas la usa habitualmente, por delante de Facebook con el 52 % y TikTok con el 31 %), y **WhatsApp la usa el 94,6 %** ([CNMC, 2026](https://cnmc.es/prensa/panel-hogares-ott-internet-20260522)). Para un club de base, lo práctico es:",
    },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "📸", titulo: "Instagram", texto: "La cara del club: fotos de partidos, resultados, protagonistas y patrocinadores. Lo que más comparten las familias." },
        { icono: "💬", titulo: "WhatsApp", texto: "Para llegar a las familias del club y que reenvíen. Un mensaje con la dirección de vuestra página llega más lejos que cualquier anuncio." },
        { icono: "👍", titulo: "Facebook", texto: "Sigue funcionando con abuelos, vecinos y grupos del barrio o del pueblo. Comparte ahí lo mismo que en Instagram." },
        { icono: "🎬", titulo: "TikTok", texto: "Solo si alguien del club tiene ganas de hacer vídeos cortos. Sirve sobre todo para llegar a jugadores jóvenes." },
      ],
    },
    {
      tipo: "subtitulo",
      titulo: "Una semana tipo, sin volverse loco",
    },
    {
      tipo: "lista",
      elementos: [
        "**Antes del fin de semana:** los partidos, con hora y lugar. Es lo que más se guarda y se reenvía.",
        "**Después del partido:** el resultado y una buena foto. Mejor una foto con caras que diez fotos lejanas.",
        "**Una vez a la semana:** algo que no sea un resultado: un jugador o una jugadora, un entrenador, un voluntario, un patrocinador, un entrenamiento.",
        "**Cuando toque:** inscripciones abiertas, torneos, campus, la fiesta de fin de temporada.",
      ],
    },
    {
      tipo: "consejo",
      titulo: "Haz las publicaciones con tus patrocinadores",
      texto:
        "Cuando publiques algo de un patrocinador, etiquétalo o publícalo a medias con él (Instagram permite publicar con otra cuenta como colaboradora). Sale en los dos perfiles: el club llega a sus clientes y la empresa, a vuestras familias.",
    },
    {
      tipo: "error",
      titulo: "Ojo con las fotos de menores",
      texto:
        "Antes de publicar fotos de jugadores menores, pide permiso por escrito. Un menor puede dar su consentimiento desde los 14 años; por debajo de esa edad hace falta el de su padre, madre o tutor ([AEPD, sobre la Ley Orgánica 3/2018](https://www.aepd.es/preguntas-frecuentes/10-menores-y-educacion/FAQ-1001-cual-es-la-edad-para-que-los-menores-puedan-prestar-consentimiento-para-tratar-sus-datos-personales)). Lo más fácil es pedirlo en la hoja de inscripción y respetar a quien diga que no.",
    },

    { tipo: "apartado", id: "barrio", antetitulo: "Fuera de internet", titulo: "Colegios, barrio y prensa local" },
    {
      tipo: "parrafo",
      texto: "En un club de base, lo que más jugadores trae sigue pasando cara a cara:",
    },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**Los colegios de la zona.** Pregunta si podéis dejar un cartel, hacer una actividad en educación física o en el recreo, o repartir una invitación para el entrenamiento abierto.",
        "**El entrenamiento abierto o la jornada de puertas abiertas.** Un día en que cualquiera puede venir a probar, sin compromiso. Anúncialo con tiempo y ten a alguien recibiendo a las familias.",
        "**«Trae a un amigo».** Que cada jugador invite a un amigo a un entrenamiento. Es la forma más barata de conseguir jugadores, porque llegan con alguien que ya conocen.",
        "**Los comercios del barrio.** Pide dejar un cartel con el calendario o las inscripciones, empezando por vuestros patrocinadores.",
        "**El ayuntamiento.** Pregunta por el registro de entidades, la agenda municipal, las ferias de asociaciones o las actividades de verano: suelen dar difusión gratis a los clubes de la localidad.",
        "**La prensa y la radio local.** Mándales una nota corta con una historia, no solo un resultado: un ascenso, un equipo femenino nuevo, un torneo solidario, un jugador de la cantera que sube al primer equipo.",
      ],
    },
    {
      tipo: "ejemplo",
      titulo: "Ejemplo de nota corta para la prensa local",
      lineas: [
        "Asunto: El Club Deportivo Las Palmeras abre su primer equipo femenino infantil",
        "",
        "El Club Deportivo Las Palmeras ha creado este año su primer equipo femenino infantil, con 14 jugadoras del barrio. Entrenan martes y jueves en el pabellón municipal y juegan su primer partido en casa el sábado 17 a las 11:00.",
        "",
        "El club busca más chicas de 12 y 13 años que quieran probar: pueden venir a cualquier entrenamiento sin compromiso.",
        "",
        "Contacto: Luis, 600 000 000. Fotos del equipo, con permiso de las familias, en el enlace.",
      ],
    },

    { tipo: "apartado", id: "cuando", antetitulo: "El momento justo", titulo: "Cuándo promocionar el club" },
    {
      tipo: "parrafo",
      texto:
        "No hace falta estar promocionando todo el año con la misma fuerza. Concentra el esfuerzo en los momentos en que las familias deciden:",
    },
    {
      tipo: "tabla",
      filas: [
        ["Cuándo", "Qué hacer"],
        ["Final de temporada (mayo y junio)", "Inscripciones para la temporada que viene, fiesta de fin de temporada, campus de verano"],
        ["Vuelta al cole (septiembre)", "Entrenamientos abiertos, colegios, carteles en el barrio. Es cuando más familias buscan actividad"],
        ["Navidad", "Torneo, foto de grupo, felicitación con los patrocinadores"],
        ["Durante la temporada", "Partidos, resultados y protagonistas cada semana"],
      ],
      nota: "Las fechas cambian según el deporte y la comunidad: ajústalas a cuándo empieza tu competición.",
    },
    {
      tipo: "consejo",
      titulo: "Pregunta cómo os han conocido",
      texto:
        "Añade una pregunta en la hoja de inscripción: «¿Cómo nos has conocido?». Al final de la temporada sabrás qué ha funcionado (el colegio, Instagram, un amigo) y dónde poner el esfuerzo el año siguiente.",
    },

    { tipo: "apartado", id: "patrocinadores", antetitulo: "Y de paso", titulo: "Un club conocido consigue más patrocinadores" },
    {
      tipo: "parrafo",
      texto:
        "Todo lo anterior también trabaja para el patrocinio: más familias, más gente en la grada y más seguidores son justo los números que le enseñas a una empresa. Si ya tienes eso, el siguiente paso está en [cómo conseguir patrocinio deportivo para tu club](/guias/como-conseguir-patrocinadores-para-un-club-deportivo), y las formas de ofrecerlo, en [tipos de patrocinio deportivo](/guias/tipos-de-patrocinio-deportivo).",
    },
    {
      tipo: "checklist",
      titulo: "Para empezar esta semana",
      elementos: [
        "Elige un objetivo para la temporada: jugadores, público o patrocinadores.",
        "Revisa que la página del club diga categorías, horarios, lugar y cómo apuntarse.",
        "Pon el enlace de la página en la bio de Instagram y mándalo al grupo de familias.",
        "Pide el permiso de imagen a las familias que aún no lo hayan dado.",
        "Apunta en el calendario la próxima fecha de inscripción y prepara qué vas a hacer.",
      ],
    },
    {
      tipo: "llamada",
      titulo: "La página de tu club, lista para compartir",
      texto:
        "En ApoyaClub tu club tiene una página con escudo, fotos, equipos, categorías, instalaciones y patrocinadores, con una dirección que puedes mandar por WhatsApp. Te da el texto para la bio de Instagram y un botón para la web del club, y ves cuánta gente la visita cada semana.",
    },
  ],
  preguntas: [
    {
      pregunta: "¿Cómo puedo promocionar mi club deportivo sin dinero?",
      respuesta:
        "Con una página del club que responda lo que pregunta una familia, publicaciones constantes en Instagram y WhatsApp, colegios de la zona, un entrenamiento abierto, «trae a un amigo», carteles en los comercios del barrio y notas a la prensa local. Nada de eso necesita presupuesto, solo constancia.",
    },
    {
      pregunta: "¿Qué red social es mejor para un club deportivo?",
      respuesta:
        "Para un club de base, Instagram, porque es la red social más usada en España, y WhatsApp para llegar a las familias, que lo usa casi todo el mundo. Facebook sigue sirviendo para vecinos y abuelos. TikTok solo si alguien del club quiere hacer vídeos.",
    },
    {
      pregunta: "¿Puedo publicar fotos de jugadores menores?",
      respuesta:
        "Solo con permiso. Desde los 14 años puede darlo el propio menor; por debajo, su padre, madre o tutor. Lo más práctico es pedirlo por escrito en la inscripción y no publicar a quien no lo haya dado.",
    },
    {
      pregunta: "¿Cuándo es el mejor momento para buscar jugadores?",
      respuesta:
        "Al final de la temporada, cuando las familias piensan en la siguiente, y en septiembre, con la vuelta al cole. Concentra ahí los entrenamientos abiertos, la visita a los colegios y los carteles.",
    },
  ],
  relacionadas: [
    "como-conseguir-patrocinadores-para-un-club-deportivo",
    "tipos-de-patrocinio-deportivo",
    "ideas-de-patrocinio-para-clubes-deportivos",
  ],
};
