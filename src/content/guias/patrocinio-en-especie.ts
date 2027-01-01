import type { Guia } from "@/lib/guias/tipos";

/**
 * Guía para empresas: patrocinar un club con productos o servicios, sin
 * dinero (Rafael, 1/1/2027). Es la forma más fácil de empezar para un
 * negocio pequeño, y casi nadie explica cómo se valora ni cómo se
 * documenta.
 *
 * Fuentes (comprobadas el 1/1/2027):
 * - IVA: art. 79.Uno de la Ley 37/1992, en Iberley: en las operaciones
 *   cuya contraprestación no es dinero, la base es el importe en dinero
 *   acordado entre las partes; si es en parte dinero, se suman las dos.
 *   Que el patrocinio publicitario lleva IVA está en la guía de ventajas
 *   fiscales (consulta V1342-25 de la DGT).
 * - «¿Sabías que…?»: Škoda es socio oficial y proveedor de vehículos del
 *   Tour de Francia desde 2004; en 2023 puso 209 vehículos (Škoda
 *   Storyboard). Laurin y Klement empezaron en 1895 con un taller de
 *   bicicletas (Škoda Storyboard, 125 años).
 */
export const patrocinioEnEspecie: Guia = {
  slug: "patrocinio-en-especie-productos-o-servicios",
  categoria: "empresas",
  titulo: "Patrocinio en especie: cómo patrocinar un club con productos o servicios, sin poner dinero",
  tituloSeo: "Patrocinio en especie: patrocinar un club con productos o servicios",
  descripcion:
    "Cómo patrocinar un club deportivo con tus productos o servicios: ejemplos por negocio, cómo ponerle valor, el IVA, qué poner por escrito y errores que evitar.",
  entradilla:
    "No hace falta poner dinero para patrocinar a un club. Si tienes una imprenta, un restaurante, una clínica o una empresa de autobuses, puedes aportar lo que ya haces y recibir la misma visibilidad que un patrocinador que paga. Esta guía te explica cómo se hace bien: qué ofrecer, cómo ponerle valor y qué poner por escrito.",
  portada: "/guias/patrocinio-en-especie.webp",
  portadaAlt:
    "Portada de la guía «Patrocinio en especie» con ejemplos de lo que puede aportar un negocio: material, transporte, comida, imprenta o un servicio",
  publicada: "2027-01-01",
  actualizada: "2027-01-01",
  resumen: [
    "En el patrocinio en especie tu negocio aporta productos o servicios en vez de dinero, y el club te da visibilidad a cambio.",
    "A tu negocio le cuesta lo que le cuesta producirlo, no lo que lo vende: por eso suele ser la forma más fácil de empezar.",
    "Ponle un valor en euros y escríbelo en el acuerdo: es la base para saber qué te corresponde y para el IVA.",
    "Funciona mejor cuando das algo que el club necesita de verdad: pregúntale antes qué le hace falta.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "que-es", antetitulo: "La idea", titulo: "Qué es el patrocinio en especie" },
    {
      tipo: "parrafo",
      texto:
        "Es un patrocinio normal, con una diferencia: **en vez de pagar, tu negocio aporta lo que hace**. La tienda de deportes pone los balones, la empresa de autobuses lleva al equipo a los partidos de fuera, el restaurante da la comida del torneo. A cambio, el club te da lo mismo que a un patrocinador que paga: tu logo en la camiseta o en una lona, menciones en redes, tu nombre en el torneo.",
    },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "💸", titulo: "Te cuesta menos", texto: "Das lo que ya haces: a tu negocio le cuesta producirlo, no lo que cobra por venderlo." },
        { icono: "🎯", titulo: "Al club le resuelve algo", texto: "Cubre un gasto que el club tendría que pagar igual: material, viajes, lonas, fisioterapia." },
        { icono: "👀", titulo: "Te ven usarlo", texto: "Las familias ven tu producto o tu servicio en acción, que convence más que un logo solo." },
      ],
    },
    {
      tipo: "consejo",
      titulo: "¿Sabías que…?",
      texto:
        "En el Tour de Francia, los coches que acompañan a los ciclistas los pone Škoda: es socio oficial y proveedor de vehículos de la carrera desde 2004, y en 2023 aportó 209 vehículos a la organización ([Škoda Storyboard](https://www.skoda-storyboard.com/en/press-releases/spotlight-on-e-mobility-celebrating-the-20th-anniversary-of-skoda-autos-partnership-with-tour-de-france/)). Tiene su lógica: la marca empezó en 1895 como un taller de bicicletas en Mladá Boleslav ([Škoda Storyboard](https://www.skoda-storyboard.com/en/press-releases/125-years-ago-vaclav-laurin-and-vaclav-klement-laid-the-foundation-stone-for-skoda-auto/)). Un patrocinio en especie a lo grande: la marca aporta lo que fabrica y todo el mundo lo ve funcionar.",
    },
    { tipo: "apartado", id: "ejemplos", antetitulo: "Según tu negocio", titulo: "Qué puede aportar cada negocio" },
    {
      tipo: "tabla",
      filas: [
        ["Tu negocio", "Lo que puedes aportar", "Lo que suele necesitar el club"],
        ["Tienda de deportes", "Balones, petos, conos, botiquín", "Material para la temporada"],
        ["Autobuses o transporte", "Algunos viajes a los partidos de fuera", "Desplazamientos, uno de sus mayores gastos"],
        ["Imprenta o rotulación", "Lonas, carteles, dorsales, vinilos", "Lo que se ve en el campo y en los torneos"],
        ["Restaurante, bar o panadería", "Comida o bebida para un torneo o la fiesta de fin de temporada", "Eventos que unen a las familias"],
        ["Fisioterapia o clínica", "Sesiones, una charla de prevención, revisiones", "Cuidar a los jugadores y a la cantera"],
        ["Gimnasio", "Preparación física o uso de la sala fuera de temporada", "Entrenar cuando no hay campo"],
        ["Fotografía o vídeo", "Las fotos de los equipos o el vídeo de un torneo", "Contenido para redes y para el dossier"],
        ["Taller mecánico", "Revisión de la furgoneta del club", "Mantener el vehículo de los viajes"],
      ],
      nota: "Son ejemplos habituales, no una lista cerrada. Muchos clubes publican lo que necesitan: empieza por preguntar.",
    },
    { tipo: "apartado", id: "valor", antetitulo: "Lo más importante", titulo: "Ponle un valor en euros" },
    {
      tipo: "parrafo",
      texto:
        "Aunque no haya dinero de por medio, **lo que aportas tiene un valor y conviene escribirlo**. Sirve para tres cosas: saber qué visibilidad te corresponde (no es lo mismo una caja de balones que todos los viajes de la temporada), que el club pueda enseñarle a otra empresa qué cuesta cada cosa, y el IVA, que se calcula sobre ese valor.",
    },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**Usa tu precio normal de venta**, el que cobrarías a cualquier cliente, no un precio inflado para que parezca más.",
        "**Cuenta las unidades o las veces**: 20 balones, 4 viajes, 10 sesiones. Así los dos sabéis qué se entrega.",
        "**Compáralo con lo que pide el club en dinero.** Si tiene una propuesta de 600 euros y lo tuyo vale 300, pactad qué parte de la visibilidad te toca o completad el resto en dinero.",
      ],
    },
    {
      tipo: "tabla",
      filas: [
        ["", "Ejemplo"],
        ["Lo que aportas", "4 viajes en autobús a partidos de fuera"],
        ["Tu precio normal", "150 euros por viaje"],
        ["Valor del patrocinio", "600 euros"],
        ["Lo que recibes", "Lo mismo que el club da por 600 euros en dinero: por ejemplo, tu logo en la manga y una lona en el campo"],
      ],
      nota: "Números de ejemplo para entender la cuenta, no un precio de referencia.",
    },
    { tipo: "apartado", id: "iva", antetitulo: "Ojo con esto", titulo: "El IVA también cuenta en especie" },
    {
      tipo: "parrafo",
      texto:
        "Que no haya dinero no quiere decir que no haya impuestos. La ley del IVA dice que, cuando lo que se paga no es dinero, se toma como base **el importe en dinero que hayan acordado las partes**, y si es en parte dinero y en parte especie, se suman las dos ([art. 79.Uno de la Ley 37/1992](https://iberley.es/legislacion/articulo-79-ley-impuesto-sobre-valor-anadido-iva)). Por eso es tan importante escribir el valor. La publicidad que te da el club lleva IVA igual que si la pagaras ([guía de ventajas fiscales](/guias/ventajas-fiscales-del-patrocinio-deportivo)), y lo que tú entregas también cuenta como una operación de tu negocio. **Cómo facturar cada parte lo tiene que ver tu gestor**, porque depende de tu negocio y de cómo esté constituido el club.",
    },
    { tipo: "apartado", id: "por-escrito", antetitulo: "Sin malentendidos", titulo: "Qué poner por escrito" },
    {
      tipo: "checklist",
      titulo: "El acuerdo, aunque sea de una página",
      elementos: [
        "Qué entregas exactamente: producto o servicio, cantidad y características",
        "Cuándo lo entregas: fechas o plazos (el club cuenta con ello para jugar)",
        "El valor en euros que habéis acordado",
        "Qué recibes a cambio: dónde sale tu marca, cuántas veces y durante cuánto tiempo",
        "Qué pasa si una parte no puede cumplir",
        "Cuánto dura el acuerdo y si se renueva",
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "En la guía del [contrato de patrocinio](/guias/contrato-de-patrocinio-deportivo) tienes qué cláusulas lleva. Uno en especie suele caber en una página.",
    },
    { tipo: "apartado", id: "mixto", antetitulo: "Lo mejor de los dos", titulo: "Mitad en especie, mitad en dinero" },
    {
      tipo: "parrafo",
      texto:
        "No tiene que ser todo o nada. Muchos acuerdos mezclan las dos cosas: la tienda de deportes pone el material y una cantidad pequeña, o el restaurante da la comida del torneo y paga una lona. **Para el club, el dinero es más flexible; para ti, el producto es más barato.** Mezclarlo suele dejar contentos a los dos.",
    },
    {
      tipo: "llamada",
      titulo: "Mira qué necesitan los clubes de tu zona",
      texto:
        "En ApoyaClub los clubes publican lo que les hace falta (material, transporte, fisioterapia, un fotógrafo…) y lo que dan a cambio. Si tu negocio hace justo eso, escríbeles directamente. Buscar es gratis y no hace falta registrarse.",
    },
    { tipo: "apartado", id: "errores", antetitulo: "Cuidado", titulo: "Errores que conviene evitar" },
    {
      tipo: "error",
      titulo: "Dar lo que te sobra en vez de lo que necesitan",
      texto: "Si el club no lo usa, no se ve, y tú no recibes nada. Pregunta antes qué le hace falta.",
    },
    {
      tipo: "error",
      titulo: "No ponerle valor",
      texto: "Sin un valor escrito, nadie sabe qué visibilidad te toca ni cómo se declara. Acuérdalo antes de entregar nada.",
    },
    {
      tipo: "error",
      titulo: "Entregar tarde",
      texto: "Si los balones llegan en febrero o el autobús falla un sábado, al club le haces un problema. Pon fechas y cúmplelas.",
    },
  ],
  preguntas: [
    {
      pregunta: "¿Qué es un patrocinio en especie?",
      respuesta:
        "Un patrocinio en el que la empresa aporta productos o servicios en vez de dinero, por ejemplo material, transporte, comida o un servicio profesional, y el club le da visibilidad a cambio, igual que a un patrocinador que paga.",
    },
    {
      pregunta: "¿El patrocinio en especie lleva IVA?",
      respuesta:
        "Sí, no desaparece por no haber dinero. La ley del IVA toma como base el valor en dinero que acuerden las partes, por eso conviene escribirlo en el acuerdo. Cómo facturar cada parte lo tiene que ver tu gestor.",
    },
    {
      pregunta: "¿Cómo se valora lo que aporto?",
      respuesta:
        "Con tu precio normal de venta por las unidades o las veces que entregas. Ese valor es el que se compara con lo que pide el club en dinero para saber qué visibilidad te corresponde.",
    },
    {
      pregunta: "¿Se puede combinar con dinero?",
      respuesta:
        "Sí, y es muy habitual: una parte en producto o servicio y otra en dinero. Para el IVA se suman las dos partes.",
    },
  ],
  relacionadas: [
    "ideas-de-patrocinio-para-empresas-segun-tu-negocio",
    "ventajas-fiscales-del-patrocinio-deportivo",
    "contrato-de-patrocinio-deportivo",
  ],
};
