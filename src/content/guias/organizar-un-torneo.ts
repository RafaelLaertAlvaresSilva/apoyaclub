import type { Guia } from "@/lib/guias";

/**
 * Cómo organizar un torneo deportivo (Rafael, 27/12/2026).
 *
 * Los torneos son de lo que más patrocinio mueve en un club de base
 * (nombre del torneo, lonas, trofeos, bolsa del participante), así que
 * la guía lleva a ApoyaClub por ahí. Lo legal cambia según el municipio y
 * la comunidad: se explica lo común y se pone de ejemplo Alicante.
 *
 * Fuentes (abiertas el 27/12/2026):
 * - Ayuntamiento de Alicante, procedimiento de solicitud de eventos
 *   deportivos: pedirlo al menos 60 días antes por la sede electrónica,
 *   con un dossier del evento; una vez autorizado, certificados del
 *   seguro de responsabilidad civil y del de accidentes.
 *   https://www.alicante.es/sites/default/files/documentos/202305/01-procedimiento-solictud-eventos-general_0.pdf
 *   https://www.alicante.es/sites/default/files/documentos/202106/02._procedimiento_solictud_eventos_a_deportes_ok_.pdf
 * - Declaración responsable de Alicante (2026): seguro de RC (Ley 14/2010
 *   de espectáculos de la C. V., art. 18, y Ley 2/2011 del Deporte de la
 *   C. V., art. 29.1) y de accidentes (RD 849/1993 y art. 29.2).
 *   https://www.alicante.es/sites/default/files/documentos/202603/01-declaracion-responsable-eventos.pdf
 * - DGT: los eventos deportivos en vías de uso público necesitan
 *   autorización previa; se pide al ayuntamiento si todo es casco urbano;
 *   a la DGT, con 30 días de antelación como mínimo, cuando le toca; hay
 *   que justificar los seguros de RC y de accidentes.
 *   https://www.dgt.es/nuestros-servicios/autorizaciones-obras-y-usos-excepcionales-de-la-via/usos-excepcionales-de-la-via/eventos-deportivos/celebracion-de-un-evento-deportivo/index.html
 *   https://sede.dgt.gob.es/es/movilidad/usos-excepcionales-de-la-via/eventos-deportivos-y-calendario/solicitud-de-un-evento-deportivo/
 * - AEPD, consentimiento de menores (LOPDGDD art. 7): por debajo de 14
 *   años lo dan los padres o tutores.
 *   https://www.aepd.es/infografias/infografia-consentimiento-menores.pdf
 * - AEPD, PS/00468/2021: multa de 2.000 euros a un club por obligar a dar
 *   el consentimiento para cualquier fin, sobre todo para subir a redes
 *   las imágenes de los deportistas.
 *   https://www.aepd.es/es/documento/reposicion-ps-00468-2021.pdf
 */
