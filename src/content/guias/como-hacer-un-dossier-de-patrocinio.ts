import type { Guia } from "@/lib/guias/tipos";

/**
 * Search Console, diciembre de 2026: «dossier patrocinio club futbol»
 * ya trae visitas de Google a ApoyaClub sin que hubiera una página que
 * respondiera a eso. Esta guía es esa respuesta.
 *
 * 26/12/2026: plantilla en Word para descargar (public/descargas/, se
 * genera con el script de trabajo/dossier/gen.js en el espacio de trabajo
 * de Claude) porque «dossier de patrocinio» estaba en el puesto 39 y
 * «dossier patrocinio deportivo pdf» en el 8.
 */
export const comoHacerUnDossierDePatrocinio: Guia = {
  slug: "como-hacer-un-dossier-de-patrocinio-deportivo",
  categoria: "clubes",
  titulo: "Cómo hacer un dossier de patrocinio deportivo para tu club (con ejemplo)",
  tituloSeo: "Dossier de patrocinio deportivo: plantilla Word gratis (para enviar en PDF)",
  descripcion:
    "Plantilla gratis de dossier de patrocinio deportivo en Word para guardar en PDF, qué debe llevar página a página, un ejemplo de club de fútbol y errores comunes.",
  entradilla:
    "El dossier de patrocinio es lo que la empresa se queda cuando te vas: lo lee con calma y se lo enseña a quien decide. No hace falta que sea largo ni que lo haga un diseñador. Hace falta que responda a una pregunta: qué recibe la empresa si apoya a tu club.",
  portada: "/guias/dossier-de-patrocinio.webp",
  portadaAlt: "Una persona del club enseña un dossier de patrocinio impreso al dueño de un negocio, en el mostrador de su tienda",
  publicada: "2026-12-06",
  actualizada: "2026-12-31",
  resumen: [
    "Un dossier de patrocinio deportivo es un documento corto que presenta tu club a una empresa y le explica qué recibe a cambio de patrocinarlo.",
    "Con cuatro o cinco páginas basta: quiénes sois, vuestros números reales, fotos, las oportunidades de patrocinio que encajan con esa empresa y un contacto claro.",
    "No mandes el mismo a todas: a cada empresa enséñale solo lo que le interesa a ella, en el orden en que le interesa. Puedes partir de nuestra plantilla en Word, gratis.",
    "Llévalo en persona o envíalo en PDF después de hablar con la empresa, nunca como un adjunto suelto en un correo en frío.",
  ],
  cuerpo: [
    {
      tipo: "apartado",
      id: "que-es",
      antetitulo: "Lo básico",
      titulo: "Qué es un dossier de patrocinio y para qué sirve",
    },
    {
      tipo: "parrafo",
      texto:
        "Es el documento que presenta tu club a una empresa que podría patrocinarlo. Sirve para tres cosas: que la empresa **entienda en dos minutos quiénes sois**, que **vea qué puede recibir** y que tenga algo que **enseñar a su socio o a quien decide** cuando tú ya no estás delante.",
    },
    {
      tipo: "parrafo",
      texto:
        "Por eso el dossier no es una carta pidiendo ayuda ni la memoria del club. Es una **propuesta**: habla menos de lo que necesita el club y más de lo que gana la empresa.",
    },
    {
      tipo: "apartado",
      id: "pagina-a-pagina",
      antetitulo: "La estructura",
      titulo: "Qué debe llevar, página a página",
    },
    {
      tipo: "tabla",
      filas: [
        ["Página", "Qué va", "Para qué"],
        ["1. Portada", "Escudo, nombre del club, una foto del equipo y «Propuesta de patrocinio para [empresa]»", "Que sepa desde el principio que está hecho para ella"],
        ["2. Quiénes somos", "El club en pocas líneas: deporte, años, categorías, dónde jugáis y qué os hace especiales", "Darle contexto sin aburrir"],
        ["3. Nuestros números", "Equipos, jugadores, familias, partidos en casa, público y seguidores en redes", "Que pueda valorar a cuánta gente llega"],
        ["4. Las propuestas", "Dos o tres oportunidades de patrocinio que encajan con esa empresa, con lo que recibe con cada una", "Que elija algo concreto"],
        ["5. Contacto", "Nombre, teléfono y correo de quien lleva el patrocinio, y el siguiente paso", "Que sepa a quién llamar"],
      ],
      nota: "Si tienes patrocinadores actuales, puedes añadir sus logos en la página 2 o 3: a una empresa le da confianza ver que otras ya os apoyan.",
    },
    {
      tipo: "consejo",
      titulo: "Descarga la plantilla en Word, gratis",
      texto:
        "[Descargar la plantilla de dossier de patrocinio deportivo (Word)](/descargas/plantilla-dossier-patrocinio-deportivo.docx). Tiene estas cinco páginas listas para rellenar, con recuadros de ayuda en cada una y una tabla para tus números que te recuerda de dónde sacar cada dato. Cuando la tengas, guárdala en PDF para enviarla. No hace falta registrarse.",
    },
    {
      tipo: "parrafo",
      texto:
        "Para la página de los números, antes mira [a cuánta gente llega tu club](/alcance-club-deportivo): pones jugadores, familias, socios, público y seguidores, y te da las frases para contárselo a una empresa sin inflar nada, y qué cifras conviene destacar y cuáles todavía no.",
    },
    {
      tipo: "apartado",
      id: "ejemplo-futbol",
      antetitulo: "Ejemplo",
      titulo: "Un ejemplo de dossier para un club de fútbol",
    },
    {
      tipo: "parrafo",
      texto:
        "Este es el contenido de un dossier para un club de fútbol base inventado, preparado para una óptica del barrio. Cambia los datos por los de tu club: lo importante es la forma de contarlo.",
    },
    {
      tipo: "ejemplo",
      titulo: "Dossier del CD Las Palmeras para Óptica Visión",
      lineas: [
        "PORTADA",
        "CD Las Palmeras · Propuesta de patrocinio para Óptica Visión · Temporada 2026-2027",
        "",
        "QUIÉNES SOMOS",
        "Club de fútbol base del barrio de Las Palmeras, con 12 equipos desde prebenjamín hasta juvenil. Jugamos en el campo municipal, a cinco minutos de tu óptica.",
        "",
        "NUESTROS NÚMEROS",
        "180 jugadores y jugadoras · unas 300 familias · partidos en casa casi todos los sábados · 1.200 seguidores en Instagram.",
        "",
        "LO QUE TE PROPONEMOS",
        "Opción 1 · Tu logo en la equipación del equipo alevín, en cada partido y en cada foto de la temporada.",
        "Opción 2 · Revisión de la vista para los jugadores al empezar la temporada, anunciada en nuestras redes y en el grupo de familias.",
        "",
        "CONTACTO",
        "Luis Martín, directiva del club · 600 000 000 · patrocinio@cdlaspalmeras.es",
        "¿Te va bien que lo veamos juntos diez minutos el jueves?",
      ],
    },
    {
      tipo: "consejo",
      titulo: "Fíjate en la opción 2",
      texto:
        "Las mejores propuestas tienen que ver con el negocio de la empresa. Una revisión de la vista para los jugadores le trae clientes a la óptica; a una panadería le encajaría más el almuerzo del torneo, y a un taller, la valla del campo.",
    },
    {
      tipo: "apartado",
      id: "adaptarlo",
      antetitulo: "La clave",
      titulo: "Un dossier distinto para cada empresa",
    },
    {
      tipo: "parrafo",
      texto:
        "El error más habitual es hacer un único dossier con todas las oportunidades del club y mandárselo a todo el mundo. La empresa tiene que buscar qué le interesa, y casi nunca lo hace. Mejor partir de una base y cambiar en cada caso:",
    },
    {
      tipo: "lista",
      elementos: [
        "**El nombre de la empresa en la portada.**",
        "**Las propuestas:** solo dos o tres, las que encajan con su negocio y su tamaño.",
        "**El orden:** primero la que crees que más le va a gustar.",
        "**Un dato que le toque de cerca:** cuántas familias del club viven en su barrio, o que el campo está al lado de su local.",
      ],
    },

    {
      tipo: "apartado",
      id: "diseno",
      antetitulo: "El aspecto",
      titulo: "Diseño y formato: lo justo",
    },
    {
      tipo: "checklist",
      titulo: "Para que se lea bien",
      elementos: [
        "Fotos reales del club: el equipo, la grada con gente, un torneo. Mejor una foto del móvil bien hecha que una imagen de internet.",
        "Poco texto por página y letra grande. Si no se entiende de un vistazo, sobra texto.",
        "Los colores y el escudo del club, siempre los mismos.",
        "En PDF para enviarlo, y en papel si vas en persona. El Word, para cambiarlo tú en cada empresa.",
        "Revisa nombres y números antes de enviarlo: un error en el nombre de la empresa lo estropea todo.",
      ],
    },
    {
      tipo: "apartado",
      id: "errores",
      antetitulo: "Para terminar",
      titulo: "Los errores que hacen que un dossier no funcione",
    },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "📚", titulo: "Demasiado largo", texto: "Veinte páginas no se leen. Cuatro o cinco, sí." },
        { icono: "🙏", titulo: "Pedir en vez de proponer", texto: "«Necesitamos ayuda» no dice qué recibe la empresa." },
        { icono: "🔢", titulo: "Números inflados", texto: "Si luego va a un partido y no cuadra, pierdes la confianza." },
        { icono: "📎", titulo: "Adjunto en frío", texto: "Un PDF de un desconocido no se abre. Primero habla; luego envíalo." },
        { icono: "🧩", titulo: "Todo para todos", texto: "Si no está adaptado a su negocio, la empresa no encuentra su sitio." },
      ],
    },
    { tipo: "apartado", id: "en-apoyaclub", antetitulo: "Más fácil", titulo: "O móntalo en ApoyaClub" },
    {
      tipo: "parrafo",
      texto:
        "La plantilla en Word sirve para empezar. Si prefieres no montarlo todo a mano, en [ApoyaClub](/para-clubes) el club rellena sus datos una vez y el dossier se genera con ellos, cada vez que lo necesites:",
    },
    {
      tipo: "lista",
      elementos: [
        "**Más información del club:** quiénes sois, la historia, los equipos con su categoría y nivel, la cantera (solo en totales), el público y las instalaciones, además de los patrocinadores actuales.",
        "**Las oportunidades con foto y precio:** cada oportunidad de patrocinio con lo que incluye, el precio y su foto. Para sacar ideas, hay más de 100 ya pensadas.",
        "**Un dossier para cada empresa:** eliges qué apartados y qué oportunidades entran y en qué orden, sin tocar lo demás.",
        "**En PDF y en Word:** el PDF para enviarlo y el Word para retocar lo que quieras.",
        "**Un enlace para mandarlo por WhatsApp o correo:** el dossier se abre en el móvil de la empresa sin que necesite cuenta, y el enlace puede caducar en la fecha que elijas.",
        "**Un código QR:** junto al contacto, lleva a la empresa a la página del club, al vídeo de presentación o al enlace que elijas.",
      ],
    },
    {
      tipo: "llamada",
      titulo: "Tu dossier, sin empezar de cero",
      texto: "Crea la página de tu club, apunta tus oportunidades de patrocinio y descarga un dossier distinto para cada empresa, siempre con los datos del club al día.",
    },
  ],
  preguntas: [
    {
      pregunta: "¿Hay un ejemplo de dossier de patrocinio para un club de fútbol?",
      respuesta:
        "Sí: en esta guía tienes un ejemplo de dossier de un club de fútbol, con datos inventados, y la plantilla en Word para hacer el tuyo y guardarlo en PDF.",
    },
    {
      pregunta: "¿Hay una plantilla de dossier de patrocinio deportivo gratis?",
      respuesta:
        "Sí, en esta guía tienes una plantilla en Word, gratis y sin registrarte, con las cinco páginas (portada, quiénes somos, números, propuestas y contacto) y recuadros de ayuda. Rellénala, adáptala a cada empresa y guárdala en PDF para enviarla.",
    },
    {
      pregunta: "¿Cuántas páginas debe tener un dossier de patrocinio?",
      respuesta:
        "Entre cuatro y seis suele ser suficiente: portada, quiénes sois, vuestros números, las propuestas para esa empresa y el contacto. Lo importante es que se entienda rápido, no que sea largo.",
    },
    {
      pregunta: "¿Pongo precios en el dossier?",
      respuesta:
        "Depende de cómo trabaje tu club. Hay clubes que ponen una cantidad orientativa para cada oportunidad y otros que prefieren hablarlo en persona. Si pones precio, que sea lo que de verdad pides; si no, deja claro qué incluye cada opción para que la empresa pueda valorarla.",
    },
    {
      pregunta: "¿Mejor en PDF o en Word?",
      respuesta:
        "Para enviar, en PDF: se ve igual en cualquier móvil u ordenador y nadie lo cambia sin querer. El Word es para ti, para adaptarlo a cada empresa antes de convertirlo en PDF.",
    },
    {
      pregunta: "¿Puede servir el mismo dossier para todas las empresas?",
      respuesta:
        "Puedes partir de la misma base, pero cambia en cada una la portada, las propuestas y el orden. Una óptica y un taller no buscan lo mismo, y un dossier que parece hecho para ellas convence mucho más.",
    },
    {
      pregunta: "¿Cuándo envío el dossier?",
      respuesta:
        "Después de un primer contacto: una visita, una llamada o un mensaje a alguien que os conoce. Si lo mandas sin avisar a una empresa que no sabe quiénes sois, lo normal es que ni lo abra.",
    },
  ],
  relacionadas: [
    "como-conseguir-patrocinadores-para-un-club-deportivo",
    "patrocinio-para-clubes-de-futbol",
    "ideas-de-patrocinio-para-clubes-deportivos",
  ],
};
