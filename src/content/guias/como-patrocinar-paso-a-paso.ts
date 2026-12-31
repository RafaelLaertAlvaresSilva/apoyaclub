import type { Guia } from "@/lib/guias/tipos";

/**
 * Guía para empresas: cómo patrocinar un equipo deportivo paso a paso
 * (Rafael, 31/12/2026). El recorrido completo, de la idea a la renovación,
 * enlazando las guías que ya existen.
 *
 * El «¿Sabías que…?» del Eintracht Braunschweig y Jägermeister está
 * comprobado (31/12/2026) en la ficha de Mast-Jägermeister sobre el
 * patrocinio de camisetas, Wikipedia (primer partido, 24/3/1973, contra el
 * Schalke 04) y Der Freitag (la DFB lo permitió en noviembre de 1973, y no
 * fue estrictamente el primero: por eso se dice «el más famoso»).
 * Sin cifras ni leyes nuevas.
 */
export const comoPatrocinarPasoAPaso: Guia = {
  slug: "como-patrocinar-un-equipo-deportivo-paso-a-paso",
  categoria: "empresas",
  titulo: "Cómo patrocinar un equipo deportivo paso a paso: de la idea a la renovación",
  tituloSeo: "Cómo patrocinar un equipo deportivo paso a paso: guía para empresas",
  descripcion:
    "Cómo patrocinar un club o equipo deportivo paso a paso: qué quieres conseguir, presupuesto, elegir el club, el contrato, sacarle partido, medirlo y renovar.",
  entradilla:
    "Patrocinar a un club no es solo pagar y ver tu logo en una camiseta. Las empresas que sacan partido siguen siempre los mismos pasos: saben qué quieren, eligen bien, lo ponen por escrito, lo aprovechan durante la temporada y deciden con datos si repiten. Aquí los tienes, en orden y con lo que tienes que hacer en cada uno.",
  portada: "/guias/como-patrocinar-paso-a-paso.webp",
  portadaAlt:
    "Portada de la guía «Cómo patrocinar un equipo deportivo paso a paso» con las fases: decidir, elegir, firmar, aprovechar y medir",
  publicada: "2026-12-31",
  actualizada: "2026-12-31",
  resumen: [
    "Empieza por saber qué quieres conseguir (clientes, imagen o implicarte en tu zona) y cuánto puedes dedicar, en dinero o en especie.",
    "Elige un club cuyo público se parezca a tus clientes, pide una propuesta concreta y ponlo todo por escrito: qué das, qué recibes, cuándo y cómo se mide.",
    "El patrocinio rinde si lo aprovechas: cuéntalo en tu negocio y en tus redes, ofrece algo a las familias y déjate ver en el club.",
    "Al final de la temporada, pide un resumen con fotos y enlaces, cuenta los clientes que te han llegado y decide si renuevas.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "de-un-vistazo", antetitulo: "El recorrido", titulo: "Los 7 pasos de un buen patrocinio" },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "🎯", titulo: "1. Qué quieres", texto: "Clientes, imagen o implicarte en tu zona. Elige uno principal." },
        { icono: "💶", titulo: "2. Cuánto puedes", texto: "Dinero, producto o servicio. Empieza pequeño." },
        { icono: "🔎", titulo: "3. Qué club", texto: "El que reúne a gente parecida a tus clientes, cerca de ti." },
        { icono: "📝", titulo: "4. Por escrito", texto: "Qué das, qué recibes, cuándo y cómo se mide." },
        { icono: "📣", titulo: "5. Aprovéchalo", texto: "Cuéntalo, ofrece algo a las familias y déjate ver." },
        { icono: "📏", titulo: "6. Mídelo", texto: "Un código, un vale o el carnet de socio." },
        { icono: "🔁", titulo: "7. Decide si repites", texto: "Con el resumen del club y tus números." },
      ],
    },
    {
      tipo: "consejo",
      titulo: "¿Sabías que…?",
      texto:
        "El patrocinio de camiseta más famoso de los inicios empezó con un truco. En 1973 la federación alemana no permitía publicidad en las camisetas, así que Jägermeister, una empresa de Wolfenbüttel, el pueblo de al lado, y el Eintracht Braunschweig convirtieron el ciervo del logo de la marca en el escudo oficial del club ([Mast-Jägermeister](https://pressemappe.mast-jaegermeister.de/download/58/downloads/2560/trikotsponsoring_factsheet_20250619_de.pdf?lang=all)). Lo estrenaron el 24 de marzo de 1973 contra el Schalke 04 ([Wikipedia](https://en.wikipedia.org/wiki/Eintracht_Braunschweig)) y ese mismo noviembre la federación acabó permitiendo la publicidad ([Der Freitag](https://www.freitag.de/autoren/mara-pfeiffer/alles-begann-bei-wormatia-worms)). Un negocio de al lado y el club de su zona: la misma idea que hoy.",
    },
    { tipo: "apartado", id: "paso-1", antetitulo: "Paso 1", titulo: "Decide qué quieres conseguir" },
    {
      tipo: "parrafo",
      texto:
        "Todo lo demás depende de esto. Un patrocinio puede servir para cosas distintas, y no se elige el mismo club ni se mide igual para cada una. **Elige un objetivo principal**, aunque consigas también los otros.",
    },
    {
      tipo: "tabla",
      filas: [
        ["Si lo que quieres es…", "Busca…", "Y mídelo con…"],
        ["Más clientes", "Un club cuyas familias vivan cerca de tu negocio y una oferta para ellas", "Un código o un vale del club"],
        ["Que te conozcan en tu zona", "Visibilidad: lona, camiseta, torneo, redes del club", "Cuántas personas lo ven y si te mencionan"],
        ["Implicarte en tu zona y orgullo de tu equipo", "Apoyar la cantera, el deporte femenino o un proyecto concreto", "Lo que se ha hecho con tu apoyo, con fotos"],
      ],
    },
    { tipo: "apartado", id: "paso-2", antetitulo: "Paso 2", titulo: "Fija cuánto puedes dedicar" },
    {
      tipo: "parrafo",
      texto:
        "No hay tarifa: cada club pone su precio según lo que ofrece. Decide antes un máximo y si puedes aportar **dinero, producto o servicio**, o una mezcla. Si es tu primer patrocinio, empieza con algo pequeño y crece si funciona. Lo explicamos en [cuánto cuesta patrocinar un equipo de base](/guias/cuanto-cuesta-patrocinar-un-equipo-de-base), y en la [calculadora de rentabilidad](/calculadora-rentabilidad-patrocinio) ves cuántos clientes necesitas para que te salga gratis.",
    },
    { tipo: "apartado", id: "paso-3", antetitulo: "Paso 3", titulo: "Elige el club" },
    {
      tipo: "parrafo",
      texto:
        "El mejor club no es el más grande, sino **el que reúne a gente parecida a tus clientes y está cerca de tu negocio**. Pide sus números por separado (jugadores, familias, público y seguidores), una propuesta concreta con precio y compara dos o tres. Tienes las preguntas que conviene hacer y las señales de alarma en [cómo elegir qué club patrocinar](/guias/como-elegir-que-club-patrocinar), e ideas de qué pedir según tu sector en [ideas de patrocinio para tu negocio](/guias/ideas-de-patrocinio-para-empresas-segun-tu-negocio).",
    },
    { tipo: "apartado", id: "paso-4", antetitulo: "Paso 4", titulo: "Ponlo por escrito" },
    {
      tipo: "parrafo",
      texto:
        "Un acuerdo de palabra acaba en malentendidos en junio. No hace falta un contrato largo, pero sí que diga lo importante:",
    },
    {
      tipo: "checklist",
      titulo: "Lo que no puede faltar",
      elementos: [
        "Quién firma por el club y por tu empresa.",
        "Qué aportas (dinero, producto o servicio) y cuándo se paga, con factura.",
        "Qué recibes, con detalle: dónde sale tu marca, cuántas publicaciones, qué partidos o eventos y hasta cuándo.",
        "Cómo se usa tu logo: te piden el archivo y te enseñan cómo queda antes de imprimir.",
        "Si en tu publicidad van a salir jugadores menores, que el club tenga el permiso de sus familias.",
        "Cómo se mide (código, vale, carnet) y que el club te mande un resumen al final.",
        "Qué pasa si algo no se cumple, y cuándo se habla de renovar.",
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "En la guía del [contrato de patrocinio deportivo](/guias/contrato-de-patrocinio-deportivo) tienes cada cláusula explicada, y sobre el IVA y lo que se puede deducir, la [guía de ventajas fiscales](/guias/ventajas-fiscales-del-patrocinio-deportivo).",
    },
    { tipo: "apartado", id: "paso-5", antetitulo: "Paso 5", titulo: "Aprovéchalo durante la temporada" },
    {
      tipo: "parrafo",
      texto:
        "Aquí es donde más empresas se quedan cortas: firman, ven su logo y se olvidan. El patrocinio rinde de verdad cuando **tú también lo cuentas**.",
    },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "🪧", titulo: "En tu negocio", texto: "Un cartel en el escaparate o en la caja: «Orgullosos patrocinadores del club». Las familias lo reconocen." },
        { icono: "📱", titulo: "En tus redes", texto: "Comparte las publicaciones del club, la foto con el equipo y los resultados del fin de semana." },
        { icono: "🎟️", titulo: "Para las familias", texto: "Una oferta solo para la gente del club, anunciada al empezar y recordada de vez en cuando." },
        { icono: "🤝", titulo: "En persona", texto: "Ve a algún partido, entrega un premio o invita al equipo. Que te pongan cara cambia mucho." },
      ],
    },
    { tipo: "apartado", id: "paso-6", antetitulo: "Paso 6", titulo: "Mídelo" },
    {
      tipo: "parrafo",
      texto:
        "Si quieres saber qué te ha traído, decide desde el primer día cómo vas a contarlo: **un código del club**, **un vale** que se canjea en tu negocio o **un descuento al enseñar el carnet de socio**. Apunta también lo que no es venta: cuántas veces se ha publicado tu marca y cuánta gente había en los partidos. Lo explicamos en [el retorno del patrocinio](/guias/retorno-del-patrocinio-deportivo).",
    },
    { tipo: "apartado", id: "paso-7", antetitulo: "Paso 7", titulo: "Decide si repites" },
    {
      tipo: "parrafo",
      texto:
        "Al final de la temporada, pide al club un **resumen con fotos y enlaces** de lo que se hizo y ponlo al lado de tus números: lo que costó y los clientes que te llegaron. Con eso decides si renuevas igual, si creces o si cambias algo. Y si renuevas, hazlo antes de que el club cierre la siguiente temporada: es cuando se encargan las equipaciones.",
    },
    { tipo: "apartado", id: "calendario", antetitulo: "Cuándo hacer cada cosa", titulo: "El calendario de un patrocinio" },
    {
      tipo: "tabla",
      filas: [
        ["Cuándo", "Qué hacer"],
        ["Antes del verano", "Hablar con los clubes: es cuando preparan la temporada siguiente"],
        ["Verano y septiembre", "Firmar, mandar el logo y que el club encargue equipaciones y lonas"],
        ["Durante la temporada", "Aprovecharlo: carteles, redes, oferta para las familias, algún partido"],
        ["A mitad de temporada", "Revisar con el club qué se ha cumplido y cómo va la oferta"],
        ["Al terminar", "Pedir el resumen, contar resultados y decidir si renuevas"],
      ],
      nota: "En la mayoría de deportes de equipo de base, la temporada va de septiembre a junio. Pregunta al club por su calendario.",
    },
    { tipo: "apartado", id: "errores", antetitulo: "Cuidado", titulo: "Errores habituales" },
    { tipo: "error", titulo: "Firmar y olvidarse", texto: "Sin que tú también lo cuentes, el patrocinio rinde la mitad. Dedica un rato al mes a aprovecharlo." },
    { tipo: "error", titulo: "No saber qué querías", texto: "Si no decides el objetivo al principio, al final no sabrás si ha funcionado." },
    { tipo: "error", titulo: "Llegar tarde", texto: "Si hablas con el club en octubre, las camisetas ya están hechas. Las mejores opciones se cierran antes de empezar la temporada." },
    {
      tipo: "llamada",
      titulo: "Empieza por el paso 3: busca tu club",
      texto:
        "En ApoyaClub ves los clubes de tu zona, qué ofrecen, sus números y el precio de cada propuesta, o si es a convenir, y les escribes directamente. Buscar es gratis y no hace falta registrarse.",
    },
  ],
  preguntas: [
    {
      pregunta: "¿Cómo se patrocina un equipo deportivo?",
      respuesta:
        "Decide qué quieres conseguir y cuánto puedes dedicar, elige un club cuyo público se parezca a tus clientes, pide una propuesta concreta, ponlo por escrito, aprovéchalo durante la temporada, mídelo y decide al final si renuevas.",
    },
    {
      pregunta: "¿Hace falta un contrato para patrocinar a un club?",
      respuesta:
        "Es muy recomendable, aunque sea corto: qué aportas y cuándo, qué recibes con detalle, cómo se usa tu logo, cómo se mide y qué pasa si algo no se cumple. Evita malentendidos al final de la temporada.",
    },
    {
      pregunta: "¿Cuándo es el mejor momento para patrocinar a un club?",
      respuesta:
        "Antes de que empiece la temporada, cuando el club prepara equipaciones y lonas. En la mayoría de deportes de equipo de base eso es entre la primavera y septiembre.",
    },
    {
      pregunta: "¿Cómo saco partido a un patrocinio?",
      respuesta:
        "Cuéntalo tú también: un cartel en tu negocio, publicaciones en tus redes, una oferta solo para las familias del club y dejarte ver en algún partido o entrega de premios.",
    },
  ],
  relacionadas: [
    "como-elegir-que-club-patrocinar",
    "cuanto-cuesta-patrocinar-un-equipo-de-base",
    "retorno-del-patrocinio-deportivo",
  ],
};
