import type { Guia } from "@/lib/guias/tipos";

/**
 * Guía para empresas: cuánto cuesta patrocinar un equipo de base (Rafael,
 * 31/12/2026). Es la pregunta que más se repite en internet, y casi todo
 * lo que hay habla del deporte profesional.
 *
 * Sin tarifas de mercado: no hay ninguna fuente fiable de lo que se paga
 * en el deporte de base y cambia mucho de un sitio a otro. La guía explica
 * de qué depende el precio, cómo saber si es razonable y cómo negociarlo.
 * El ejemplo (500 por la temporada) es el de la calculadora, marcado como
 * ejemplo. Lo del IVA sale de la guía de ventajas fiscales (consulta
 * V1342-25 de la DGT, comprobada allí). El «¿Sabías que…?» de Teka y el
 * Racing sale de la web de Teka y de Football Kit Archive (31/12/2026).
 */
export const cuantoCuestaPatrocinar: Guia = {
  slug: "cuanto-cuesta-patrocinar-un-equipo-de-base",
  categoria: "empresas",
  titulo: "¿Cuánto cuesta patrocinar un equipo de base? De qué depende y cómo saber si es un buen precio",
  tituloSeo: "¿Cuánto cuesta patrocinar un equipo de base? Guía para empresas",
  descripcion:
    "Cuánto cuesta patrocinar un club o equipo deportivo de base: de qué depende el precio, qué suele incluir, el IVA, cómo saber si es razonable y cómo negociarlo.",
  entradilla:
    "Cuando un negocio piensa en patrocinar un equipo, lo primero que se pregunta es cuánto le va a costar. Casi todo lo que se encuentra habla de camisetas de grandes clubes y contratos millonarios. En el deporte de base es otra cosa: hay patrocinios a la medida de un negocio pequeño. Esta guía te explica de qué depende el precio y cómo saber si el que te piden es razonable.",
  portada: "/guias/cuanto-cuesta-patrocinar.webp",
  portadaAlt:
    "Portada de la guía «¿Cuánto cuesta patrocinar un equipo de base?» con lo que marca el precio: qué recibes, cuánta gente lo ve, cuánto dura y el IVA",
  publicada: "2026-12-31",
  actualizada: "2026-12-31",
  resumen: [
    "No hay una tarifa oficial: cada club pone su precio. En el deporte de base hay patrocinios pensados para un negocio pequeño.",
    "El precio depende sobre todo de qué recibes, cuánta gente lo ve, cuánto dura y lo que le cuesta al club cumplirlo (estampar camisetas, imprimir una lona).",
    "El patrocinio publicitario lleva un 21 % de IVA: pregunta siempre si el precio lo incluye.",
    "Para saber si es razonable, mira cuántas personas lo ven, cuántos clientes necesitas para recuperarlo y compara dos o tres clubes.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "respuesta-corta", antetitulo: "La respuesta corta", titulo: "No hay tarifa: cada club pone su precio" },
    {
      tipo: "parrafo",
      texto:
        "En el deporte de base no existe una lista oficial de precios. Cada club decide cuánto pide según lo que ofrece y lo que le cuesta cumplirlo, y el mismo «logo en la camiseta» puede valer muy distinto en un club de cantera de pueblo que en uno con primer equipo y público cada semana. **Lo importante no es el precio en sí, sino si lo que recibes lo vale para tu negocio.**",
    },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "🎁", titulo: "Qué recibes", texto: "No es lo mismo una mención en redes que la camiseta del primer equipo durante toda la temporada." },
        { icono: "👥", titulo: "Cuánta gente lo ve", texto: "Jugadores, familias, público en los partidos y seguidores: más gente, más valor." },
        { icono: "📆", titulo: "Cuánto dura", texto: "Un torneo de un fin de semana cuesta mucho menos que estar presente diez meses." },
      ],
    },
    {
      tipo: "consejo",
      titulo: "¿Sabías que…?",
      texto:
        "La primera camiseta con publicidad del fútbol español la llevó el Racing de Santander el 27 de diciembre de 1981, con el logo de Teka, en un partido contra el Real Madrid, y el club tuvo que pedir permiso a la Federación para hacerlo ([Teka](https://www.teka.com/en-gb/?p=21994)). Antes, desde 1975, Teka ya patrocinaba a un equipo de balonmano de Santander ([Teka](https://www.teka.com/en-qa/?p=21994)). Y años después, en la camiseta del mismo Racing han estado una marca de conservas y otra de chorizo ([Football Kit Archive](https://www.footballkitarchive.com/racing-de-santander-sponsor-history)): no hace falta ser una multinacional para patrocinar.",
    },
    { tipo: "apartado", id: "que-marca-el-precio", antetitulo: "Por dentro", titulo: "Qué hace que un patrocinio cueste más o menos" },
    {
      tipo: "tabla",
      filas: [
        ["Lo que cuenta", "Cuesta menos si…", "Cuesta más si…"],
        ["Dónde sale tu marca", "En una lona, en redes o en un torneo", "En la camiseta del primer equipo o dando nombre al club"],
        ["Cuánta gente lo ve", "Un equipo con pocos partidos en casa", "Varios equipos, cantera grande y público cada semana"],
        ["Cuánto dura", "Un evento o unos meses", "Toda la temporada o varias"],
        ["Exclusividad", "Compartes espacio con otros patrocinadores", "Eres el único de tu sector, o el principal"],
        ["Lo que le cuesta al club", "No tiene que fabricar nada", "Tiene que estampar equipaciones o imprimir lonas"],
      ],
      nota: "Parte de lo que pagas no es beneficio para el club: estampar camisetas o imprimir una lona tiene un coste que el club adelanta.",
    },
    { tipo: "apartado", id: "iva", antetitulo: "Ojo con esto", titulo: "El IVA: pregunta si el precio lo incluye" },
    {
      tipo: "parrafo",
      texto:
        "El patrocinio publicitario es, para Hacienda, un servicio de publicidad que te presta el club, y lleva **IVA del 21 %** (en Canarias, IGIC; en Ceuta y Melilla, IPSI). Si tu empresa repercute IVA en sus ventas, ese IVA te lo deduces como el de cualquier proveedor. Pero no es lo mismo «500 euros» que «500 euros más IVA»: **pregúntalo antes de cerrar el precio**. Lo explicamos con detalle y con sus fuentes en la [guía de ventajas fiscales](/guias/ventajas-fiscales-del-patrocinio-deportivo).",
    },
    { tipo: "apartado", id: "es-razonable", antetitulo: "Antes de decir que sí", titulo: "Cómo saber si el precio es razonable" },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**Cuánta gente lo va a ver.** Pide al club sus números por separado: jugadores, familias, público medio por partido y seguidores. Desconfía de una sola cifra enorme que lo suma todo.",
        "**Cuántos clientes necesitas para recuperarlo.** Con el precio, lo que gasta un cliente y tu margen, la [calculadora de rentabilidad del patrocinio](/calculadora-rentabilidad-patrocinio) te dice cuántos clientes del club necesitas al mes para que te salga gratis.",
        "**Compara dos o tres clubes.** Pide las propuestas con el mismo detalle y ponlas una al lado de la otra. En la guía [cómo elegir qué club patrocinar](/guias/como-elegir-que-club-patrocinar) tienes una tabla para hacerlo.",
      ],
    },
    {
      tipo: "tabla",
      filas: [
        ["", "Ejemplo"],
        ["El precio", "500 euros por una temporada de 10 meses"],
        ["Lo que gasta un cliente", "30 euros, y a ti te queda limpio el 40 %: 12 euros"],
        ["Descuento para la gente del club", "10 %: 3 euros menos"],
        ["Lo que te deja cada compra", "9 euros"],
        ["Para recuperar los 500 euros", "56 compras: unos 6 clientes del club al mes"],
      ],
      nota: "Números de ejemplo para entender la cuenta, no un precio de referencia. Haz la tuya con la calculadora.",
    },
    { tipo: "apartado", id: "negociar", antetitulo: "Sin regatear por regatear", titulo: "Cómo negociar el precio" },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "🧾", titulo: "Pide el detalle", texto: "Que te digan qué incluye cada cosa. Así puedes quitar lo que no te interesa en vez de pedir «un descuento»." },
        { icono: "📅", titulo: "Más tiempo, mejor precio", texto: "Comprometerte dos temporadas suele permitir un precio mejor por año, y al club le da tranquilidad." },
        { icono: "💳", titulo: "Paga en plazos", texto: "Mitad al firmar y mitad a mitad de temporada, cuando ya has visto cómo trabaja el club." },
        { icono: "🤝", titulo: "Parte en especie", texto: "Material, comida para un torneo o un servicio pueden cubrir una parte. Ponlo por escrito igual que el dinero." },
      ],
    },
    {
      tipo: "consejo",
      titulo: "Lo que de verdad le importa al club",
      texto:
        "Para un club de base, una empresa que repite cada temporada vale más que una que paga mucho un año y desaparece. Si el precio se te va, proponle empezar con algo más pequeño y crecer si funciona: para el club es mejor eso que no cerrar nada.",
    },
    { tipo: "apartado", id: "sin-dinero", antetitulo: "Otra forma", titulo: "Patrocinar sin poner dinero" },
    {
      tipo: "parrafo",
      texto:
        "No todo tiene que ser dinero. Muchos clubes aceptan **productos o servicios**: la tienda de deportes que pone el material, el bar que invita a la comida de fin de temporada, la imprenta que hace las lonas o el fisioterapeuta que da una charla. En la guía de [ideas de patrocinio según tu negocio](/guias/ideas-de-patrocinio-para-empresas-segun-tu-negocio) tienes ejemplos para nueve tipos de negocio. Cómo ponerle valor y qué poner por escrito lo tienes en la guía del [patrocinio en especie](/guias/patrocinio-en-especie-productos-o-servicios).",
    },
    { tipo: "apartado", id: "errores", antetitulo: "Cuidado", titulo: "Errores que salen caros" },
    {
      tipo: "error",
      titulo: "Elegir solo por el precio",
      texto: "El más barato no sirve si su público no son tus clientes. Mira primero a quién llega el club y después el precio.",
    },
    {
      tipo: "error",
      titulo: "Pagar sin saber qué recibes",
      texto: "Sin una lista de lo que incluye, con fechas, al final de la temporada no sabrás si se cumplió ni si mereció la pena.",
    },
    {
      tipo: "error",
      titulo: "No preguntar por el IVA",
      texto: "Un 21 % de diferencia no es poco. Acláralo antes de cerrar el precio y pide siempre factura.",
    },
    {
      tipo: "llamada",
      titulo: "Compara propuestas de clubes cerca de ti",
      texto:
        "En ApoyaClub los clubes enseñan qué ofrecen, sus números y el precio de cada propuesta, o si es a convenir. Así comparas sin tener que pedir presupuesto uno por uno. Buscar es gratis y no hace falta registrarse.",
    },
  ],
  preguntas: [
    {
      pregunta: "¿Cuánto cuesta patrocinar un equipo de fútbol base?",
      respuesta:
        "No hay una tarifa: cada club pone su precio según lo que ofrece, cuánta gente lo ve y cuánto dura. En el deporte de base hay patrocinios pensados para un negocio pequeño. Para saber si un precio es razonable, mira a cuánta gente llega el club y cuántos clientes necesitas para recuperarlo.",
    },
    {
      pregunta: "¿El patrocinio lleva IVA?",
      respuesta:
        "El patrocinio publicitario sí: es un servicio de publicidad y lleva IVA del 21 % (IGIC en Canarias, IPSI en Ceuta y Melilla). Si tu empresa repercute IVA, te lo deduces. Pregunta siempre si el precio que te dan lo incluye.",
    },
    {
      pregunta: "¿Se puede patrocinar un club sin dar dinero?",
      respuesta:
        "Sí. Muchos clubes aceptan productos o servicios: material, comida para un torneo, imprimir lonas o una charla. Conviene ponerlo por escrito igual que si fuera dinero.",
    },
    {
      pregunta: "¿Cómo negocio el precio de un patrocinio?",
      respuesta:
        "Pide que te detallen qué incluye y quita lo que no te interese, ofrece comprometerte más de una temporada, propón pagar en dos plazos o cubrir una parte en especie.",
    },
  ],
  relacionadas: [
    "como-elegir-que-club-patrocinar",
    "ideas-de-patrocinio-para-empresas-segun-tu-negocio",
    "ventajas-fiscales-del-patrocinio-deportivo",
  ],
};
