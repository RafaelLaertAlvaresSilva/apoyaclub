import type { Guia } from "@/lib/guias/tipos";

/**
 * Guía para empresas: ideas de patrocinio según el tipo de negocio
 * (Rafael, 31/12/2026). Qué pedir al club, cómo sacarle partido y cómo
 * saber si funciona, sector por sector.
 *
 * Son ideas prácticas, sin cifras ni leyes: nada que haya que comprobar.
 * Lo que ofrece cada negocio (una revisión, un descuento) lo decide el
 * negocio; la guía no promete resultados. La de fisioterapia la conoce
 * Rafael de primera mano.
 */
export const ideasParaTuNegocio: Guia = {
  slug: "ideas-de-patrocinio-para-empresas-segun-tu-negocio",
  categoria: "empresas",
  titulo: "Ideas de patrocinio deportivo para tu negocio: qué pedir al club según tu sector",
  tituloSeo: "Ideas de patrocinio deportivo para empresas según tu negocio",
  descripcion:
    "Qué pedir a un club si tienes un bar, una óptica, un taller, un gimnasio o una academia: ideas por sector, un ejemplo completo y el mensaje para proponerlo.",
  entradilla:
    "Poner el logo en la camiseta es la idea de siempre, pero no la única ni siempre la mejor. Según lo que vendas, hay formas de patrocinar a un club que te acercan mucho más a sus familias. Aquí tienes ideas concretas para nueve tipos de negocio, un ejemplo completo y el mensaje para proponérselo al club.",
  portada: "/guias/ideas-para-tu-negocio.webp",
  portadaAlt:
    "Portada de la guía «Ideas de patrocinio para tu negocio» con iconos de un bar, una óptica, un taller, una inmobiliaria, una academia y una clínica",
  publicada: "2026-12-31",
  actualizada: "2026-12-31",
  resumen: [
    "Pide al club lo que vean tus clientes y, si puedes, algo que les invite a venir a tu negocio: un descuento, una revisión, un menú.",
    "Cada sector tiene su idea fuerte: el bar, el sitio de la comida del club; la óptica o la clínica, una jornada para la cantera; la tienda de deportes, ser proveedor de las equipaciones.",
    "Acuerda desde el principio cómo vas a saber si funciona: un código del club, un vale o el carnet de socio.",
    "Empieza por una idea pequeña y concreta, y amplíala la temporada siguiente si te ha traído clientes.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "regla", antetitulo: "Antes de elegir", titulo: "La regla: que te vean y que tengan un motivo para venir" },
    {
      tipo: "parrafo",
      texto:
        "Un patrocinio funciona mejor cuando hace dos cosas a la vez: **que las familias del club vean tu marca** y **que tengan un motivo para entrar en tu negocio**. El logo cumple lo primero. Lo segundo lo consigue una oferta pensada para ellas.",
    },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "👀", titulo: "Que te vean", texto: "Lona en el campo o el pabellón, camiseta, redes del club, el torneo de la cantera." },
        { icono: "🚪", titulo: "Que vengan", texto: "Un descuento, una revisión, un menú o una prueba gratis solo para la gente del club." },
        { icono: "📏", titulo: "Que se pueda contar", texto: "Un código, un vale o el carnet de socio: así sabes qué clientes llegan por el club." },
      ],
    },
    { tipo: "apartado", id: "comercio", antetitulo: "Comercio y hostelería", titulo: "Bares, alimentación y tiendas de deporte" },
    { tipo: "subtitulo", titulo: "🍽️ Bar o restaurante" },
    {
      tipo: "lista",
      elementos: [
        "**Qué pedir:** que tu local sea el sitio de las comidas y celebraciones del club (fin de temporada, después de los partidos) y tu nombre en la lona del campo.",
        "**Cómo sacarle partido:** un «menú del club» los días de partido, con un precio especial para jugadores y familias.",
        "**Cómo saber si funciona:** cuántos menús del club sirves y cuántas celebraciones del club se hacen en tu local.",
      ],
    },
    { tipo: "subtitulo", titulo: "🥖 Panadería, frutería o supermercado de barrio" },
    {
      tipo: "lista",
      elementos: [
        "**Qué pedir:** poner el almuerzo o la fruta de los torneos de la cantera, con tu marca en las bolsas o en el puesto.",
        "**Cómo sacarle partido:** un vale de descuento dentro de la bolsa, para canjear en tu tienda.",
        "**Cómo saber si funciona:** los vales que vuelven a tu caja.",
      ],
    },
    { tipo: "subtitulo", titulo: "👟 Tienda de deportes" },
    {
      tipo: "lista",
      elementos: [
        "**Qué pedir:** ser el proveedor de las equipaciones o del material del club, con tu nombre en ellas.",
        "**Cómo sacarle partido:** un precio especial para socios en todo lo demás (zapatillas, ropa, protecciones) y un día para probar material en el club.",
        "**Cómo saber si funciona:** las ventas hechas con el carnet de socio o el código del club.",
      ],
    },
    { tipo: "apartado", id: "salud", antetitulo: "Salud y cuidado", titulo: "Ópticas y clínicas" },
    { tipo: "subtitulo", titulo: "👓 Óptica" },
    {
      tipo: "lista",
      elementos: [
        "**Qué pedir:** una jornada de revisión de la vista para los jugadores de la cantera, organizada con el club, y tu nombre en la camiseta de entrenamiento.",
        "**Cómo sacarle partido:** un descuento para socios en gafas y lentillas, también deportivas.",
        "**Cómo saber si funciona:** las citas que piden las familias después de la jornada y las ventas con el código del club.",
      ],
    },
    { tipo: "subtitulo", titulo: "🩺 Clínica de fisioterapia u otro centro de salud" },
    {
      tipo: "lista",
      elementos: [
        "**Qué pedir:** dar una charla de prevención de lesiones a entrenadores y familias, y aparecer en las redes del club como su centro de confianza.",
        "**Cómo sacarle partido:** una primera valoración a precio especial para jugadores y familias.",
        "**Cómo saber si funciona:** los pacientes nuevos que dicen venir del club.",
      ],
    },
    {
      tipo: "consejo",
      titulo: "Lo que más valora un club",
      texto:
        "En un club de base nadie tiene tiempo de organizar una charla o una jornada. Si se la das hecha (fecha, sitio y qué necesitas), es mucho más fácil que salga, y tu negocio queda como el que ayudó de verdad.",
    },
    { tipo: "apartado", id: "servicios", antetitulo: "Servicios", titulo: "Talleres, inmobiliarias, academias y gimnasios" },
    { tipo: "subtitulo", titulo: "🔧 Taller mecánico" },
    {
      tipo: "lista",
      elementos: [
        "**Qué pedir:** tu nombre en la lona del campo y en las publicaciones del club antes de los partidos fuera de casa.",
        "**Cómo sacarle partido:** una revisión del coche a precio especial para las familias que llevan a los jugadores a los partidos.",
        "**Cómo saber si funciona:** los presupuestos y reparaciones con el código del club.",
      ],
    },
    { tipo: "subtitulo", titulo: "🏠 Inmobiliaria" },
    {
      tipo: "lista",
      elementos: [
        "**Qué pedir:** dar nombre al torneo del club o a sus premios, y aparecer en la web y las redes del club.",
        "**Cómo sacarle partido:** un stand en el torneo y una valoración de vivienda sin compromiso para las familias.",
        "**Cómo saber si funciona:** los contactos que dicen venir del club. Es un sector de decisiones largas: mira el resultado a lo largo de la temporada, no del primer mes.",
      ],
    },
    { tipo: "subtitulo", titulo: "📚 Academia o autoescuela" },
    {
      tipo: "lista",
      elementos: [
        "**Qué pedir:** patrocinar a los equipos juveniles, que tienen la edad de tus alumnos, y una beca para un jugador del club.",
        "**Cómo sacarle partido:** un descuento en la matrícula para jugadores y hermanos.",
        "**Cómo saber si funciona:** las matrículas hechas con el código del club.",
      ],
    },
    { tipo: "subtitulo", titulo: "🏋️ Gimnasio o centro deportivo" },
    {
      tipo: "lista",
      elementos: [
        "**Qué pedir:** ocuparte de la preparación física del primer equipo o de una sesión al mes para la cantera, con tu nombre en la ropa de entrenamiento.",
        "**Cómo sacarle partido:** una cuota especial para padres y madres del club, que pasan horas esperando en los entrenamientos.",
        "**Cómo saber si funciona:** las altas nuevas con el código del club.",
      ],
    },
    { tipo: "apartado", id: "resumen-sectores", antetitulo: "De un vistazo", titulo: "La idea fuerte de cada negocio" },
    {
      tipo: "tabla",
      filas: [
        ["Negocio", "Idea que suele funcionar", "Cómo medirlo"],
        ["Bar o restaurante", "Ser el sitio de las comidas del club y un menú para familias", "Menús del club servidos"],
        ["Alimentación", "El almuerzo de los torneos con un vale dentro", "Vales canjeados"],
        ["Tienda de deportes", "Proveedor de equipaciones y precio para socios", "Ventas con el carnet"],
        ["Óptica", "Jornada de revisión para la cantera", "Citas y ventas con código"],
        ["Fisioterapia o salud", "Charla de prevención y valoración especial", "Pacientes que vienen del club"],
        ["Taller", "Revisión especial para las familias que viajan", "Reparaciones con código"],
        ["Inmobiliaria", "Dar nombre al torneo y un stand", "Contactos a lo largo de la temporada"],
        ["Academia o autoescuela", "Patrocinar los juveniles y una beca", "Matrículas con código"],
        ["Gimnasio", "Preparación física del equipo y cuota para padres", "Altas con código"],
      ],
      nota: "Son ideas para empezar. El club conoce a sus familias: pregúntale qué encaja mejor.",
    },
    {
      tipo: "parrafo",
      texto:
        "Con el precio que te pida el club y lo que te deja cada cliente, comprueba en la [calculadora de rentabilidad del patrocinio](/calculadora-rentabilidad-patrocinio) cuántos clientes necesitas al mes para que te salga gratis. Y antes de decidir con qué club, repasa [cómo elegir qué club patrocinar](/guias/como-elegir-que-club-patrocinar).",
    },
    { tipo: "apartado", id: "ejemplo", antetitulo: "Paso a paso", titulo: "Un ejemplo completo: una óptica y un club de baloncesto" },
    {
      tipo: "tabla",
      filas: [
        ["", "Cómo se hace"],
        ["El negocio", "Una óptica de barrio. Sus clientes son, sobre todo, familias de la zona."],
        ["El club", "Un club de baloncesto con cantera, que entrena en el pabellón de al lado."],
        ["Lo acordado", "Su nombre en la camiseta de entrenamiento de la cantera, una jornada de revisión de la vista en el pabellón en octubre y un descuento para socios en gafas y lentillas."],
        ["Lo que hace el club", "Anuncia la jornada y el descuento en sus redes y en el grupo de familias, y lo recuerda en enero."],
        ["Cómo se mide", "Las citas que salen de la jornada y las ventas con el código del club."],
        ["En junio", "El club le manda un resumen con fotos, y la óptica compara clientes y coste para decidir si renueva."],
      ],
      nota: "Ejemplo inventado para ver cómo se monta un patrocinio de principio a fin.",
    },
    { tipo: "apartado", id: "tamanos", antetitulo: "Sin arriesgar", titulo: "Tres tamaños para empezar" },
    {
      tipo: "tabla",
      filas: [
        ["Tamaño", "Qué incluye", "Para quién"],
        ["Para probar", "Una oferta para las familias, anunciada por el club en sus redes", "Si es tu primer patrocinio o el club no te conoce"],
        ["Para que te vean", "Lo anterior y tu nombre en la lona del campo o en la ropa de entrenamiento", "Si ya sabes que sus familias son tus clientes"],
        ["Para ser el de referencia", "Lo anterior, la camiseta o el torneo con tu nombre y una jornada o charla", "Si quieres ser «el negocio del club» en tu zona"],
      ],
      nota: "El precio de cada nivel lo pone el club. Empieza por el primero y sube si te ha traído clientes.",
    },
    { tipo: "apartado", id: "cuando", antetitulo: "El momento", titulo: "Cuándo proponerlo" },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "📅", titulo: "Antes de empezar la temporada", texto: "En la mayoría de deportes de equipo de base empieza en septiembre. Es cuando el club encarga equipaciones y lonas: el mejor momento." },
        { icono: "🎄", titulo: "Torneos de Navidad y Semana Santa", texto: "Muchos clubes organizan torneos de cantera en vacaciones. Patrocinar uno es una forma corta y barata de probar." },
        { icono: "🏆", titulo: "Final de temporada", texto: "Fiestas, entregas de premios y campus de verano: buena ocasión para estar presente y preparar la temporada siguiente." },
      ],
    },
    { tipo: "apartado", id: "mensaje", antetitulo: "Listo para enviar", titulo: "El mensaje para proponérselo al club" },
    {
      tipo: "parrafo",
      texto:
        "Muchos clubes no se atreven a pedir y estarán encantados de que des tú el primer paso. Cambia lo que va entre corchetes y envíalo por correo o por WhatsApp:",
    },
    {
      tipo: "ejemplo",
      titulo: "Mensaje de ejemplo",
      lineas: [
        "Hola, soy [nombre], de [tu negocio], en [calle o barrio]. Muchas familias de vuestro club son vecinas nuestras y nos gustaría apoyaros esta temporada.",
        "Habíamos pensado en [tu idea: por ejemplo, un descuento para socios y una jornada de revisión para la cantera], y nos encantaría saber qué opciones de patrocinio tenéis.",
        "¿Os viene bien que lo hablemos esta semana? Mi teléfono es [teléfono].",
      ],
    },
    { tipo: "apartado", id: "errores", antetitulo: "Cuidado", titulo: "Errores que conviene evitar" },
    {
      tipo: "error",
      titulo: "Pedir solo el logo en la camiseta",
      texto:
        "Se ve, pero no da a nadie un motivo para entrar en tu negocio. Añade siempre algo para las familias, aunque sea pequeño.",
    },
    {
      tipo: "error",
      titulo: "Una oferta que nadie conoce",
      texto:
        "Si el descuento no lo cuentan el club y sus redes, las familias no se enteran. Pide que se anuncie al empezar la temporada y que se recuerde de vez en cuando.",
    },
    {
      tipo: "error",
      titulo: "No acordar cómo medirlo",
      texto:
        "Sin un código, un vale o el carnet de socio, al final de la temporada no sabrás qué te ha traído el patrocinio. Acuérdalo antes de empezar.",
    },
    {
      tipo: "llamada",
      titulo: "Encuentra el club que encaja con tu negocio",
      texto:
        "En ApoyaClub los clubes de tu zona enseñan qué ofrecen y a qué precio, y puedes escribirles para proponerles tu idea. Buscar es gratis y no hace falta registrarse.",
    },
  ],
  preguntas: [
    {
      pregunta: "¿Qué puede patrocinar una pequeña empresa en un club deportivo?",
      respuesta:
        "Además del logo en la camiseta: la lona del campo, el torneo de la cantera, el almuerzo de un torneo, las equipaciones, una charla o una jornada para los jugadores, o una oferta solo para las familias del club.",
    },
    {
      pregunta: "¿Qué patrocinio le conviene a un bar o restaurante?",
      respuesta:
        "Ser el sitio de las comidas y celebraciones del club y ofrecer un menú especial a jugadores y familias los días de partido. Se mide fácil: cuántos menús del club sirves.",
    },
    {
      pregunta: "¿Cómo sé si el patrocinio me trae clientes?",
      respuesta:
        "Acordando desde el principio una forma de contarlos: un código del club, un vale que se canjea en tu negocio o un descuento al enseñar el carnet de socio.",
    },
    {
      pregunta: "¿Tengo que dar dinero o puedo dar productos o servicios?",
      respuesta:
        "Se puede combinar. Muchos clubes aceptan material, comida para un torneo o un servicio a cambio de visibilidad. Ponlo por escrito igual que si fuera dinero.",
    },
  ],
  relacionadas: [
    "como-elegir-que-club-patrocinar",
    "por-que-patrocinar-un-club-deportivo-de-tu-barrio",
    "retorno-del-patrocinio-deportivo",
  ],
};
