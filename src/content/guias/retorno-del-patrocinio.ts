import type { Guia } from "@/lib/guias";

/**
 * Guía para empresas: cómo saber si un patrocinio deportivo compensa.
 *
 * Nace de Search Console (diciembre de 2026): la guía de ventajas
 * fiscales salía en Google para «roi patrocinio deportivo» y «retorno
 * patrocinio deportivo» porque no había nada mejor en la web.
 *
 * Fuentes (abiertas el 25/12/2026):
 * - ANA/MASB, «Improving Sponsorship Accountability Metrics», 10/7/2018:
 *   solo el 37 % de las empresas encuestadas tiene un proceso fijo para
 *   medir el retorno y solo el 40 % pone en el contrato qué se va a medir.
 *   https://ana.net/content/show/id/pr-2018-sponsorship-measurement
 * - Nielsen, «Global Trust in Advertising», 2015: el 83 % confía en las
 *   recomendaciones de amigos y familia.
 *   https://www.nielsen.com/insights/2015/global-trust-in-advertising/
 *
 * El ejemplo de cálculo usa números redondos sin moneda a propósito: las
 * guías no dan precios de patrocinio (ver tests/unit/guias.test.ts).
 */
export const retornoDelPatrocinio: Guia = {
  slug: "retorno-del-patrocinio-deportivo",
  categoria: "empresas",
  titulo: "Retorno del patrocinio deportivo: cómo saber si a tu empresa le compensa patrocinar un club",
  tituloSeo: "ROI del patrocinio deportivo: cómo medir el retorno",
  descripcion:
    "Cómo calcular el retorno (ROI) de patrocinar un club deportivo, qué medir según tu objetivo y qué pedir al club para saber si te compensa.",
  entradilla:
    "Patrocinar un club de tu zona no tiene por qué ser un acto de fe. Si antes de firmar decides qué quieres conseguir y cómo lo vas a contar, al final de la temporada sabrás si te ha compensado. Te explicamos cómo hacerlo con herramientas sencillas, sin agencias ni estudios caros.",
  portada: "/guias/retorno-del-patrocinio.webp",
  portadaAlt: "Gráfico de barras que sube junto a un balón: el retorno de un patrocinio deportivo",
  publicada: "2026-12-25",
  actualizada: "2026-12-30",
  resumen: [
    "El retorno (ROI) de un patrocinio es lo que gana tu empresa gracias a él, menos lo que cuesta, dividido entre lo que cuesta.",
    "No todo se mide en ventas: también cuenta que te conozcan en tu zona, la imagen de tu empresa y los contactos. Por eso hay que decidir el objetivo antes de firmar.",
    "La forma más sencilla de medirlo en un club de base es un código de descuento solo para las familias y socios del club: cada vez que alguien lo usa, sabes que llega por el patrocinio.",
    "Pon en el contrato qué te va a contar el club y cuándo. Ni siquiera las grandes empresas lo hacen siempre, y es lo que permite saber si renovar.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "que-es", antetitulo: "Lo básico", titulo: "Qué es el retorno (ROI) de un patrocinio" },
    {
      tipo: "parrafo",
      texto:
        "El ROI (del inglés «return on investment», retorno de la inversión) responde a una pregunta: **por cada euro que pones, ¿cuánto vuelve?** Se calcula así: lo que gana tu empresa gracias al patrocinio, menos lo que cuesta, dividido entre lo que cuesta.",
    },
    {
      tipo: "tabla",
      filas: [
        ["Paso", "Ejemplo con números redondos"],
        ["Lo que cuesta el patrocinio (más lo que gastes en aprovecharlo)", "1.000"],
        ["Lo que te deja en margen lo que vendes gracias a él", "1.300"],
        ["Ganancia", "1.300 − 1.000 = 300"],
        ["Retorno", "300 ÷ 1.000 = 30 %"],
      ],
      nota: "Es un ejemplo para entender la cuenta, no un precio orientativo. Usa el margen (lo que te queda después de costes), no lo que facturas: si vendes por valor de 1.000 y te quedan 400, cuenta 400.",
    },
    {
      tipo: "parrafo",
      texto:
        "Un retorno positivo quiere decir que el patrocinio se paga solo. Pero en un club de base **muchas veces el beneficio no llega en forma de ventas inmediatas**: llega como clientes que vuelven, vecinos que te conocen o una imagen de empresa comprometida con su zona. Por eso conviene mirar también lo que no se convierte en dinero el primer mes.",
    },
    {
      tipo: "parrafo",
      texto:
        "Si quieres hacer la cuenta con tus números antes de firmar, usa la [calculadora de rentabilidad del patrocinio](/calculadora-rentabilidad-patrocinio): pones lo que cuesta, lo que gasta un cliente y tu margen, y te dice cuántos clientes del club necesitas al mes para que te salga gratis.",
    },
    {
      tipo: "consejo",
      titulo: "Ni las grandes marcas lo tienen resuelto",
      texto:
        "En un estudio de la asociación de anunciantes de Estados Unidos, solo el 37 % de las empresas que patrocinan tenía una forma fija de medir el retorno ([ANA y MASB, 2018](https://ana.net/content/show/id/pr-2018-sponsorship-measurement)). Una empresa pequeña que se lo propone desde el principio ya lo hace mejor que la mayoría.",
    },
    { tipo: "apartado", id: "objetivo", antetitulo: "Antes de firmar", titulo: "Primero, el objetivo: qué quieres conseguir" },
    {
      tipo: "parrafo",
      texto:
        "No se puede medir si no sabes qué buscas. Elige uno o dos objetivos y, para cada uno, una forma de medirlo y algo concreto que pedir al club.",
    },
    {
      tipo: "tabla",
      filas: [
        ["Si quieres…", "Mídelo con…", "Pide al club…"],
        ["Clientes nuevos", "Un código de descuento solo para el club y cuántas veces se usa", "Que lo difunda entre familias y socios, en redes y en los partidos"],
        ["Que te conozcan en tu zona", "Seguidores y visitas a tu web antes y después; «¿cómo nos has conocido?»", "Menciones en redes, tu logo en la equipación o el pabellón"],
        ["Imagen de empresa comprometida", "Comentarios de clientes y empleados; fotos y menciones del club", "Una foto con el equipo y una publicación al empezar la temporada"],
        ["Contactos con otras empresas", "Cuántos contactos nuevos haces y si alguno acaba en negocio", "Que te invite a los encuentros con sus patrocinadores"],
      ],
    },
    { tipo: "apartado", id: "como-medirlo", antetitulo: "En la práctica", titulo: "Cómo medirlo sin agencias ni estudios caros" },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "🏷️", titulo: "Un código solo para el club", texto: "Un descuento o una ventaja que solo tengan las familias y socios del club. Cada uso es un cliente que llega por el patrocinio." },
        { icono: "❓", titulo: "«¿Cómo nos has conocido?»", texto: "Pregúntalo en caja, en el formulario de tu web o al pedir cita. Apunta cuántos dicen el club." },
        { icono: "🔗", titulo: "Un enlace propio", texto: "Un enlace o un código QR a tu web solo para el club. Las visitas que llegan por ahí son del patrocinio." },
        { icono: "📊", titulo: "Antes y después", texto: "Apunta tus seguidores, visitas o clientes del mes antes de empezar y compáralos a mitad y a final de temporada." },
        { icono: "📣", titulo: "Lo que publica el club", texto: "Cuántas veces sale tu marca, en qué redes, cuánta gente lo ve y cuánta gente va a los partidos." },
        { icono: "🧾", titulo: "Lo que cumple el club", texto: "Que te cuente qué ha hecho de lo prometido, con fechas y pruebas: así sabes qué has recibido por tu dinero." },
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "El código para las familias funciona especialmente bien en un club de base porque detrás de cada equipo hay padres, madres, abuelos y amigos que viven cerca. Y la recomendación de alguien conocido es la publicidad en la que más se confía: el 83 % de las personas confía en las recomendaciones de amigos y familia ([Nielsen, 2015](https://www.nielsen.com/insights/2015/global-trust-in-advertising/)).",
    },
    {
      tipo: "error",
      titulo: "El error típico: contar solo los segundos de logo",
      texto:
        "Calcular cuánto habría costado ese espacio en publicidad mide cuánto se ha visto tu logo, no si te ha traído clientes. Úsalo como dato, pero no como el retorno.",
    },
    { tipo: "apartado", id: "contrato", antetitulo: "Por escrito", titulo: "Ponlo en el contrato" },
    {
      tipo: "parrafo",
      texto:
        "Solo el 40 % de las empresas encuestadas por la ANA escribe en el contrato qué se va a medir ([ANA y MASB, 2018](https://ana.net/content/show/id/pr-2018-sponsorship-measurement)). Es un paso sencillo que evita discusiones y te deja decidir con datos si renuevas. Basta con unas líneas: qué te contará el club, cada cuánto y cómo.",
    },
    {
      tipo: "ejemplo",
      titulo: "Unas líneas para el contrato",
      lineas: [
        "El club difundirá entre sus familias y socios el código de descuento de la empresa al empezar la temporada y a mitad de temporada.",
        "El club enviará a la empresa un informe a mitad y a final de temporada con lo realizado: publicaciones, presencia en partidos y eventos, con fechas y fotos o enlaces.",
        "La empresa compartirá con el club, si quiere, cuántas veces se ha usado el código, para valorar juntos la renovación.",
      ],
    },
    {
      tipo: "consejo",
      titulo: "Más sobre el contrato y los impuestos",
      texto:
        "Qué más debe llevar un contrato lo explicamos en [la guía del contrato de patrocinio](/guias/contrato-de-patrocinio-deportivo), y cómo tributa el patrocinio, en [la de ventajas fiscales](/guias/ventajas-fiscales-del-patrocinio-deportivo): si tu empresa recupera el IVA y se deduce el gasto, el coste real es menor y el retorno, mayor.",
    },
    { tipo: "apartado", id: "cuando", antetitulo: "Paciencia", titulo: "Cuándo mirar los resultados" },
    {
      tipo: "lista",
      elementos: [
        "**Al empezar:** apunta tus cifras de partida (clientes, seguidores, visitas) para poder comparar.",
        "**A mitad de temporada:** mira cuántas veces se ha usado el código y lo que ha hecho el club. Si algo no funciona, aún hay tiempo de cambiarlo.",
        "**Al acabar la temporada:** haz la cuenta del retorno con lo que tengas y decide si renuevas, con qué cambios.",
      ],
    },
    {
      tipo: "checklist",
      titulo: "Antes de firmar, comprueba que tienes",
      elementos: [
        "Uno o dos objetivos claros.",
        "Una forma de medir cada uno (código, enlace, pregunta en caja…).",
        "Tus cifras de partida apuntadas.",
        "En el contrato, qué te contará el club y cuándo.",
        "Una fecha para revisar los resultados a mitad de temporada.",
      ],
    },
    {
      tipo: "llamada",
      titulo: "Encuentra clubes cerca de tu empresa",
      texto:
        "En ApoyaClub los clubes de tu zona enseñan qué ofrecen y a qué precio, y durante la temporada pueden mandarte un informe de lo que han hecho por tu empresa. Buscar es gratis, no hace falta registrarse y escribes directamente al club.",
    },
  ],
  preguntas: [
    {
      pregunta: "¿Qué es el ROI de un patrocinio deportivo?",
      respuesta:
        "Es el retorno de la inversión: lo que gana la empresa gracias al patrocinio, menos lo que cuesta, dividido entre lo que cuesta. Si sale positivo, el patrocinio se paga solo.",
    },
    {
      pregunta: "¿Cómo se mide el retorno de patrocinar un club pequeño?",
      respuesta:
        "Lo más sencillo es un código de descuento solo para las familias y socios del club: cada uso es un cliente que llega por el patrocinio. Se completa preguntando a los clientes cómo te conocieron y comparando seguidores o visitas antes y después.",
    },
    {
      pregunta: "¿Cuándo se nota el retorno de un patrocinio?",
      respuesta:
        "Depende del objetivo. Los clientes que llegan con un código se ven en semanas; que te conozcan en tu zona o la imagen de tu empresa tardan más. Conviene revisar a mitad de temporada y hacer la cuenta al final.",
    },
    {
      pregunta: "¿Qué datos debería darme el club que patrocino?",
      respuesta:
        "Lo que ha hecho de lo prometido, con fechas y pruebas: publicaciones, presencia en partidos y eventos, cuánta gente lo ha visto y cuánta va a los partidos. Lo mejor es dejar por escrito en el contrato qué te enviará y cuándo.",
    },
  ],
  relacionadas: [
    "ventajas-fiscales-del-patrocinio-deportivo",
    "por-que-patrocinar-un-club-deportivo-de-tu-barrio",
    "contrato-de-patrocinio-deportivo",
  ],
};
