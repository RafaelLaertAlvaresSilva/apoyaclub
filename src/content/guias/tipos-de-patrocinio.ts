import type { Guia } from "@/lib/guias";

/**
 * Tipos de patrocinio deportivo (Rafael, 26/12/2026).
 *
 * Nace de Search Console: «tipos de patrocinio deportivo» salía en el
 * puesto 23 sin que hubiera una página sobre eso. Las ideas concretas
 * están en `ideas-de-patrocinio.ts`; aquí se ordenan por tipos y se
 * añade qué marcas tienen límites por ley.
 *
 * Fuentes (BOE, abiertas el 26/12/2026):
 * - Ley 34/1988, General de Publicidad, art. 22 (contrato de patrocinio:
 *   ayuda económica a cambio de colaborar en la publicidad del
 *   patrocinador) y art. 5.5 (bebidas de más de 20 grados: prohibida su
 *   publicidad donde esté prohibida su venta o consumo).
 *   https://www.boe.es/buscar/pdf/1988/BOE-A-1988-26156-consolidado.pdf
 * - Ley 28/2005 (tabaco), art. 9.1: prohibido el patrocinio de los
 *   productos del tabaco.
 *   https://boe.es/buscar/pdf/2005/BOE-A-2005-21261-consolidado.pdf
 * - Real Decreto 958/2020 (juego), art. 12: los operadores de juego no
 *   pueden patrocinar camisetas o equipaciones ni poner su nombre al de
 *   un equipo o una competición. Las sentencias del Tribunal Supremo de
 *   abril de 2024 anularon los arts. 13.1 y 3, 15, 23.1, 25.3 y 26.2 y 3,
 *   no el 12 (hacienda.gob.es, boletín 87141).
 *   https://boe.es/buscar/pdf/2020/BOE-A-2020-13495-consolidado.pdf
 */