export const organizarUnTorneo: Guia = {
  slug: "como-organizar-un-torneo-deportivo",
  categoria: "clubes",
  titulo: "Cómo organizar un torneo deportivo: permisos, seguros y patrocinadores",
  tituloSeo: "Cómo organizar un torneo deportivo: permisos y patrocinio",
  descripcion:
    "Cómo organizar un torneo deportivo de base: calendario, permisos, seguros, inscripciones y fotos de menores, y cómo conseguir patrocinadores para pagarlo.",
  entradilla:
    "Un torneo bien hecho da visibilidad al club, une a las familias y puede dejar dinero. Pero hay que pedir los permisos con tiempo, tener los seguros en regla y saber qué ofrecer a las empresas. Aquí tienes el orden y lo que te van a pedir.",
  portada: "/guias/organizar-un-torneo.webp",
  portadaAlt: "Cómo organizar un torneo deportivo: calendario, permisos, seguros y patrocinadores",
  publicada: "2026-12-27",
  actualizada: "2026-12-27",
  resumen: [
    "Empieza con al menos tres meses de margen: algunos ayuntamientos piden la solicitud 60 días antes, y la DGT, 30 días si el torneo pasa por carretera.",
    "Casi siempre te pedirán dos seguros: el de responsabilidad civil del organizador y el de accidentes de los participantes. A los federados les cubre su licencia.",
    "Si hay menores de 14 años, el permiso para usar sus datos y publicar sus fotos lo dan sus padres, y tiene que ser una casilla aparte de la inscripción.",
    "El torneo es lo más fácil de patrocinar: el nombre, las lonas, los trofeos y la bolsa del participante se venden por separado y cubren los gastos.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "calendario", antetitulo: "Con tiempo", titulo: "El calendario de un torneo" },
    {
      tipo: "parrafo",
      texto:
        "El error más común es empezar a moverse un mes antes. Entre los permisos, los patrocinadores y las inscripciones, lo cómodo es empezar unos tres meses antes:",
    },
    {
      tipo: "tabla",
      filas: [
        ["Cuándo", "Qué hacer"],
        ["3 meses antes", "Fecha, sitio, formato y presupuesto. Reservar la instalación. Preparar las opciones de patrocinio."],
        ["2 meses antes", "Pedir la autorización al ayuntamiento. Escribir a las empresas. Hablar con la federación si quieres árbitros o que cuente como oficial."],
        ["1 mes antes", "Contratar o confirmar los seguros. Abrir inscripciones. Pedir la autorización de la DGT si pasa por carretera."],
        ["1 semana antes", "Cuadro de partidos, voluntarios, botiquín, trofeos y lonas de los patrocinadores."],
        ["Después", "Fotos y resultados, agradecimiento público a los patrocinadores y un resumen para cada uno."],
      ],
      nota: "Los plazos exactos los pone cada ayuntamiento: mira su sede electrónica o pregunta en el área de deportes.",
    },

    { tipo: "apartado", id: "permisos", antetitulo: "Papeles", titulo: "Qué permisos hacen falta" },
    {
      tipo: "parrafo",
      texto:
        "Depende de dónde se juegue. En una **instalación municipal**, lo normal es pedir autorización al ayuntamiento. En Alicante, por ejemplo, se pide por la sede electrónica **al menos 60 días antes**, con un dossier que explique el evento, y una vez autorizado hay que presentar los certificados de los seguros.",
    },
    {
      tipo: "parrafo",
      texto:
        "Si el torneo **ocupa la calle o la carretera** (una carrera, una marcha ciclista), necesita una autorización previa de tráfico. Se pide al ayuntamiento si todo pasa por el casco urbano y, en otros casos, a la [DGT](https://www.dgt.es/nuestros-servicios/autorizaciones-obras-y-usos-excepcionales-de-la-via/usos-excepcionales-de-la-via/eventos-deportivos/celebracion-de-un-evento-deportivo/index.html), con **al menos 30 días de antelación**.",
    },
    {
      tipo: "consejo",
      titulo: "El dossier del torneo te sirve dos veces",
      texto:
        "El ayuntamiento te pedirá un dossier con qué es el torneo, cuándo, dónde, cuántos participantes y cómo se organiza. Con eso mismo, y unas páginas sobre lo que puede ganar una empresa, tienes el [dossier de patrocinio](/guias/como-hacer-un-dossier-de-patrocinio-deportivo).",
    },

    { tipo: "apartado", id: "seguros", antetitulo: "Si algo sale mal", titulo: "Los seguros que te van a pedir" },
    {
      tipo: "tarjetas",
      elementos: [
        {
          icono: "🛡️",
          titulo: "Responsabilidad civil",
          texto: "Cubre los daños que el torneo cause a otros: público, instalación o terceros. Es del club organizador.",
        },
        {
          icono: "🩹",
          titulo: "Accidentes",
          texto: "Cubre las lesiones de los participantes. Los federados ya lo tienen con su licencia; los que no lo están, no.",
        },
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "En la Comunitat Valenciana, la declaración responsable que pide Alicante cita la ley de espectáculos y la del deporte para el de responsabilidad civil, y el [Real Decreto 849/1993](https://www.boe.es/eli/es/rd/1993/06/04/849/con) (las coberturas mínimas del seguro deportivo) para el de accidentes. La DGT también pide justificar los dos seguros en los eventos por carretera.",
    },
    {
      tipo: "error",
      titulo: "Los participantes que no tienen licencia",
      texto:
        "Si en el torneo juegan personas sin licencia federativa (un torneo abierto, de empresas o de padres), la licencia no les cubre. Pregunta a tu aseguradora o a tu federación por un seguro de accidentes para ellos.",
    },

    { tipo: "apartado", id: "inscripciones", antetitulo: "Datos y fotos", titulo: "Inscripciones, datos y fotos de menores" },
    {
      tipo: "parrafo",
      texto:
        "En la inscripción vas a recoger nombres, fechas de nacimiento, teléfonos y, seguramente, harás fotos. Si los deportistas tienen **menos de 14 años, el consentimiento lo dan sus padres o tutores** ([AEPD, art. 7 de la LOPDGDD](https://www.aepd.es/infografias/infografia-consentimiento-menores.pdf)).",
    },
    {
      tipo: "parrafo",
      texto:
        "Las fotos para redes **tienen que ser un permiso aparte**, que se pueda decir que no sin quedarse fuera del torneo. La Agencia de Protección de Datos multó con **2.000 euros** a un club por obligar a dar el consentimiento para cualquier fin, sobre todo para subir a las redes las imágenes de los deportistas ([AEPD, PS/00468/2021](https://www.aepd.es/es/documento/reposicion-ps-00468-2021.pdf)).",
    },
    {
      tipo: "checklist",
      titulo: "En la hoja de inscripción",
      elementos: [
        "Solo los datos que necesitas para el torneo.",
        "Quién es el responsable de los datos (el club) y para qué se usan.",
        "Una casilla aparte, sin marcar, para las fotos y vídeos en redes.",
        "La firma del padre, la madre o el tutor si el deportista tiene menos de 14 años.",
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "Si hay menores, quien trabaje con ellos, también los voluntarios, necesita el certificado de no tener delitos sexuales. Lo explicamos en [cómo crear un club deportivo](/guias/como-crear-un-club-deportivo).",
    },

    { tipo: "apartado", id: "patrocinio", antetitulo: "Que salga a cuenta", titulo: "Cómo conseguir patrocinadores para el torneo" },
    {
      tipo: "parrafo",
      texto:
        "Un torneo es más fácil de vender que una temporada: tiene fecha, sitio, un número de participantes y un público que se puede contar. Y se puede trocear en opciones de distintos precios para que quepan empresas grandes y pequeñas:",
    },
    {
      tipo: "lista",
      elementos: [
        "**El nombre del torneo** («Torneo [empresa] de minibasket»): es la opción principal y la más cara.",
        "**Lonas o vinilos** en la pista o en la meta, y el logo en el cartel y en las redes del club.",
        "**Los trofeos y medallas**, entregados por alguien de la empresa.",
        "**La bolsa del participante**: una muestra, un vale de descuento o un folleto de cada patrocinador.",
        "**Un puesto en el torneo**: el bar, la fruta, una carpa para enseñar sus productos.",
        "**En especie**: el agua, la fruta, la imprenta de los carteles o el fisioterapeuta del torneo, a cambio de aparecer como colaborador.",
      ],
    },
    {
      tipo: "consejo",
      titulo: "Cuenta lo que pasó y vuelve a vender",
      texto:
        "Al acabar, manda a cada patrocinador las fotos donde sale su marca, cuántas personas participaron y las publicaciones donde se le nombró. Es lo que hace que repita al año siguiente. Tienes ideas en [cómo medir el retorno del patrocinio](/guias/retorno-del-patrocinio-deportivo).",
    },
    {
      tipo: "parrafo",
      texto:
        "Si buscas más opciones, en [ideas de patrocinio](/guias/ideas-de-patrocinio-para-clubes-deportivos) tienes más de 100, y antes de cerrar nada, deja por escrito lo que recibe cada empresa con un [contrato sencillo](/guias/contrato-de-patrocinio-deportivo). Ojo: las casas de apuestas tienen límites para patrocinar, y el tabaco no puede ([tipos de patrocinio](/guias/tipos-de-patrocinio-deportivo)).",
    },
    {
      tipo: "llamada",
      titulo: "Pon el torneo en la página de tu club",
      texto:
        "En ApoyaClub cada opción del torneo (el nombre, las lonas, los trofeos) es una oportunidad con lo que incluye y su precio. Las empresas de tu zona la encuentran y te escriben directamente, preparas un dossier a medida de cada una y apuntas lo que les prometes para mandarles el informe al acabar. Y hay más herramientas dentro.",
    },
  ],
  preguntas: [
    {
      pregunta: "¿Qué permisos necesito para organizar un torneo deportivo?",
      respuesta:
        "Depende del sitio. En una instalación municipal, normalmente una autorización del ayuntamiento (en Alicante, pedida al menos 60 días antes). Si el torneo ocupa la calle o la carretera, una autorización de tráfico: del ayuntamiento si todo es casco urbano o de la DGT, con al menos 30 días de antelación.",
    },
    {
      pregunta: "¿Qué seguro necesita un torneo deportivo?",
      respuesta:
        "Normalmente dos: uno de responsabilidad civil del club organizador, para los daños a terceros, y uno de accidentes para los participantes. A los federados les cubre su licencia; a los que no tienen licencia, hay que asegurarlos aparte.",
    },
    {
      pregunta: "¿Puedo publicar fotos de los niños del torneo en redes?",
      respuesta:
        "Solo con permiso. Si tienen menos de 14 años, lo dan sus padres o tutores, y tiene que ser un consentimiento aparte de la inscripción, que se pueda rechazar sin quedarse fuera del torneo. La AEPD ha multado a clubes por no hacerlo así.",
    },
    {
      pregunta: "¿Cómo consigo patrocinadores para un torneo?",
      respuesta:
        "Divide el torneo en opciones de distintos precios (el nombre, las lonas, los trofeos, la bolsa del participante, un puesto) y ofrécelas a los comercios de la zona con fecha, sitio y número de participantes. Después, mándales fotos y datos de lo que salió su marca.",
    },
    {
      pregunta: "¿Con cuánto tiempo hay que empezar a organizar un torneo?",
      respuesta:
        "Lo cómodo es unos tres meses antes. Algunos permisos se piden con 30 o 60 días de antelación, y las empresas necesitan tiempo para decidir si patrocinan.",
    },
  ],
  relacionadas: [
    "ideas-de-patrocinio-para-clubes-deportivos",
    "como-hacer-un-dossier-de-patrocinio-deportivo",
    "retorno-del-patrocinio-deportivo",
  ],
};
