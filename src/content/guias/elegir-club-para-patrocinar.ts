import type { Guia } from "@/lib/guias/tipos";

/**
 * Guía para empresas: cómo elegir qué club patrocinar (Rafael,
 * 31/12/2026). Va más allá de la lista corta de «Por qué patrocinar»
 * (`para-empresas.ts`, apartado «como-elegir»): qué comprobar, qué
 * preguntar, señales de alarma y cómo comparar propuestas.
 *
 * Son consejos prácticos, sin cifras ni leyes nuevas. Lo fiscal (factura
 * con IVA) remite a la guía de ventajas fiscales, donde está comprobado.
 * A las empresas se les dice «el club que está cerca de tu empresa», no
 * «de barrio» (Rafael, 19/12/2026).
 */
export const elegirClubParaPatrocinar: Guia = {
  slug: "como-elegir-que-club-patrocinar",
  categoria: "empresas",
  titulo: "Cómo elegir qué club deportivo patrocinar: qué comprobar, qué preguntar y qué evitar",
  tituloSeo: "Cómo elegir qué club deportivo patrocinar: guía para empresas",
  descripcion:
    "Guía para empresas: cómo elegir el club deportivo que patrocinar, qué comprobar, qué preguntas hacer, qué señales de alarma vigilar y cómo comparar propuestas.",
  entradilla:
    "Patrocinar a un club deportivo que está cerca de tu empresa puede traerte clientes y buena imagen, pero solo si eliges bien. Esta guía te ayuda a decidir con criterio: qué mirar, qué preguntar antes de firmar y cómo comparar dos o tres propuestas.",
  portada: "/guias/elegir-club-para-patrocinar.webp",
  portadaAlt:
    "Portada de la guía «Cómo elegir qué club patrocinar» con cuatro puntos: cerca de tus clientes, su público encaja, números reales y todo por escrito",
  publicada: "2026-12-31",
  actualizada: "2026-12-31",
  resumen: [
    "Empieza por tus clientes: elige un club cuyo público se parezca a ellos (familias con niños, jóvenes o adultos) y que juegue y viva cerca de tu negocio.",
    "Pide al club una propuesta concreta por escrito, con lo que recibes, su precio y hasta cuándo, y sus números reales: jugadores, familias, público y seguidores.",
    "Desconfía si no te da cifras o las infla sumando grupos, si no hay factura ni contrato, o si te promete ventas garantizadas.",
    "Compara dos o tres clubes con los mismos criterios, empieza con algo pequeño la primera temporada y pide un resumen al final para decidir si renuevas.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "tus-clientes", antetitulo: "El punto de partida", titulo: "Empieza por tus clientes, no por el club" },
    {
      tipo: "parrafo",
      texto:
        "El mejor club para patrocinar no es el más grande ni el que mejor juega: es **el que reúne a gente parecida a tus clientes**. Antes de mirar clubes, piensa a quién vendes y dónde vive. Con eso claro, la elección es mucho más fácil.",
    },
    {
      tipo: "tabla",
      filas: [
        ["Si tus clientes son…", "Suele encajar…", "Por qué"],
        ["Familias con niños", "La cantera: escuelas y categorías de base", "Detrás de cada jugador hay padres, abuelos y hermanos que van a los partidos"],
        ["Jóvenes de 16 a 25 años", "Categorías juveniles y equipos sénior", "Es justo la edad de sus jugadores y de sus amigos"],
        ["Adultos que cuidan su salud", "Clubes de running, pádel, natación o veteranos", "Comparten intereses con tu negocio"],
        ["Público general de tu zona", "El primer equipo, si tiene público en casa", "Cada partido reúne a vecinos en un mismo sitio"],
      ],
      nota: "Es una orientación. Lo que manda es a quién vendes tú y quién va de verdad a ese club.",
    },
    {
      tipo: "consejo",
      titulo: "Pregunta a tu alrededor",
      texto:
        "Tus empleados, clientes y proveedores con hijos que hacen deporte saben qué clubes se mueven en tu zona y cuáles están bien organizados. Es la referencia más fiable que vas a tener.",
    },
    { tipo: "apartado", id: "cerca", antetitulo: "La cercanía", titulo: "Cerca de verdad: dónde juega y dónde vive su gente" },
    {
      tipo: "parrafo",
      texto:
        "Un patrocinio local funciona porque la gente que ve tu marca puede ir a tu negocio. Comprueba **dónde juega el club en casa, dónde entrena y de dónde son sus familias**. Un club del pueblo de al lado puede tener a la mitad de sus jugadores viviendo en el tuyo, y uno que juega a dos calles puede venir de toda la ciudad.",
    },
    { tipo: "apartado", id: "que-pedir", antetitulo: "Lo que tiene que enseñarte", titulo: "Lo que te tiene que enseñar un club serio" },
    {
      tipo: "checklist",
      titulo: "Pídele al club",
      elementos: [
        "Una propuesta concreta: qué recibes (logo, lona, redes, un torneo…), cuánto cuesta y durante cuánto tiempo.",
        "Sus números reales: equipos, jugadores, familias, público de media por partido y seguidores en sus redes.",
        "El calendario de la temporada: cuántos partidos en casa y qué eventos tiene previstos.",
        "Fotos o enlaces de lo que ha hecho con otros patrocinadores, si los ha tenido.",
        "Una persona de contacto que conteste y se encargue de cumplir lo acordado.",
        "Que te pueda hacer factura. El patrocinio publicitario lleva IVA: lo explicamos en la [guía de ventajas fiscales](/guias/ventajas-fiscales-del-patrocinio-deportivo).",
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "Con sus números y el precio, puedes hacer la cuenta en la [calculadora de rentabilidad del patrocinio](/calculadora-rentabilidad-patrocinio): te dice cuántos clientes del club necesitas al mes para que te salga gratis.",
    },
    { tipo: "apartado", id: "preguntas-al-club", antetitulo: "Antes de firmar", titulo: "Las preguntas que conviene hacer" },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "¿Cuántas personas van de media a un partido en casa? ¿Lo contáis o es un cálculo aproximado?",
        "¿Dónde va exactamente mi marca y cuántas veces se verá durante la temporada?",
        "¿Qué publicaréis en redes sobre mi empresa y cuándo?",
        "¿Puedo ofrecer un descuento a las familias del club? ¿Cómo se lo hacéis llegar?",
        "¿Quién se encarga de que se cumpla lo acordado?",
        "¿Me enviaréis un resumen al final de la temporada, con fotos y enlaces?",
        "¿Tenéis otros patrocinadores? ¿Alguno es de mi mismo sector?",
        "Si en mi publicidad salen jugadores menores, ¿tenéis el permiso de sus familias para usar su imagen?",
      ],
    },
    { tipo: "apartado", id: "alarmas", antetitulo: "Cuidado", titulo: "Señales de alarma" },
    {
      tipo: "error",
      titulo: "No te da cifras, o las infla",
      texto:
        "Si un club suma socios, familias y seguidores para decir que llega a miles de personas, está contando varias veces a la misma gente. Un club serio te da cada cifra por separado y te dice de dónde sale.",
    },
    {
      tipo: "error",
      titulo: "No sabes qué recibes",
      texto:
        "«Nos ayudáis y os ponemos en la camiseta» no es una propuesta. Sin detalle de qué, dónde, cuánto y hasta cuándo, al final de la temporada no podrás saber si se cumplió.",
    },
    {
      tipo: "error",
      titulo: "Sin factura ni contrato",
      texto:
        "Pagar sin factura ni un acuerdo por escrito te deja sin justificar el gasto y sin nada que reclamar si algo no se cumple.",
    },
    {
      tipo: "error",
      titulo: "Te promete ventas garantizadas",
      texto:
        "Ningún club puede garantizarte clientes. Lo que sí puede prometer es lo que depende de él: dónde sale tu marca, cuántas publicaciones, cuántos partidos y un resumen final.",
    },
    { tipo: "apartado", id: "comparar", antetitulo: "Con criterio", titulo: "Cómo comparar dos o tres propuestas" },
    {
      tipo: "parrafo",
      texto:
        "Si tienes varias opciones, ponlas una al lado de la otra y puntúa cada criterio del 1 al 3. No hace falta que sea exacto: sirve para ver de un vistazo cuál encaja mejor con tu negocio y no dejarte llevar solo por el precio.",
    },
    {
      tipo: "tabla",
      filas: [
        ["Criterio", "Club A", "Club B", "Club C"],
        ["Cerca de tus clientes", "3", "2", "1"],
        ["Su público se parece a tus clientes", "2", "3", "2"],
        ["Propuesta clara y por escrito", "3", "1", "2"],
        ["Números reales y explicados", "2", "1", "3"],
        ["Precio razonable para lo que incluye", "2", "3", "2"],
        ["Total", "12", "10", "10"],
      ],
      nota: "Ejemplo inventado para enseñar el método. Cambia los criterios si a tu negocio le importa otra cosa.",
    },
    { tipo: "apartado", id: "empezar-pequeno", antetitulo: "Sin riesgo", titulo: "Empieza pequeño y decide con datos" },
    {
      tipo: "parrafo",
      texto:
        "La primera temporada no hace falta apostar fuerte. Una propuesta pequeña (una lona, una campaña en redes, material para la cantera o un descuento para las familias) te deja ver cómo trabaja el club. Al final, con su resumen y los clientes que te hayan llegado, decides si renuevas o creces. Lo explicamos en la guía del [retorno del patrocinio](/guias/retorno-del-patrocinio-deportivo).",
    },
    {
      tipo: "llamada",
      titulo: "Compara clubes cerca de tu empresa",
      texto:
        "En ApoyaClub cada club enseña qué ofrece, a qué precio y sus números. Buscar es gratis, no hace falta registrarse y escribes directamente al club.",
    },
  ],
  preguntas: [
    {
      pregunta: "¿Cómo elijo qué club deportivo patrocinar?",
      respuesta:
        "Empieza por tus clientes: busca un club cuyo público se parezca a ellos y que juegue y viva cerca de tu negocio. Después pide una propuesta concreta por escrito y sus números reales, y compara dos o tres opciones con los mismos criterios.",
    },
    {
      pregunta: "¿Qué le pido a un club antes de patrocinarlo?",
      respuesta:
        "Qué recibes, cuánto cuesta y hasta cuándo, por escrito; sus números (jugadores, familias, público y seguidores); el calendario de la temporada; una persona de contacto; factura, y un resumen al final con fotos y enlaces.",
    },
    {
      pregunta: "¿Es mejor patrocinar la cantera o el primer equipo?",
      respuesta:
        "Depende de tus clientes. La cantera te acerca a familias con niños; el primer equipo, al público que va a los partidos y a los jóvenes. Mira a quién vendes y elige el que reúna a gente parecida.",
    },
    {
      pregunta: "¿Cómo sé si un club infla sus números?",
      respuesta:
        "Desconfía de una sola cifra enorme de «alcance» que suma socios, familias y seguidores: la misma persona cuenta varias veces. Pide cada cifra por separado y pregunta cómo se ha contado, por ejemplo si el público de los partidos se cuenta o se calcula a ojo.",
    },
  ],
  relacionadas: [
    "por-que-patrocinar-un-club-deportivo-de-tu-barrio",
    "retorno-del-patrocinio-deportivo",
    "ventajas-fiscales-del-patrocinio-deportivo",
  ],
};
