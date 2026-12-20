import type { Guia } from "@/lib/guias/tipos";

/**
 * Cómo conseguir que el patrocinador renueve (Rafael, 20/12/2026).
 *
 * Sin estadísticas de renovación: no hay ninguna fuente fiable sobre
 * cuántos patrocinadores del deporte base repiten ni por qué. La guía
 * se queda en lo práctico (cuándo hacer cada cosa, qué poner en el
 * informe, cómo pedirlo) y remite a los modelos de correo 6 y 7.
 * Lo que dice de ApoyaClub (tareas con fecha, avisos de mitad y final
 * de temporada, informe en PDF, registro de público) está en la web y
 * en el panel tal cual.
 */
export const queElPatrocinadorRenueve: Guia = {
  slug: "como-conseguir-que-el-patrocinador-renueve",
  categoria: "clubes",
  titulo: "Cómo conseguir que tu patrocinador renueve: qué hacer durante la temporada",
  tituloSeo: "Cómo conseguir que un patrocinador renueve con tu club",
  descripcion:
    "Qué hacer desde que firmas hasta junio para que el patrocinador de tu club repita: cumplir, guardar pruebas, mandar un informe y pedir la renovación a tiempo.",
  entradilla:
    "Conseguir un patrocinador nuevo cuesta mucho más que mantener el que ya tienes. Y la renovación no se juega en la reunión de junio: se juega en todo lo que haces, y enseñas, durante la temporada.",
  portada: "/guias/que-el-patrocinador-renueve.webp",
  portadaAlt:
    "Resumen de la guía: la temporada de un patrocinio en cinco momentos, desde la firma hasta la renovación, con lo que conviene hacer en cada uno",
  publicada: "2026-12-20",
  actualizada: "2026-12-20",
  resumen: [
    "Un patrocinador renueva cuando ve claro lo que ha recibido por su dinero. Tu trabajo es cumplir lo prometido y poder demostrarlo.",
    "Apunta todo lo que prometes con su fecha y guarda una prueba de cada cosa: fotos, enlaces de las publicaciones, cuánta gente vino a los partidos.",
    "Mándale un informe a mitad de temporada y otro al final, antes de hablar de renovar.",
    "Pide la renovación con tiempo, uno o dos meses antes de que acabe el acuerdo, y llega con una propuesta para la temporada siguiente.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "desde-la-firma", antetitulo: "Antes de nada", titulo: "La renovación empieza el día que firmas" },
    {
      tipo: "parrafo",
      texto:
        "Cuando una empresa no repite, rara vez es por un solo motivo. Pero hay uno que el club sí puede evitar: que al final de la temporada la empresa no sepa decir qué recibió. Si nadie se lo ha contado, el patrocinio se queda en «les dimos dinero y no sé muy bien qué pasó».",
    },
    {
      tipo: "parrafo",
      texto: "Por eso, el mismo día que cerráis el acuerdo, deja tres cosas claras:",
    },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**Qué vas a hacer y cuándo.** No «publicidad en redes», sino «una publicación al mes mencionando la tienda, de septiembre a mayo». Lo ideal es que esté por escrito; lo explicamos en la [guía del contrato](/guias/contrato-de-patrocinio-deportivo).",
        "**Con quién hablas en la empresa.** Una persona, con su teléfono o su correo. Así sabes a quién mandar las fotos y el informe.",
        "**Qué le importa a la empresa.** ¿Quiere clientes nuevos, que la conozcan en el pueblo, una imagen de empresa que apoya el deporte? Pregúntalo: es lo que tendrás que enseñarle en junio.",
      ],
    },
    {
      tipo: "consejo",
      titulo: "Si buscan clientes, pactad cómo contarlos",
      texto:
        "Un descuento para las familias del club con un código («LASPALMERAS10») o una tarjeta permite a la empresa saber cuántos clientes le llegan gracias al patrocinio. Es el dato que más ayuda a renovar, porque lo cuenta la propia empresa.",
    },

    { tipo: "apartado", id: "calendario", antetitulo: "Paso a paso", titulo: "Qué hacer en cada momento de la temporada" },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**Al firmar.** Apunta cada cosa prometida con su fecha. Haz la primera publicación dando la bienvenida al patrocinador.",
        "**Durante la temporada.** Cumple cada cosa en su fecha y guarda la prueba: la foto, el enlace, la captura. Apunta cuánta gente viene a cada partido.",
        "**De vez en cuando.** Mándale alguna foto o una publicación en la que sale. Dos líneas por WhatsApp bastan: que sepa que os acordáis de él.",
        "**A mitad de temporada.** Mándale un informe de progreso: lo que ya está hecho y lo que falta. Si algo se ha retrasado, dilo tú antes de que lo pregunte.",
        "**Uno o dos meses antes del final.** Mándale el informe de la temporada y pídele una reunión o una llamada para hablar de la siguiente.",
        "**En la reunión.** Repasa el informe, pregúntale qué le ha funcionado y qué no, y preséntale tu propuesta para la próxima temporada.",
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "No hace falta agobiar a la empresa con mensajes. Lo importante es que nunca se quede más de unas semanas sin saber de vosotros y que, cuando llegue la conversación de renovar, ya tenga en la cabeza lo que ha recibido.",
    },

    { tipo: "apartado", id: "pruebas", antetitulo: "Lo que se ve", titulo: "Guarda una prueba de cada cosa" },
    {
      tipo: "parrafo",
      texto:
        "Lo que no se puede enseñar es como si no se hubiera hecho. Acostúmbrate a guardar la prueba en el momento, porque en mayo nadie se acuerda de dónde estaba la foto de octubre.",
    },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "📸", titulo: "Fotos", texto: "El equipo con la camiseta, la lona en el campo, la entrega de trofeos con el patrocinador." },
        { icono: "🔗", titulo: "Enlaces", texto: "Cada publicación en redes en la que aparece la empresa, con su fecha." },
        { icono: "👥", titulo: "Público", texto: "Cuánta gente vino a cada partido en casa. Con eso sale la media y el total de la temporada." },
        { icono: "🏷️", titulo: "Clientes", texto: "Si hay descuento para las familias, cuántas veces se usó. Ese número lo tiene la empresa: pregúntaselo." },
      ],
    },
    {
      tipo: "consejo",
      titulo: "Solo números reales",
      texto:
        "Si un dato no lo tienes, no lo pongas. Un número inflado en el informe es lo que más daño hace a la confianza, y justo en el momento en que le vas a pedir que siga.",
    },

    { tipo: "apartado", id: "informe", antetitulo: "El argumento", titulo: "Qué poner en el informe para el patrocinador" },
    {
      tipo: "parrafo",
      texto:
        "El informe no tiene que ser largo. Una o dos páginas, claras, que la empresa pueda leer en cinco minutos y enseñar a quien decida en su casa.",
    },
    {
      tipo: "lista",
      elementos: [
        "**Lo que se prometió y lo que se ha hecho**, punto por punto. Si algo no se pudo hacer, dilo y explica por qué.",
        "**Las pruebas**: dos o tres fotos y los enlaces de las publicaciones.",
        "**Los números que tengas**: público medio en los partidos, publicaciones en las que salió, clientes que llegaron con el descuento.",
        "**Algo del club**: cómo ha ido la temporada, cuántos niños y niñas han jugado, para qué se ha usado el dinero.",
        "**Las gracias**, sin rodeos.",
      ],
    },
    {
      tipo: "ejemplo",
      titulo: "Modelo de informe de fin de temporada (para copiar y adaptar)",
      lineas: [
        "Informe de la temporada [2026-2027] · [Nombre del club] para [Nombre de la empresa]",
        "",
        "1. Lo que acordamos y lo que hemos hecho",
        "· Logo en la camiseta del [equipo]: hecho, en los [número] partidos de la temporada.",
        "· Una publicación al mes en redes: [número] de [número] publicadas (enlaces abajo).",
        "· Lona en el campo: colocada en los [número] partidos en casa.",
        "· [Lo que no se pudo hacer]: no se hizo porque [motivo]. A cambio, [lo que ofrecéis].",
        "",
        "2. Las pruebas",
        "· Fotos: [2 o 3 fotos del equipo con la camiseta, la lona, la entrega de trofeos].",
        "· Publicaciones: [enlace 1], [enlace 2], [enlace 3]…",
        "",
        "3. Los números (solo los que tengáis)",
        "· Público medio en los partidos en casa: [número] personas; en total, [número] en la temporada.",
        "· Familias que usaron el descuento: [número, si la empresa os lo ha dicho].",
        "",
        "4. La temporada del club",
        "· [Cuántos niños y niñas han jugado, resultados, para qué se ha usado el dinero].",
        "",
        "Gracias por estar con nosotros esta temporada. Nos gustaría hablar contigo de la próxima: ¿te viene bien quedar la semana del [fecha]?",
      ],
    },
    {
      tipo: "consejo",
      titulo: "Mándalo tú, con dos líneas tuyas",
      texto:
        "Un PDF adjunto con un mensaje personal («Te mando el resumen de la temporada, gracias por estar con nosotros») llega mucho mejor que un correo automático. Y si podéis, enseñadlo en persona.",
    },

    { tipo: "apartado", id: "pedir-la-renovacion", antetitulo: "La conversación", titulo: "Cómo pedir la renovación" },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**Con tiempo.** Uno o dos meses antes de que acabe el acuerdo, para que la empresa tenga tiempo de decidir y de reservar el dinero.",
        "**Después del informe, no antes.** Primero que vea lo que ha recibido; luego, la pregunta.",
        "**Escuchando.** Pregúntale qué le ha funcionado y qué cambiaría. A veces la empresa quiere seguir, pero de otra forma.",
        "**Con una propuesta concreta.** La misma que este año, una más grande (otro equipo, un torneo con su nombre) o una ajustada a lo que te ha dicho. Con su precio y lo que incluye.",
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "Si prefieres escribir antes de quedar, tienes un modelo en la guía de correos: [correo para renovar con un patrocinador](/guias/como-pedir-patrocinio-por-correo-modelos#renovar).",
    },
    {
      tipo: "consejo",
      titulo: "¿Se puede subir el precio al renovar?",
      texto:
        "Sí, si das más: más publicaciones, más equipos, un torneo. Si el precio sube y lo que recibe la empresa es lo mismo, explícalo con algo que pueda comprobar, como que este año ha venido más gente a los partidos. Y ofrécele firmar dos temporadas: a la empresa le da un precio estable y al club, tranquilidad.",
    },

    { tipo: "apartado", id: "si-dice-que-no", antetitulo: "No siempre sale", titulo: "Si la empresa no renueva" },
    {
      tipo: "parrafo",
      texto:
        "Puede pasar por motivos que no tienen nada que ver con el club: un mal año, un cambio en la empresa, otros gastos. Cómo te despidas decide si vuelve más adelante.",
    },
    {
      tipo: "lista",
      elementos: [
        "Dale las gracias por la temporada, en privado y, si quiere, en público.",
        "Pregúntale el motivo, sin discutirlo. Te servirá para el siguiente patrocinador.",
        "Ofrécele algo más pequeño, por si el problema es el dinero.",
        "Déjale la puerta abierta y apúntate volver a escribirle la temporada siguiente.",
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "Para contestar a un «no», tienes otro modelo en la guía de correos: [qué contestar cuando una empresa dice que no](/guias/como-pedir-patrocinio-por-correo-modelos#cuando-dicen-que-no).",
    },
    {
      tipo: "error",
      titulo: "Los errores que más se repiten",
      texto:
        "Desaparecer después de cobrar, no guardar las pruebas, pedir la renovación la semana antes de que acabe el acuerdo, mandar el mismo informe a todos los patrocinadores y prometer cosas en la renovación que este año no se cumplieron.",
    },
    {
      tipo: "llamada",
      titulo: "Lo prometido, con su fecha, y el informe en un clic",
      texto:
        "En ApoyaClub apuntas lo que has prometido a cada empresa con su fecha, ves al entrar lo que toca hoy y lo que se te ha pasado, registras el público de cada partido y generas un informe en PDF con lo cumplido y sus enlaces. El panel te recuerda mandarlo a mitad de temporada y antes de hablar de renovar.",
    },
    {
      tipo: "checklist",
      titulo: "Antes de pedir la renovación",
      elementos: [
        "Hemos cumplido todo lo prometido, o sabemos explicar lo que no.",
        "Tengo fotos y enlaces de cada cosa.",
        "Los números del informe son reales.",
        "La empresa ha recibido el informe antes de la reunión.",
        "Faltan al menos uno o dos meses para que acabe el acuerdo.",
        "Llevo una propuesta concreta para la próxima temporada, con su precio.",
      ],
    },
  ],
  preguntas: [
    {
      pregunta: "¿Cuándo hay que pedir la renovación a un patrocinador?",
      respuesta:
        "Uno o dos meses antes de que acabe el acuerdo, y después de mandarle el informe de la temporada. Pedirla la semana anterior deja a la empresa sin tiempo para decidir y para reservar el dinero.",
    },
    {
      pregunta: "¿Qué debe incluir el informe para el patrocinador?",
      respuesta:
        "Lo que se prometió y lo que se ha hecho, punto por punto; fotos y enlaces de cada cosa; los números reales que tengas (público, publicaciones, clientes con el descuento), y un resumen de la temporada del club. Mejor una o dos páginas que un documento largo.",
    },
    {
      pregunta: "¿Puedo subir el precio al renovar el patrocinio?",
      respuesta:
        "Sí, sobre todo si das más a cambio: más publicaciones, más equipos o un torneo. Si lo que recibe la empresa es lo mismo, explica la subida con datos que pueda comprobar, como más público en los partidos.",
    },
    {
      pregunta: "¿Qué hago si no hemos podido cumplir algo de lo prometido?",
      respuesta:
        "Díselo tú antes de que lo pregunte, explica por qué y ofrece algo a cambio: otra publicación, una mención en un partido importante o un descuento en la renovación. Ocultarlo es lo que de verdad hace perder la confianza.",
    },
    {
      pregunta: "¿Conviene firmar el patrocinio por varias temporadas?",
      respuesta:
        "Puede convenir a los dos: el club tiene ingresos asegurados y la empresa un precio estable. Si es el primer año con esa empresa, a veces es mejor empezar por una temporada y proponer las siguientes al renovar.",
    },
  ],
  relacionadas: [
    "como-pedir-patrocinio-por-correo-modelos",
    "contrato-de-patrocinio-deportivo",
    "cuanto-cobrar-por-un-patrocinio-deportivo",
  ],
};
