import type { Guia } from "@/lib/guias/tipos";

/**
 * Contrato de patrocinio deportivo (Rafael, 19/12/2026).
 *
 * No es asesoría legal y la guía lo dice dos veces: el modelo es un punto
 * de partida que tiene que revisar un asesor o la federación. Sin cifras:
 * cada club pone las suyas.
 *
 * Fuentes comprobadas el 19/12/2026:
 * - Ley 34/1988, General de Publicidad, art. 22: definición del contrato
 *   de patrocinio publicitario.
 * - Agencia Española de Protección de Datos (preguntas frecuentes, y
 *   Ley Orgánica 3/2018, art. 7): desde los 14 años consiente el menor;
 *   por debajo, quien tenga la patria potestad o la tutela.
 * - Canarias, Ceuta y Melilla (20/12/2026): allí no se aplica el IVA
 *   sino el IGIC (tipo general del 7 %, TaxDown e Infoautónomos) y el
 *   IPSI. La nota remite al gestor para los casos entre territorios.
 * - Lo del IVA y el convenio de colaboración sale de la guía fiscal
 *   (`para-empresas.ts`), donde están sus fuentes.
 *
 * 26/12/2026: modelo en Word para descargar (public/descargas/, se genera
 * con el script de /home/claude/trabajo/contrato/gen.js) porque Search
 * Console daba «modelo contrato patrocinio deportivo» en el puesto 31.
 * Añade exclusividad, protección de datos y contacto, y un anexo con las
 * contraprestaciones.
 */
