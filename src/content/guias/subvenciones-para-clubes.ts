import type { Guia } from "@/lib/guias";

/**
 * Subvenciones para clubes deportivos (Rafael, 27/12/2026).
 *
 * Es una de las búsquedas de financiación que más hacen los clubes, y
 * no había ninguna guía sobre ella. Se explica dónde se publican, qué
 * piden, cómo se presentan y cómo se justifican, y se enlaza con el
 * patrocinio, que es lo que ofrece ApoyaClub.
 *
 * Fuentes (abiertas el 27/12/2026):
 * - Ley 38/2003, General de Subvenciones (BOE): art. 13 (requisitos: al
 *   corriente con Hacienda y la Seguridad Social), art. 19.3 (la
 *   subvención, con otros ingresos para lo mismo, no puede superar el
 *   coste de la actividad), art. 20 (Base de Datos Nacional de
 *   Subvenciones), art. 30 (justificación), art. 34.3 (pago, como regla
 *   general, después de justificar) y art. 37 (reintegro).
 *   https://www.boe.es/eli/es/l/2003/11/17/38/con
 * - Ley 39/2015, art. 14.2: las personas jurídicas están obligadas a
 *   tramitar por medios electrónicos.
 *   https://www.boe.es/eli/es/l/2015/10/01/39/con
 * - infosubvenciones.es (Sistema Nacional de Publicidad de Subvenciones
 *   y Ayudas Públicas), donde se publican las convocatorias.
 * - administracion.gob.es: avisos por correo, boletín quincenal y app
 *   de ayudas.
 * - Convocatorias de 2026 citadas como ejemplo: Ayuntamiento de Madrid
 *   (entidades deportivas, temporada 2025-2026, 2.450.000 euros, inscritas
 *   en el Registro de Entidades Deportivas de la Comunidad de Madrid);
 *   Ayuntamiento de Guadalajara (BDNS 915841, 281.000 euros, exige haber
 *   justificado las subvenciones municipales anteriores); Patronato
 *   Municipal de Deportes de Fuenlabrada (BDNS 891821, inscripción en el
 *   registro municipal con 24 meses de antigüedad); Región de Murcia
 *   (equipaciones y material del deporte base, registro con dos años de
 *   antigüedad); Ayuntamiento de Alicante (escuelas deportivas 2026,
 *   publicada en el BOP el 30/06/2026); Tres Cantos (logotipo del
 *   Ayuntamiento en las equipaciones).
 */
