import type { Guia } from "@/lib/guias/tipos";

/**
 * Patrocinio, donación o mecenazgo, visto desde el club (Rafael, 19/12/2026).
 *
 * Es la otra cara de la guía fiscal para empresas (`para-empresas.ts`):
 * los porcentajes, el IVA y el convenio salen de allí, con sus fuentes.
 * Aquí se añade lo que tiene que hacer el club.
 *
 * Fuentes comprobadas el 19/12/2026:
 * - Ley 49/2002, de entidades sin fines lucrativos y de los incentivos
 *   fiscales al mecenazgo (hacienda.gob.es): art. 2 (qué entidades),
 *   art. 24 (certificado del donativo), art. 25 (convenio de colaboración).
 * - Ley Orgánica 1/2002 de Asociaciones, art. 32, resumido por el registro
 *   de asociaciones de las Illes Balears (caib.es): para la utilidad
 *   pública, al menos dos años inscrita, actividades de interés general,
 *   cuentas y memoria de los dos últimos ejercicios; y luego rendir
 *   cuentas cada año.
 * - Modelo 182 (Agencia Tributaria): declaración informativa de donativos.
 */
export const patrocinioDonacionMecenazgo: Guia = {
  slug: "patrocinio-donacion-o-mecenazgo-club-deportivo",
  categoria: "clubes",
  titulo: "Patrocinio, donación o mecenazgo: qué diferencia hay y qué le conviene a tu club",
  tituloSeo: "Patrocinio, donación o mecenazgo en un club deportivo",
  descripcion:
    "Diferencias entre patrocinio, donación y mecenazgo para un club deportivo: qué recibe la empresa, IVA, deducciones, qué tiene que hacer el club y qué le conviene.",
  entradilla:
    "Cuando una empresa quiere ayudar al club, casi siempre hay alguien que pregunta: «¿y esto no se puede poner como donación, que desgrava?». La respuesta depende de qué da el club a cambio y de qué tipo de entidad es. Aquí tienes las tres formas explicadas desde el lado del club.",
  portada: "/guias/patrocinio-donacion-mecenazgo.webp",
  portadaAlt: "Patrocinio, donación y mecenazgo comparados: qué es cada uno, cuándo lleva IVA o tiene ventajas fiscales y qué le conviene a cada club",
  publicada: "2026-12-19",
  actualizada: "2026-12-20",
  resumen: [
    "Patrocinio: la empresa paga y el club le da publicidad a cambio. Vale con cualquier club, lleva IVA y el club hace factura.",
    "Donación: la empresa da sin recibir publicidad. Solo desgrava si el club está acogido a la Ley 49/2002, por ejemplo por estar declarado de utilidad pública.",
    "Mecenazgo es el nombre que da la ley al conjunto de esas ayudas sin ánimo publicitario: donaciones y convenios de colaboración.",
    "La mayoría de los clubes de base no están acogidos a esa ley, así que lo que les encaja es el patrocinio. Confírmalo siempre con tu gestor.",
  ],
  cuerpo: [
    {
      tipo: "consejo",
      titulo: "Antes de nada: confírmalo con tu gestor",
      texto:
        "Esta guía resume las normas generales para que el club sepa qué preguntar. No es asesoramiento fiscal. Lo que le corresponde a tu club depende de cómo está constituido y de dónde está, así que confírmalo con tu gestor antes de firmar nada con una empresa.",
    },

    { tipo: "apartado", id: "diferencias", antetitulo: "Lo básico", titulo: "Las tres formas, en una tabla" },
    {
      tipo: "tabla",
      filas: [
        ["", "Patrocinio", "Donación", "Convenio de colaboración"],
        ["Qué recibe la empresa", "Publicidad: logo, lonas, redes…", "Nada a cambio", "Que el club dé a conocer su ayuda"],
        ["Con qué clubes", "Con cualquiera", "Solo acogidos a la Ley 49/2002", "Solo acogidos a la Ley 49/2002"],
        ["IVA", "Sí, 21 % (IGIC en Canarias)", "No", "No"],
        ["Qué papel hace el club", "Contrato y factura", "Certificado del donativo", "El convenio firmado"],
        ["Para la empresa", "Gasto de publicidad", "Deducción en el impuesto", "Gasto deducible"],
      ],
      nota: "Donación y convenio de colaboración son las dos formas de mecenazgo que más se usan en el deporte. Los detalles para la empresa están en la guía de ventajas fiscales.",
    },

    { tipo: "apartado", id: "patrocinio", antetitulo: "Lo más habitual", titulo: "Patrocinio: la empresa paga y recibe publicidad" },
    {
      tipo: "parrafo",
      texto:
        "Es lo que hacen la gran mayoría de los clubes. La empresa aporta dinero, material o un servicio, y el club le da visibilidad: el logo en la equipación, una lona en el campo, publicaciones en redes, un torneo con su nombre. Para Hacienda, **el club presta un servicio de publicidad**, así que **lleva IVA y el club tiene que hacer factura**.",
    },
    {
      tipo: "lista",
      elementos: [
        "**Vale con cualquier club**, esté como esté constituido.",
        "**La empresa recibe algo concreto**, y eso hace más fácil que diga que sí y que renueve.",
        "**Para la empresa es un gasto de publicidad**, y se deduce el IVA de la factura como el de cualquier proveedor.",
        "**El club se compromete a cumplir** lo que promete: por eso conviene un [contrato de patrocinio](/guias/contrato-de-patrocinio-deportivo) por escrito.",
      ],
    },
    {
      tipo: "consejo",
      titulo: "En Canarias, Ceuta y Melilla no hay IVA",
      texto:
        "Allí se aplica otro impuesto: en Canarias, el IGIC (su tipo general es del 7 %); en Ceuta y Melilla, el IPSI. Si el club y la empresa están en territorios distintos, por ejemplo uno en Canarias y otro en la península, pregunta a tu gestor cómo hay que facturarlo.",
    },

    { tipo: "apartado", id: "donacion", antetitulo: "Sin nada a cambio", titulo: "Donación: solo desgrava con algunos clubes" },
    {
      tipo: "parrafo",
      texto:
        "Una donación es dinero (o bienes) que la empresa o una persona da al club **sin recibir publicidad a cambio**. Cualquiera puede dar dinero a un club, pero **la deducción fiscal solo existe si el club está acogido a la [Ley 49/2002](https://www.hacienda.gob.es/Documentacion/Publico/NormativaDoctrina/Tributaria/Mecenazgo/Ley_49-2002.pdf)**: fundaciones, asociaciones declaradas de utilidad pública y federaciones deportivas, entre otras.",
    },
    {
      tipo: "error",
      titulo: "El error que más se repite",
      texto:
        "Llamar «donación» a un patrocinio para que «desgrave». Si el club pone el logo de la empresa en la camiseta, es publicidad, no una donación. Y si el club no está acogido a la Ley 49/2002, una donación no le da a la empresa ninguna deducción.",
    },
    {
      tipo: "subtitulo",
      titulo: "Si tu club sí está acogido a la ley",
    },
    {
      tipo: "lista",
      elementos: [
        "Tiene que dar al donante un **certificado del donativo**, que es lo que le permite deducirse.",
        "Tiene que informar a Hacienda de los donativos recibidos cada año (**modelo 182**).",
        "La empresa se deduce hoy el **40 %** de lo donado, o el **50 %** si repite tres años con el club. Tienes el detalle en la [guía de ventajas fiscales](/guias/ventajas-fiscales-del-patrocinio-deportivo).",
      ],
    },

    { tipo: "apartado", id: "mecenazgo", antetitulo: "La palabra que confunde", titulo: "Qué es el mecenazgo" },
    {
      tipo: "parrafo",
      texto:
        "«Mecenazgo» no es una cuarta forma distinta: es el nombre que la Ley 49/2002 da al conjunto de ayudas privadas a actividades de interés general que tienen ventajas fiscales. En un club deportivo, las dos más habituales son la **donación** y el **convenio de colaboración empresarial**.",
    },
    {
      tipo: "parrafo",
      texto:
        "El convenio de colaboración (artículo 25 de la ley) es un punto intermedio: la empresa ayuda a una actividad del club y **el club se compromete por escrito a dar a conocer esa colaboración**, sin que sea publicidad como tal. Para la empresa es gasto deducible y no lleva IVA. Pero, igual que la donación, **solo es posible con entidades acogidas a la ley**.",
    },

    { tipo: "apartado", id: "utilidad-publica", antetitulo: "Para clubes que quieran dar el paso", titulo: "Cómo se acoge un club a la Ley 49/2002" },
    {
      tipo: "parrafo",
      texto:
        "Un club deportivo que es una asociación puede pedir que se le **declare de utilidad pública**. No es inmediato: según la Ley Orgánica de Asociaciones, entre otras cosas hace falta llevar **al menos dos años inscrito**, demostrar que sus actividades son de **interés general** y presentar las **cuentas y la memoria de actividades de los dos últimos años**. Después, hay que rendir cuentas cada año.",
    },
    {
      tipo: "parrafo",
      texto:
        "Además, para aplicar el régimen fiscal de la Ley 49/2002 hay que comunicárselo a Hacienda y cumplir sus requisitos, como dedicar la mayor parte de los resultados a los fines del club y que los cargos de la directiva no cobren. **Es un trámite para hacer con un gestor**, y conviene valorar si compensa: para muchos clubes pequeños, el patrocinio ya cubre lo que necesitan.",
    },

    { tipo: "apartado", id: "que-conviene", antetitulo: "En la práctica", titulo: "Qué le conviene a tu club" },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "⚽", titulo: "Si sois un club normal", texto: "Lo vuestro es el patrocinio: propuestas concretas, contrato y factura con IVA." },
        { icono: "🏛️", titulo: "Si sois de utilidad pública", texto: "Podéis ofrecer patrocinio, donación o convenio. Explicad la diferencia a la empresa." },
        { icono: "🤝", titulo: "Si la empresa no quiere publicidad", texto: "Solo desgrava si el club está acogido a la ley. Si no, sigue siendo posible, pero sin deducción." },
        { icono: "📦", titulo: "Si la ayuda es en especie", texto: "Material o servicios también pueden ser patrocinio o donación. Pregunta a tu gestor cómo documentarlo." },
      ],
    },
    {
      tipo: "checklist",
      titulo: "Para saber qué puede ofrecer tu club",
      elementos: [
        "Sé si el club es una asociación declarada de utilidad pública, una fundación o una federación. Si no lo es, lo nuestro es el patrocinio.",
        "Si lo es, el gestor me ha confirmado que aplicamos el régimen de la Ley 49/2002 ante Hacienda.",
        "Si ofrecemos patrocinio: tenemos contrato por escrito y hacemos factura con IVA (IGIC en Canarias, IPSI en Ceuta y Melilla).",
        "Si aceptamos donaciones con deducción: sabemos hacer el certificado del donativo y presentar el modelo 182.",
        "Si la empresa da material o servicios: hemos preguntado al gestor cómo documentarlo.",
      ],
    },
    {
      tipo: "consejo",
      titulo: "Cuéntaselo claro a la empresa",
      texto:
        "A muchas empresas les preocupa más «cómo lo meto en la contabilidad» que la cantidad. Si el club sabe explicar si es patrocinio con factura o donación con certificado, da mucha más confianza. Y si no lo sabes, dilo y que lo hablen vuestros gestores.",
    },
    {
      tipo: "llamada",
      titulo: "Propuestas de patrocinio claras, en un clic",
      texto:
        "En ApoyaClub preparas las oportunidades de patrocinio de tu club con lo que recibe cada empresa, haces un dossier para cada una y llevas el control de lo que cumples para el informe final.",
    },
  ],
  preguntas: [
    {
      pregunta: "¿Qué diferencia hay entre patrocinio y donación?",
      respuesta:
        "En el patrocinio la empresa recibe publicidad a cambio de su aportación, lleva IVA y el club hace factura. En la donación la empresa no recibe nada a cambio, no lleva IVA y solo desgrava si el club está acogido a la Ley 49/2002.",
    },
    {
      pregunta: "¿Qué es el mecenazgo deportivo?",
      respuesta:
        "Es el conjunto de ayudas privadas al deporte que tienen ventajas fiscales según la Ley 49/2002, sobre todo las donaciones y los convenios de colaboración empresarial. Solo se aplica a entidades acogidas a esa ley.",
    },
    {
      pregunta: "¿Una donación a un club deportivo desgrava?",
      respuesta:
        "Solo si el club está acogido a la Ley 49/2002, por ejemplo por estar declarado de utilidad pública, o si es una federación o una fundación. Si el club es una asociación deportiva normal, la donación no da deducción.",
    },
    {
      pregunta: "¿Puede mi club hacer un certificado de donación?",
      respuesta:
        "Solo tiene sentido si el club está acogido a la Ley 49/2002. En ese caso debe dar el certificado al donante e informar a Hacienda con el modelo 182. Si no lo está, un certificado no le da deducción a la empresa.",
    },
    {
      pregunta: "¿Cómo se declara un club de utilidad pública?",
      respuesta:
        "Se pide al registro de asociaciones que corresponda, y entre otros requisitos hace falta llevar al menos dos años inscrito, tener actividades de interés general y presentar las cuentas y la memoria de los dos últimos años. Es un trámite para hacer con un gestor.",
    },
  ],
  relacionadas: [
    "subvenciones-para-clubes-deportivos",
    "ventajas-fiscales-del-patrocinio-deportivo",
    "contrato-de-patrocinio-deportivo",
    "como-conseguir-patrocinadores-para-un-club-deportivo",
  ],
};