export const tiposDePatrocinio: Guia = {
  slug: "tipos-de-patrocinio-deportivo",
  categoria: "clubes",
  titulo: "Tipos de patrocinio deportivo: cuáles hay y cuáles ofrecer en tu club",
  tituloSeo: "Tipos de patrocinio deportivo: cuáles hay, con ejemplos para tu club",
  descripcion:
    "Los tipos de patrocinio deportivo con ejemplos: en dinero o en especie, según dónde sale la marca, por niveles y a quién se patrocina. Y qué marcas tienen límites.",
  entradilla:
    "Cuando un club busca patrocinadores, casi siempre piensa en la camiseta. Pero hay muchas más formas de patrocinar, y conocerlas te deja ofrecer algo a cada empresa según lo que pueda poner y lo que quiera conseguir. Aquí las tienes ordenadas, con ejemplos de clubes de base.",
  portada: "/guias/tipos-de-patrocinio.webp",
  portadaAlt: "Los tipos de patrocinio deportivo: en dinero o en especie, según dónde sale la marca, por niveles y a quién se patrocina",
  publicada: "2026-12-26",
  actualizada: "2026-12-26",
  resumen: [
    "Un patrocinio es un intercambio: la empresa ayuda al club y el club le da publicidad a cambio. Si no hay nada a cambio, es una donación.",
    "Según lo que aporta la empresa puede ser en dinero, en especie (material o servicios) o una mezcla de los dos.",
    "Según dónde sale la marca: equipación, instalaciones, nombre del equipo o del torneo, eventos, redes y ventajas para las familias del club.",
    "Lo que mejor funciona en un club de base es ofrecer varios niveles (principal, oficial y colaborador) para que quepan empresas de todos los tamaños. El tabaco no puede patrocinar y las casas de apuestas tienen límites.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "que-es", antetitulo: "Lo básico", titulo: "Qué es un patrocinio deportivo" },
    {
      tipo: "parrafo",
      texto:
        "La ley lo define como un contrato en el que el club recibe una ayuda económica para su actividad deportiva y, **a cambio, se compromete a colaborar en la publicidad del patrocinador** ([Ley General de Publicidad, art. 22](https://www.boe.es/buscar/pdf/1988/BOE-A-1988-26156-consolidado.pdf)). Dicho de forma sencilla: la empresa pone algo y el club le da visibilidad.",
    },
    {
      tipo: "parrafo",
      texto:
        "Esa contrapartida es lo que lo diferencia de una donación, en la que la empresa no recibe publicidad. Si te interesa esa diferencia, por los impuestos y por lo que tiene que hacer el club, la explicamos en [patrocinio, donación o mecenazgo](/guias/patrocinio-donacion-o-mecenazgo-club-deportivo).",
    },
    {
      tipo: "parrafo",
      texto:
        "A partir de ahí, los patrocinios se pueden ordenar de cuatro maneras: **qué aporta la empresa, dónde sale su marca, qué nivel tiene y a quién patrocina**. No son excluyentes: un mismo patrocinio puede ser en especie, en la equipación, de nivel colaborador y solo para la cantera.",
    },

    { tipo: "apartado", id: "que-aporta", antetitulo: "Según lo que aporta la empresa", titulo: "En dinero, en especie o mixto" },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "💶", titulo: "En dinero", texto: "La empresa paga una cantidad por temporada o por un evento. Es el más habitual y el más fácil de usar: el club decide en qué lo gasta." },
        { icono: "📦", titulo: "En especie", texto: "La empresa aporta lo que hace en vez de dinero: el autobús, la fisioterapia, la imprenta, el material o la comida de un torneo." },
        { icono: "🤝", titulo: "Mixto", texto: "Una parte en dinero y otra en producto o servicio. Funciona bien con empresas que quieren ayudar más de lo que pueden pagar." },
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "El patrocinio en especie es muy buena puerta de entrada para negocios pequeños: al club le ahorra un gasto que tendría igualmente y a la empresa le cuesta menos que pagar en dinero. Aun así, **ponle valor**: apunta cuánto te costaría pagar ese servicio y escríbelo en el contrato, para saber qué das a cambio. Cómo se factura un intercambio así, pregúntalo a tu gestor.",
    },

    { tipo: "apartado", id: "donde-sale", antetitulo: "Según dónde sale la marca", titulo: "Equipación, instalaciones, eventos, redes…" },
    {
      tipo: "parrafo",
      texto: "Es la forma más práctica de ordenarlos, porque es lo que la empresa ve. Estos son los más comunes en un club de base:",
    },
    {
      tipo: "tabla",
      filas: [
        ["Tipo", "Qué es", "Le encaja a…"],
        ["Equipación", "El logo en la camiseta, el pantalón, el chándal o las bolsas", "Empresas que quieren que se las vea en cada partido y en cada foto"],
        ["Instalaciones", "Lonas, vallas o carteles en el campo, la pista o el pabellón", "Negocios del barrio que quieren que los vean las familias cada semana"],
        ["Nombre del equipo o del torneo", "El equipo o el torneo del club lleva el nombre de la empresa", "El patrocinador principal: es lo que más se recuerda"],
        ["Eventos", "Un torneo, un campus de verano, la fiesta de fin de temporada", "Empresas que quieren estar en un momento concreto y tener contacto con la gente"],
        ["Redes y web", "Publicaciones, menciones, el logo en la web del club", "Empresas con tienda en internet o que buscan público joven"],
        ["Ventajas para las familias", "Un descuento o una oferta solo para socios y familias del club", "Comercios que quieren clientes nuevos y poder medir lo que les trae"],
      ],
      nota: "En la guía de ideas tienes ejemplos concretos de cada uno, también del descanso de los partidos, la cantera o los vídeos del club.",
    },
    {
      tipo: "consejo",
      titulo: "Las ventajas para las familias venden solas",
      texto:
        "Es el tipo que más les gusta a los comercios de la zona, porque pueden contar cuántos clientes les llegan por el club. Lo explicamos en [cómo medir el retorno de un patrocinio](/guias/retorno-del-patrocinio-deportivo), una guía pensada para las empresas que también te sirve para convencerlas.",
    },
    {
      tipo: "consejo",
      titulo: "Mira el reglamento de tu competición",
      texto:
        "Las federaciones y las competiciones suelen tener normas sobre dónde y cómo puede ir la publicidad en la equipación. Antes de prometer un hueco en la camiseta, comprueba en el reglamento de tu competición que se puede.",
    },

    { tipo: "apartado", id: "niveles", antetitulo: "Según el nivel", titulo: "Principal, oficial y colaborador" },
    {
      tipo: "parrafo",
      texto:
        "Casi todos los clubes, de base o profesionales, ordenan a sus patrocinadores por niveles. Así **caben empresas de todos los tamaños** y cada una sabe qué recibe por lo que pone.",
    },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "🥇", titulo: "Principal", texto: "Uno solo. El sitio más visible de la camiseta, a veces el nombre del equipo o del torneo, y presencia en todo lo que hace el club." },
        { icono: "🥈", titulo: "Oficial", texto: "Unos pocos. Un hueco en la equipación o en la pista y publicaciones durante la temporada. A menudo, uno por sector." },
        { icono: "🥉", titulo: "Colaborador", texto: "Los que haga falta. El logo en la web, una lona o una mención en redes, o un patrocinio en especie." },
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "Algo que valoran mucho las empresas es la **exclusividad por sector**: que no haya otra panadería, otra autoescuela u otro taller entre tus patrocinadores. Si la ofreces, déjalo por escrito. Y para ponerle precio a cada nivel, sigue los pasos de [cuánto cobrar por un patrocinio](/guias/cuanto-cobrar-por-un-patrocinio-deportivo).",
    },

    { tipo: "apartado", id: "a-quien", antetitulo: "Según a quién se patrocina", titulo: "El club, un equipo, un deportista o un evento" },
    {
      tipo: "lista",
      elementos: [
        "**Todo el club:** la empresa aparece en todos los equipos y en todo lo que hace el club. Suele ser el patrocinador principal.",
        "**Un equipo o una categoría:** el primer equipo, el femenino, los alevines o toda la cantera. Muy útil para empresas que quieren apoyar algo concreto o que tienen menos presupuesto.",
        "**Un deportista:** habitual en deportes individuales como el tenis, la natación o el running. La empresa apoya a una persona y sale con ella en sus competiciones y en sus redes.",
        "**Un evento:** solo el torneo de verano, el campus o la carrera popular. La empresa paga por algo con fecha y la relación es más corta.",
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "Patrocinar un equipo concreto o un evento es una buena forma de empezar con una empresa que no conoce al club. Si sale bien, al año siguiente es más fácil proponerle algo más grande.",
    },

    { tipo: "apartado", id: "limites", antetitulo: "Ojo con esto", titulo: "Marcas que no pueden patrocinar o tienen límites" },
    {
      tipo: "parrafo",
      texto: "No todas las empresas pueden patrocinar todo. Estos son los límites que pone la ley en España:",
    },
    {
      tipo: "tabla",
      filas: [
        ["Sector", "Qué dice la ley", "Fuente"],
        ["Tabaco", "Está prohibido el patrocinio de los productos del tabaco", "Ley 28/2005, art. 9.1"],
        ["Casas de apuestas y juego", "No pueden patrocinar camisetas ni equipaciones, ni poner su nombre al de un equipo o una competición", "Real Decreto 958/2020, art. 12"],
        ["Bebidas de más de 20 grados", "No se pueden anunciar donde esté prohibido venderlas o consumirlas", "Ley General de Publicidad, art. 5.5"],
      ],
      nota: "En abril de 2024 el Tribunal Supremo anuló algunos artículos del Real Decreto 958/2020, pero no el que regula el patrocinio.",
    },
    {
      tipo: "parrafo",
      texto:
        "Puedes leer cada norma en el BOE: [Ley 28/2005](https://boe.es/buscar/pdf/2005/BOE-A-2005-21261-consolidado.pdf), [Real Decreto 958/2020](https://boe.es/buscar/pdf/2020/BOE-A-2020-13495-consolidado.pdf) y [Ley General de Publicidad](https://www.boe.es/buscar/pdf/1988/BOE-A-1988-26156-consolidado.pdf). Además puede haber normas de tu comunidad autónoma, de tu ayuntamiento o de la instalación, sobre todo con el alcohol cuando hay menores. Si tienes dudas con una marca, pregunta antes de firmar a tu federación o a quien gestione la instalación.",
    },
    {
      tipo: "error",
      titulo: "El error típico: prometer un hueco que no se puede dar",
      texto:
        "Un patrocinio de una casa de apuestas en la camiseta o una lona de una bebida fuerte en un pabellón donde no se puede vender acaba en problemas para el club y para la empresa. Compruébalo antes de enseñar la propuesta.",
    },

    { tipo: "apartado", id: "cual-ofrecer", antetitulo: "En tu club", titulo: "Cuáles ofrecer en tu club" },
    {
      tipo: "lista",
      elementos: [
        "**Empieza por los niveles:** un patrocinio principal, dos o tres oficiales y varios colaboradores.",
        "**Mezcla dónde sale la marca:** equipación, instalación, redes y algún evento. Así cada empresa encuentra lo que busca.",
        "**Incluye siempre algo en especie y algo pequeño:** es la forma más fácil de que un negocio diga que sí por primera vez.",
        "**Añade una ventaja para las familias:** es lo que más convence a los comercios, porque pueden medir lo que les trae.",
        "**Escribe qué recibe la empresa en cada caso:** cuántas publicaciones, en qué partidos, durante cuánto tiempo.",
      ],
    },
    {
      tipo: "ejemplo",
      titulo: "Ejemplo: lo que podría ofrecer un club de balonmano de base",
      lineas: [
        "Patrocinador principal: el centro de la camiseta de todos los equipos y el nombre del torneo de verano.",
        "Patrocinadores oficiales (uno por sector): la manga o el pantalón, una lona en el pabellón y una publicación al mes.",
        "Colaboradores: el logo en la web y una mención de bienvenida en redes.",
        "En especie: el autobús de los desplazamientos, la fisioterapia o la impresión de los carteles, a cambio de aparecer como colaborador.",
        "Ventaja para las familias: un descuento solo para socios y familias del club en un comercio de la zona.",
      ],
    },
    {
      tipo: "checklist",
      titulo: "Antes de enseñar tu propuesta, comprueba que",
      elementos: [
        "Tienes opciones de varios tamaños, de la más pequeña al patrocinio principal.",
        "Hay al menos una opción en especie.",
        "Cada opción dice qué recibe la empresa y durante cuánto tiempo.",
        "Has mirado que lo que ofreces en la equipación cumple el reglamento de tu competición.",
        "Ninguna marca choca con los límites de la ley.",
      ],
    },
    {
      tipo: "llamada",
      titulo: "Pon cada tipo de patrocinio en la página de tu club",
      texto:
        "En ApoyaClub cada forma de patrocinio que ofreces es una oportunidad con lo que incluye y su precio, y puedes partir de más de 100 ideas. Las empresas de tu zona la encuentran, ven qué pueden patrocinar y te escriben directamente, sin comisiones.",
    },
  ],
  preguntas: [
    {
      pregunta: "¿Qué tipos de patrocinio deportivo hay?",
      respuesta:
        "Se pueden ordenar de cuatro maneras: por lo que aporta la empresa (dinero, especie o mixto), por dónde sale la marca (equipación, instalaciones, nombre del equipo o del torneo, eventos, redes, ventajas para las familias), por nivel (principal, oficial, colaborador) y por a quién se patrocina (el club, un equipo, un deportista o un evento).",
    },
    {
      pregunta: "¿Qué es el patrocinio en especie?",
      respuesta:
        "Es cuando la empresa aporta producto o servicio en vez de dinero: el autobús, la fisioterapia, la imprenta o el material. Conviene ponerle valor en el contrato y preguntar al gestor cómo se factura.",
    },
    {
      pregunta: "¿Qué diferencia hay entre patrocinador principal y colaborador?",
      respuesta:
        "El principal es uno solo y tiene el sitio más visible: el centro de la camiseta y, a veces, el nombre del equipo o del torneo. Los colaboradores son varios, aportan menos y reciben menos visibilidad, por ejemplo el logo en la web o una lona.",
    },
    {
      pregunta: "¿Puede una casa de apuestas patrocinar a un club deportivo?",
      respuesta:
        "En España no puede patrocinar camisetas ni equipaciones, ni poner su nombre al de un equipo o una competición (Real Decreto 958/2020, art. 12). El patrocinio de productos del tabaco está prohibido del todo.",
    },
  ],
  relacionadas: [
    "ideas-de-patrocinio-para-clubes-deportivos",
    "cuanto-cobrar-por-un-patrocinio-deportivo",
    "patrocinio-donacion-o-mecenazgo-club-deportivo",
  ],
};