export const subvencionesParaClubes: Guia = {
  slug: "subvenciones-para-clubes-deportivos",
  categoria: "clubes",
  titulo: "Subvenciones para clubes deportivos: dónde buscarlas y cómo pedirlas",
  tituloSeo: "Subvenciones para clubes deportivos: dónde buscarlas y cómo pedirlas",
  descripcion:
    "Qué subvenciones puede pedir un club deportivo, dónde se publican, qué requisitos piden, cómo se presentan y cómo se justifican para no tener que devolverlas.",
  entradilla:
    "Muchos ayuntamientos, diputaciones y comunidades autónomas tienen ayudas para clubes. El problema es enterarse a tiempo y tener los papeles en regla cuando se abre el plazo. Aquí tienes dónde mirar, qué te van a pedir y cómo encaja con el patrocinio.",
  portada: "/guias/subvenciones-para-clubes.webp",
  portadaAlt: "Subvenciones para clubes deportivos: dónde buscarlas, qué piden, cómo se piden y cómo se justifican",
  publicada: "2026-12-27",
  actualizada: "2026-12-27",
  resumen: [
    "Las subvenciones para clubes las convocan sobre todo los ayuntamientos (o su patronato de deportes), las diputaciones y las comunidades autónomas, casi siempre una vez al año.",
    "Todas se publican en la Base de Datos Nacional de Subvenciones (infosubvenciones.es), además del boletín oficial y la web de quien la convoca.",
    "Lo que más se repite: estar inscrito en el registro de entidades deportivas, tener la sede en ese municipio o comunidad y estar al corriente con Hacienda y la Seguridad Social.",
    "Se piden por internet con el certificado digital del club, y después hay que justificar el gasto con facturas. Como regla general, se cobran después de justificar.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "quien-da", antetitulo: "Lo básico", titulo: "Quién da subvenciones a los clubes" },
    {
      tipo: "parrafo",
      texto:
        "Una subvención es dinero público que una administración da para una actividad concreta, sin pedir nada a cambio salvo que la hagas y lo demuestres. Para un club de base, las que más cuentan son tres:",
    },
    {
      tipo: "tarjetas",
      elementos: [
        {
          icono: "🏛️",
          titulo: "Tu ayuntamiento",
          texto: "La más cercana y, muchas veces, la más fácil. Suele ser para la actividad de la temporada, las escuelas deportivas o un torneo.",
        },
        {
          icono: "🗺️",
          titulo: "La diputación",
          texto: "Algunas tienen ayudas para clubes y eventos de los municipios de la provincia.",
        },
        {
          icono: "🏟️",
          titulo: "Tu comunidad autónoma",
          texto: "Para competir en ligas de ámbito estatal, para el deporte base o para material y equipaciones.",
        },
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "Para que te hagas una idea, en 2026 el Ayuntamiento de Madrid convocó **2.450.000 euros** para la actividad y la competición de sus entidades deportivas en la temporada 2025-2026, y el de Guadalajara **281.000 euros** para sus clubes y deportistas. La Región de Murcia sacó una línea solo para **equipaciones y material** de los clubes de deporte base. No todas son tan grandes: lo importante es saber cuáles hay en tu municipio.",
    },
    {
      tipo: "consejo",
      titulo: "Pregunta también a tu federación y a tu ayuntamiento",
      texto:
        "Suelen saber qué convocatorias salen cada año en tu zona y cuándo. Una llamada al principio de temporada te puede ahorrar mucho tiempo.",
    },

    { tipo: "apartado", id: "donde-buscar", antetitulo: "Para enterarte a tiempo", titulo: "Dónde se publican las convocatorias" },
    {
      tipo: "parrafo",
      texto:
        "Todas las convocatorias de cualquier administración española se registran en la **Base de Datos Nacional de Subvenciones** y se publican en [infosubvenciones.es](https://www.infosubvenciones.es/bdnstrans/GE/es/convocatorias), con su número de BDNS ([Ley 38/2003, art. 20](https://www.boe.es/eli/es/l/2003/11/17/38/con)). Es el sitio más completo para buscar: puedes filtrar por palabras como «club deportivo» o «entidades deportivas» y por la administración que convoca.",
    },
    {
      tipo: "lista",
      elementos: [
        "**infosubvenciones.es:** todas las convocatorias, con buscador y alertas.",
        "**El boletín oficial** (de la provincia, de la comunidad o el BOE): ahí sale el extracto que abre el plazo.",
        "**La web o la sede electrónica de tu ayuntamiento** o de su patronato de deportes: suelen tener una página con las bases y los modelos de solicitud.",
        "**[administracion.gob.es](https://administracion.gob.es/pag_Home/ayudas/gestionSuscripciones.html):** te puedes suscribir a avisos de ayudas nuevas por correo, a un boletín quincenal o usar su app.",
      ],
    },
    {
      tipo: "consejo",
      titulo: "Apunta las fechas del año pasado",
      texto:
        "Muchas convocatorias se repiten cada año en fechas parecidas. Busca la del año anterior en infosubvenciones.es y apunta cuándo se abrió: así tendrás los papeles listos antes de que salga. En 2026, por ejemplo, Arganda del Rey la publicó en febrero, Fuenlabrada en marzo y Alicante la de escuelas deportivas a finales de junio.",
    },

    { tipo: "apartado", id: "requisitos", antetitulo: "Antes de pedirla", titulo: "Qué requisitos suelen pedir" },
    {
      tipo: "parrafo",
      texto:
        "Cada convocatoria tiene sus bases, y son las que mandan. Pero hay requisitos que salen en casi todas:",
    },
    {
      tipo: "checklist",
      titulo: "Lo que conviene tener en regla todo el año",
      elementos: [
        "El club, **inscrito en el registro de entidades deportivas** de tu comunidad. Algunas piden antigüedad: Murcia pide dos años de inscripción y Fuenlabrada, 24 meses en el registro municipal.",
        "La **sede social en el municipio** o la comunidad que convoca.",
        "El **NIF del club** y una cuenta bancaria a su nombre.",
        "Estar **al corriente con Hacienda y con la Seguridad Social**: sin eso no se puede ser beneficiario ([Ley 38/2003, art. 13](https://www.boe.es/eli/es/l/2003/11/17/38/con)).",
        "Haber **justificado bien las subvenciones anteriores**. Guadalajara, por ejemplo, lo exige expresamente.",
        "Los **estatutos y la junta directiva actualizados**, porque quien firma tiene que ser el representante del club.",
      ],
    },
    {
      tipo: "error",
      titulo: "Ojo con las obligaciones que vienen con la subvención",
      texto:
        "Algunas convocatorias piden cosas a cambio, como llevar el **logo del ayuntamiento en la equipación** (lo pide, por ejemplo, Tres Cantos). Léelo antes de vender ese espacio a un patrocinador: si no, te puedes quedar sin sitio para cumplir con los dos.",
    },

    { tipo: "apartado", id: "como-pedir", antetitulo: "Paso a paso", titulo: "Cómo se pide una subvención" },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**Lee las bases enteras:** qué se subvenciona, qué gastos valen, cuánto puedes pedir, cómo puntúan y qué hay que presentar.",
        "**Consigue el certificado digital del club.** Un club es una persona jurídica y está obligado a hacer los trámites por internet ([Ley 39/2015, art. 14.2](https://www.boe.es/eli/es/l/2015/10/01/39/con)). Se usa el certificado de representante de persona jurídica, que pide el presidente o quien represente al club.",
        "**Prepara el proyecto y el presupuesto:** qué vais a hacer, para cuántos deportistas, cuánto cuesta y cómo se paga (cuotas, patrocinadores, la propia subvención).",
        "**Reúne los documentos** que pidan: estatutos, inscripción en el registro, certificados de estar al corriente, declaraciones responsables y la cuenta bancaria.",
        "**Preséntala por la sede electrónica** dentro del plazo y guarda el justificante de registro.",
        "**Vigila las notificaciones:** si falta algo, te darán un plazo corto para arreglarlo, y si no contestas se da por desistida.",
      ],
    },
    {
      tipo: "consejo",
      titulo: "Saca el certificado antes de que se abra el plazo",
      texto:
        "Para conseguir el certificado digital del club hay que pedirlo, identificarse y descargarlo, y no siempre sale en el día. Si esperas a la última semana del plazo, puede que no llegues.",
    },

    { tipo: "apartado", id: "justificar", antetitulo: "Después", titulo: "Cómo se justifica y cuándo se cobra" },
    {
      tipo: "parrafo",
      texto:
        "Justificar es demostrar que has hecho la actividad y has pagado los gastos, normalmente con una memoria y las facturas con sus pagos ([Ley 38/2003, art. 30](https://www.boe.es/eli/es/l/2003/11/17/38/con)). Como **regla general, la subvención se paga después de justificar**; solo se adelanta si las bases lo permiten ([art. 34](https://www.boe.es/eli/es/l/2003/11/17/38/con)). Por eso el club tiene que poder adelantar el dinero.",
    },
    {
      tipo: "parrafo",
      texto:
        "Si no justificas, justificas tarde o el dinero no se usa para lo que se dio, la administración puede pedir que lo devuelvas, con intereses ([art. 37](https://www.boe.es/eli/es/l/2003/11/17/38/con)). Y una subvención mal justificada puede dejarte fuera de la siguiente.",
    },
    {
      tipo: "checklist",
      titulo: "Para justificar sin sustos",
      elementos: [
        "Facturas a nombre del club, con su NIF, y pagadas desde la cuenta del club.",
        "Solo gastos de la actividad subvencionada y dentro de las fechas que digan las bases.",
        "Fotos, carteles y listados de la actividad, por si piden la memoria.",
        "El plazo de justificación apuntado en el calendario desde el día que te la conceden.",
      ],
    },

    { tipo: "apartado", id: "y-el-patrocinio", antetitulo: "Subvención y patrocinio", titulo: "Por qué no basta con las subvenciones" },
    {
      tipo: "parrafo",
      texto:
        "Las subvenciones ayudan mucho, pero tienen límites: salen una vez al año, son para gastos concretos, se cobran tarde y nunca se sabe cuánto tocará. Además, la subvención sumada a otros ingresos para lo mismo **no puede superar lo que cuesta la actividad** ([Ley 38/2003, art. 19.3](https://www.boe.es/eli/es/l/2003/11/17/38/con)).",
    },
    {
      tipo: "tabla",
      filas: [
        ["", "Subvención", "Patrocinio"],
        ["Quién la da", "Una administración", "Una empresa"],
        ["Cuándo", "Cuando hay convocatoria, una vez al año", "Cuando lo acordéis, todo el año"],
        ["Para qué", "Solo lo que digan las bases", "Lo que necesite el club"],
        ["A cambio", "Hacer la actividad y justificarla", "Dar visibilidad a la empresa"],
        ["Cobro", "Normalmente después de justificar", "Lo que diga el contrato"],
      ],
      nota: "Lo normal es combinar las dos: la subvención para la base y los patrocinadores para todo lo demás.",
    },
    {
      tipo: "parrafo",
      texto:
        "Cuando pidas una subvención, pon en el presupuesto también lo que aportan tus patrocinadores: demuestra que el club no depende solo del dinero público, y algunas convocatorias exigen que una parte de la actividad la pague el propio club ([art. 19.1](https://www.boe.es/eli/es/l/2003/11/17/38/con)). Si todavía no tienes patrocinadores, empieza por [cómo conseguirlos](/guias/como-conseguir-patrocinadores-para-un-club-deportivo), y si una empresa quiere ayudar sin publicidad, mira la diferencia entre [patrocinio, donación y mecenazgo](/guias/patrocinio-donacion-o-mecenazgo-club-deportivo).",
    },
    {
      tipo: "llamada",
      titulo: "Consigue patrocinadores mientras esperas la convocatoria",
      texto:
        "En ApoyaClub creas la página de tu club con lo que puedes ofrecer a una empresa y su precio, preparas un dossier en minutos y las empresas de tu zona te escriben directamente, sin comisiones. Es el dinero que no depende de un plazo.",
    },
  ],
  preguntas: [
    {
      pregunta: "¿Dónde busco subvenciones para mi club deportivo?",
      respuesta:
        "En infosubvenciones.es (la Base de Datos Nacional de Subvenciones), donde se publican todas las convocatorias de cualquier administración, y en la web o la sede electrónica de tu ayuntamiento, tu diputación y tu comunidad autónoma. También te puedes suscribir a avisos de ayudas nuevas en administracion.gob.es.",
    },
    {
      pregunta: "¿Qué requisitos piden para dar una subvención a un club?",
      respuesta:
        "Depende de cada convocatoria, pero casi siempre: estar inscrito en el registro de entidades deportivas de la comunidad, tener la sede en ese municipio o comunidad, estar al corriente con Hacienda y la Seguridad Social y haber justificado las subvenciones anteriores. Algunas piden una antigüedad mínima en el registro.",
    },
    {
      pregunta: "¿Un club puede presentar la solicitud en papel?",
      respuesta:
        "No. Los clubes son personas jurídicas y la Ley 39/2015 (art. 14.2) les obliga a hacer los trámites con la administración por medios electrónicos. Hace falta el certificado digital de representante del club.",
    },
    {
      pregunta: "¿Cuándo se cobra una subvención?",
      respuesta:
        "Como regla general, después de justificar que se ha hecho la actividad y se han pagado los gastos (Ley 38/2003, art. 34). Solo se adelanta si las bases de la convocatoria lo prevén, así que el club tiene que poder adelantar el dinero.",
    },
    {
      pregunta: "¿Puedo tener una subvención y patrocinadores a la vez?",
      respuesta:
        "Sí, salvo que las bases digan lo contrario. El límite es que la subvención, sumada a otros ingresos para la misma actividad, no supere lo que cuesta (Ley 38/2003, art. 19.3). Revisa también si la subvención te obliga a llevar algún logo en la equipación antes de vender ese espacio.",
    },
  ],
  relacionadas: [
    "como-crear-un-club-deportivo",
    "como-conseguir-patrocinadores-para-un-club-deportivo",
    "patrocinio-donacion-o-mecenazgo-club-deportivo",
    "como-hacer-un-dossier-de-patrocinio-deportivo",
  ],
};