export const contratoDePatrocinio: Guia = {
  slug: "contrato-de-patrocinio-deportivo",
  categoria: "clubes",
  titulo: "Contrato de patrocinio deportivo: qué debe incluir y modelo para adaptar",
  tituloSeo: "Modelo de contrato de patrocinio deportivo (Word gratis)",
  descripcion:
    "Modelo de contrato de patrocinio deportivo en Word, gratis, y qué debe incluir: cláusulas, IVA, fotos de menores y contraprestaciones. Para adaptar con tu asesor.",
  entradilla:
    "Un patrocinio que se cierra con un apretón de manos suele acabar en malentendidos: qué se prometió, cuándo se pagaba, si la lona iba en el campo o en la grada. Ponerlo por escrito no tiene que ser complicado. Aquí tienes lo que no puede faltar y un modelo en Word para descargar y adaptar.",
  portada: "/guias/contrato-de-patrocinio.webp",
  portadaAlt: "Resumen de la guía: cláusulas que no pueden faltar, modelo sencillo de contrato, IVA y factura, quién firma las fotos de menores y el aviso de que lo revise un asesor",
  publicada: "2026-12-19",
  actualizada: "2026-12-26",
  resumen: [
    "El contrato de patrocinio deja por escrito qué aporta la empresa, qué recibe a cambio, durante cuánto tiempo y qué pasa si alguien no cumple.",
    "No hace falta un documento largo: dos o tres páginas claras bastan para la mayoría de los patrocinios de un club de base.",
    "El patrocinio publicitario lleva IVA, así que el club tiene que hacer factura. Y si salen fotos de jugadores menores, hace falta el consentimiento de las familias.",
    "Descarga el modelo en Word, úsalo como punto de partida y haz que lo revise un asesor o tu federación antes de firmarlo.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "que-es", antetitulo: "Lo básico", titulo: "Qué es un contrato de patrocinio" },
    {
      tipo: "parrafo",
      texto:
        "La [Ley General de Publicidad](https://www.boe.es/buscar/act.php?id=BOE-A-1988-26156) (artículo 22) lo define así: el patrocinado, a cambio de una ayuda económica para su actividad deportiva, se compromete a colaborar en la publicidad del patrocinador. Dicho de forma sencilla: **la empresa aporta algo y el club le da visibilidad a cambio**. El contrato es el papel en el que se escribe qué es cada cosa.",
    },
    {
      tipo: "parrafo",
      texto:
        "Aunque la empresa sea la del padre de un jugador y haya toda la confianza del mundo, conviene firmarlo. No es desconfianza: es que dentro de un año nadie recordará igual lo que se habló, y el club cambia de directiva más a menudo de lo que parece.",
    },
    {
      tipo: "consejo",
      titulo: "Esto no es asesoría legal",
      texto:
        "Esta guía te ayuda a saber qué preguntar y qué no olvidar. Antes de firmar, haz que revise el contrato un asesor, un abogado o tu federación, sobre todo si el patrocinio es importante para el club o dura más de una temporada.",
    },

    { tipo: "apartado", id: "clausulas", antetitulo: "Lo que no puede faltar", titulo: "Las cláusulas de un contrato de patrocinio" },
    {
      tipo: "tabla",
      filas: [
        ["Cláusula", "Qué pone", "Por qué importa"],
        ["Las partes", "Nombre, CIF y dirección del club y de la empresa, y quién firma por cada uno", "Que quien firma pueda hacerlo: en el club, quien digan los estatutos"],
        ["Lo que aporta la empresa", "El dinero, el material o el servicio, y cuándo y cómo se paga", "Es lo primero que se olvida: plazos y forma de pago"],
        ["Lo que recibe la empresa", "Cada acción con detalle: dónde va el logo, cuántas publicaciones, qué partidos", "Evita el «yo entendí otra cosa»"],
        ["Duración", "Fecha de inicio y de fin, y si se renueva o no", "Una temporada deportiva no es un año natural"],
        ["Uso de la marca y del escudo", "Quién puede usar el logo de quién, para qué y con qué aprobación", "Que nadie use la imagen del otro sin permiso"],
        ["Fotos y datos", "Quién saca las fotos, quién puede publicarlas y el consentimiento de las familias", "Con menores, es obligatorio"],
        ["Exclusividad (si la hay)", "Si el club se compromete a no tener a la competencia de la empresa", "Solo si se acuerda; no se da por hecho"],
        ["Informe final", "Qué le enseña el club a la empresa al acabar: fotos, enlaces, lo cumplido", "Es lo que hace que renueve"],
        ["Si alguien no cumple", "Qué pasa si no se paga, si no se cumple una acción o si el club deja de competir", "Evita discusiones cuando ya hay un problema"],
      ],
      nota: "No todos los patrocinios necesitan todas las cláusulas. Uno pequeño o en especie puede caber en una página.",
    },
    {
      tipo: "subtitulo",
      titulo: "Lo que recibe la empresa, con detalle",
    },
    {
      tipo: "parrafo",
      texto:
        "Es la parte más importante y la que peor se suele escribir. «Visibilidad en redes» no dice nada; «una publicación al mes en Instagram y Facebook del club con el logo de la empresa, de septiembre a mayo» sí. Escribe cada acción con **dónde, cuántas veces y hasta cuándo**. Así el club sabe lo que tiene que hacer y la empresa sabe lo que puede pedir.",
    },

    { tipo: "apartado", id: "iva-y-factura", antetitulo: "Dinero", titulo: "IVA y factura" },
    {
      tipo: "parrafo",
      texto:
        "El patrocinio publicitario es una prestación de servicios: el club da publicidad a cambio de dinero, así que **lleva IVA y el club tiene que emitir factura**. Por eso conviene que el contrato diga si la cantidad acordada es con el IVA incluido o si se suma después. Si el patrocinio es en especie, también tiene tratamiento fiscal.",
    },
    {
      tipo: "consejo",
      titulo: "En Canarias, Ceuta y Melilla no hay IVA",
      texto:
        "Allí se aplica otro impuesto: en Canarias, el IGIC (su tipo general es del 7 %); en Ceuta y Melilla, el IPSI. Si el club y la empresa están en territorios distintos, por ejemplo uno en Canarias y otro en la península, pregunta a tu gestor cómo hay que facturarlo.",
    },
    {
      tipo: "parrafo",
      texto:
        "Hay otra figura, el **convenio de colaboración empresarial** con entidades sin ánimo de lucro acogidas a la Ley 49/2002, que funciona distinto. Lo explicamos en la [guía de ventajas fiscales del patrocinio deportivo](/guias/ventajas-fiscales-del-patrocinio-deportivo). Lo que encaje con tu club depende de cómo esté constituido: confírmalo con tu gestor antes de firmar.",
    },

    { tipo: "apartado", id: "menores", antetitulo: "Cantera", titulo: "Fotos de jugadores menores" },
    {
      tipo: "parrafo",
      texto:
        "Casi todos los patrocinios de un club de base incluyen fotos: la equipación con el logo, el torneo, la presentación del acuerdo. Si en ellas salen menores, el club necesita su consentimiento para publicarlas. Según la [Agencia Española de Protección de Datos](https://www.aepd.es/es/preguntas-frecuentes/10-menores-y-educacion/FAQ-1001-cual-es-la-edad-para-que-los-menores-puedan-prestar-consentimiento-para-tratar-sus-datos-personales), **desde los 14 años puede consentir el propio menor; por debajo, tienen que hacerlo sus padres o tutores**.",
    },
    {
      tipo: "lista",
      elementos: [
        "Pide el consentimiento de imagen al principio de la temporada, con la inscripción.",
        "Di para qué se usarán las fotos: web y redes del club y publicaciones con los patrocinadores.",
        "Respeta a quien diga que no: hay fotos de equipo en las que se puede tapar o no publicar a un jugador.",
        "En el contrato, deja claro que la empresa solo usa las fotos que el club le pase y para lo que se ha acordado.",
      ],
    },

    { tipo: "apartado", id: "modelo", antetitulo: "Para adaptar", titulo: "Modelo sencillo de contrato de patrocinio" },
    {
      tipo: "parrafo",
      texto:
        "Este modelo es un punto de partida para un patrocinio de una temporada. Cambia lo que está entre corchetes, borra lo que no aplique y **haz que lo revise un asesor antes de firmarlo**.",
    },
    {
      tipo: "consejo",
      titulo: "Descárgalo en Word, gratis",
      texto:
        "[Descargar el modelo de contrato de patrocinio deportivo (Word)](/descargas/modelo-contrato-patrocinio-deportivo.docx). Trae unas instrucciones para rellenarlo, el contrato completo (también con exclusividad, protección de datos y contacto) y un anexo para escribir cada contraprestación con detalle. No hace falta registrarse.",
    },
    {
      tipo: "ejemplo",
      titulo: "Contrato de patrocinio deportivo (modelo)",
      lineas: [
        "En [localidad], a [fecha].",
        "",
        "REUNIDOS",
        "De una parte, [nombre del club], con CIF [CIF] y domicilio en [dirección], representado por [nombre], en calidad de [cargo] (en adelante, «el Club»).",
        "De otra parte, [nombre de la empresa], con CIF [CIF] y domicilio en [dirección], representada por [nombre], en calidad de [cargo] (en adelante, «el Patrocinador»).",
        "",
        "ACUERDAN",
        "1. Objeto. El Patrocinador patrocina [al Club / al equipo X / el torneo X] durante la temporada [temporada].",
        "2. Aportación. El Patrocinador aporta [cantidad, IVA incluido o más IVA / material / servicio], que pagará [en un pago / en dos plazos] antes del [fecha], contra factura del Club.",
        "3. Contraprestaciones. A cambio, el Club se compromete a: [logo en el pecho de la camiseta del equipo X; una lona en el campo en todos los partidos de casa; una publicación al mes en Instagram y Facebook; ...].",
        "4. Duración. Del [fecha] al [fecha]. Antes del [fecha], las partes hablarán de una posible renovación.",
        "5. Marca e imagen. Cada parte puede usar el nombre y el logo de la otra solo para lo previsto en este contrato. El Club solo cederá fotos de jugadores con el consentimiento correspondiente.",
        "6. Informe. Al acabar la temporada, el Club entregará al Patrocinador un resumen de lo cumplido, con fotos y enlaces.",
        "7. Incumplimiento. Si una de las partes no cumple, la otra podrá pedirle que lo haga en un plazo de [15] días y, si no, dar por terminado el contrato.",
        "",
        "Y en prueba de conformidad, firman por duplicado.",
        "[Firma del Club]                    [Firma del Patrocinador]",
      ],
    },

    { tipo: "apartado", id: "errores", antetitulo: "Evítalos", titulo: "Errores típicos" },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "🤝", titulo: "Solo de palabra", texto: "Al año siguiente nadie recuerda igual lo que se acordó." },
        { icono: "🌫️", titulo: "Contraprestaciones vagas", texto: "«Visibilidad» no es nada. Escribe dónde, cuántas veces y hasta cuándo." },
        { icono: "🧾", titulo: "Olvidar el IVA", texto: "Que el contrato diga si la cantidad lleva el IVA incluido o no." },
        { icono: "📸", titulo: "Fotos sin permiso", texto: "Con menores, el consentimiento de las familias va antes que la publicación." },
        { icono: "📅", titulo: "Sin fecha de fin", texto: "Pon cuándo termina y cuándo se habla de renovar." },
        { icono: "📭", titulo: "Firmar y desaparecer", texto: "Si al final no le cuentas lo cumplido, es difícil que renueve." },
      ],
    },
    {
      tipo: "llamada",
      titulo: "Lo acordado y lo cumplido, en un solo sitio",
      texto:
        "En ApoyaClub el contrato sale ya rellenado con los datos del club y del patrocinador, en Word o en PDF, para revisarlo con vuestro gestor. Después apuntas lo acordado, vas marcando lo que cumples con su foto o su enlace, y al final de la temporada sale el informe para el patrocinador ya hecho.",
    },
  ],
  preguntas: [
    {
      pregunta: "¿Dónde descargo un modelo de contrato de patrocinio deportivo?",
      respuesta:
        "En esta misma guía tienes un modelo en Word, gratis y sin registrarte, con instrucciones para rellenarlo y un anexo para las contraprestaciones. Es un punto de partida: adáptalo a tu caso y haz que lo revise un asesor o tu federación antes de firmarlo.",
    },
    {
      pregunta: "¿Es obligatorio firmar un contrato de patrocinio?",
      respuesta:
        "En general, un acuerdo de palabra también vale, pero es muy difícil demostrar qué se acordó. Por escrito, aunque sea en una página, el club y la empresa saben qué tienen que hacer y se evitan malentendidos.",
    },
    {
      pregunta: "¿El patrocinio deportivo lleva IVA?",
      respuesta:
        "El patrocinio publicitario, en el que el club da publicidad a cambio de dinero, lleva IVA y el club tiene que hacer factura. Hay casos distintos, como el convenio de colaboración con entidades de la Ley 49/2002. Confírmalo con tu gestor antes de firmar.",
    },
    {
      pregunta: "¿Quién firma el contrato por parte del club?",
      respuesta:
        "Quien tenga poder para hacerlo según los estatutos del club, que normalmente es el presidente. Por parte de la empresa, su representante o administrador.",
    },
    {
      pregunta: "¿Puedo usar fotos de jugadores menores para el patrocinador?",
      respuesta:
        "Solo con su consentimiento. Según la Agencia Española de Protección de Datos, desde los 14 años puede darlo el propio menor; por debajo, sus padres o tutores. Lo mejor es pedirlo al principio de la temporada, con la inscripción.",
    },
    {
      pregunta: "¿Qué pasa si el club no cumple lo que prometió?",
      respuesta:
        "Depende de lo que diga el contrato. Por eso conviene incluir qué pasa si alguien no cumple: un plazo para arreglarlo y, si no, la posibilidad de terminar el acuerdo. Y por eso también conviene ir apuntando lo que se cumple durante la temporada.",
    },
    {
      pregunta: "¿Sirve el mismo contrato para un patrocinio en especie?",
      respuesta:
        "La estructura es la misma: en la aportación, en lugar de una cantidad, se describe el material o el servicio que da la empresa y cuándo. El tratamiento fiscal puede ser distinto, así que conviene consultarlo con el gestor.",
    },
  ],
  relacionadas: [
    "ventajas-fiscales-del-patrocinio-deportivo",
    "como-pedir-patrocinio-por-correo-modelos",
    "como-conseguir-patrocinadores-para-un-club-deportivo",
  ],
};
