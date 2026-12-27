import type { Guia } from "@/lib/guias";

/**
 * Cómo crear un club deportivo (Rafael, 27/12/2026).
 *
 * La buscan quienes están montando un club: es el momento de que
 * conozcan ApoyaClub. Cada comunidad autónoma tiene su ley y su registro,
 * así que se explican los pasos comunes y se ponen como ejemplo los de
 * la Comunitat Valenciana, con fuente.
 *
 * Fuentes (abiertas el 27/12/2026):
 * - Generalitat Valenciana, normas para inscribir un club en el Registro
 *   de Entidades Deportivas: no presentar la solicitud hasta tener acta,
 *   estatutos y certificado de la federación; presidente, vicepresidente
 *   y secretario son tres socios fundadores distintos; con la
 *   documentación correcta, resolución en un mes o menos; con errores,
 *   hasta tres meses o más.
 *   https://presidencia.gva.es/documents/161862862/386547889/normas_v.pdf/30fb2c73-a5d1-b79d-f190-76fdb163b245
 * - Federació de Tennis de la C. V., instrucciones de afiliación de un
 *   club (2026): acta de constitución en documento privado o público,
 *   firmada por un mínimo de 3 socios fundadores mayores de edad.
 *   https://www.ftcv.es/wp-content/uploads/2026/02/Instrucciones-afiliacion-club.pdf
 * - Ley 2/2011 del Deporte y la Actividad Física de la C. V. y Decreto
 *   2/2018 de entidades deportivas (citados en el modelo de estatutos de
 *   la FFCV).
 * - Govern de les Illes Balears: la inscripción se pide en los 3 meses
 *   siguientes a la reserva de denominación.
 *   https://www.caib.es/seucaib/es/tramites/tramite/2157063/
 * - Agencia Tributaria: las entidades piden el NIF con el modelo 036
 *   aunque no vayan a tener actividad económica; primero es provisional
 *   y se hace definitivo al aportar el documento de constitución y los
 *   estatutos.
 *   https://sede.agenciatributaria.gob.es/Sede/censos-nif-domicilio-fiscal/solicitar-nif/nif-juridica.html
 * - Real Decreto 849/1993: prestaciones mínimas del seguro obligatorio
 *   deportivo de los deportistas federados.
 *   https://www.boe.es/eli/es/rd/1993/06/04/849/con
 * - Ley Orgánica 8/2021 (LOPIVI): art. 48 (entidades con actividades
 *   deportivas habituales con menores: delegado o delegada de protección)
 *   y art. 57 (certificado de no tener delitos sexuales para quien tenga
 *   contacto habitual con menores, también voluntarios).
 *   https://www.boe.es/buscar/pdf/2021/BOE-A-2021-9347-consolidado.pdf
 */
export const crearUnClubDeportivo: Guia = {
  slug: "como-crear-un-club-deportivo",
  categoria: "clubes",
  titulo: "Cómo crear un club deportivo: pasos, documentos y primeros meses",
  tituloSeo: "Cómo crear un club deportivo: pasos y documentos",
  descripcion:
    "Los pasos para crear un club deportivo en España: socios fundadores, acta, estatutos, registro, NIF, federación, seguro y protección de menores, y cómo financiarlo.",
  entradilla:
    "Montar un club deportivo no es difícil, pero tiene su orden: si presentas los papeles incompletos, el registro te los devuelve y pierdes meses. Aquí tienes los pasos, lo que pide cada uno y lo que conviene dejar preparado desde el principio para que el club tenga dinero.",
  portada: "/guias/crear-un-club-deportivo.webp",
  portadaAlt: "Cómo crear un club deportivo: socios fundadores, acta y estatutos, registro y NIF, y federación",
  publicada: "2026-12-27",
  actualizada: "2026-12-27",
  resumen: [
    "Un club deportivo se crea con un acta de constitución y unos estatutos firmados por los socios fundadores, y se inscribe en el registro de entidades deportivas de tu comunidad autónoma.",
    "Cada comunidad tiene su ley y su registro. En la Comunitat Valenciana, por ejemplo, hacen falta al menos 3 socios fundadores mayores de edad y el certificado de la federación de tu deporte.",
    "Después, el club pide su NIF a Hacienda con el modelo 036, abre una cuenta a su nombre y se afilia a la federación, cuyas licencias llevan el seguro deportivo obligatorio.",
    "Si va a entrenar a menores, la ley obliga a tener un delegado o delegada de protección y a pedir el certificado de delitos sexuales a quien trabaje con ellos.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "antes", antetitulo: "Antes de empezar", titulo: "Lo que tenéis que decidir" },
    {
      tipo: "parrafo",
      texto:
        "Antes de rellenar nada, poneos de acuerdo en cuatro cosas, porque van en todos los documentos y cambiarlas después obliga a repetir trámites:",
    },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "🏷️", titulo: "El nombre", texto: "Exacto y sin abreviaturas. Algunas comunidades piden reservarlo antes." },
        { icono: "🏐", titulo: "El deporte", texto: "La modalidad principal y, si hay, las otras que vais a practicar." },
        { icono: "📍", titulo: "El domicilio", texto: "El domicilio social completo, no un apartado de correos." },
        { icono: "👥", titulo: "La junta", texto: "Quién será presidente, vicepresidente y secretario." },
      ],
    },
    {
      tipo: "consejo",
      titulo: "Mira primero la web de tu comunidad",
      texto:
        "Cada comunidad autónoma tiene su ley del deporte y su registro de entidades deportivas, con sus modelos y sus normas. Busca «registro de entidades deportivas» y el nombre de tu comunidad: casi siempre hay un modelo de acta y de estatutos que te ahorra mucho trabajo. En Baleares, por ejemplo, primero se reserva el nombre y luego hay 3 meses para pedir la inscripción.",
    },

    { tipo: "apartado", id: "pasos", antetitulo: "Paso a paso", titulo: "Los pasos para crear el club" },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**Reunid a los socios fundadores.** En la Comunitat Valenciana tienen que ser al menos 3, mayores de edad, y los cargos de presidente, vicepresidente y secretario los ocupan tres personas distintas.",
        "**Firmad el acta de constitución.** Recoge que queréis crear el club, sus datos y la primera junta directiva. Puede ser un documento privado: no hace falta notario.",
        "**Aprobad los estatutos.** Son las normas del club: fines, socios, órganos, cuotas y qué pasa si se disuelve. Usad el modelo del registro de vuestra comunidad o el de vuestra federación.",
        "**Pedid el certificado a la federación** de vuestro deporte, si vuestra comunidad lo pide. En la valenciana es obligatorio: el registro avisa de que no presentes la solicitud hasta tener el acta, los estatutos y ese certificado.",
        "**Presentad la solicitud en el registro de entidades deportivas.** En la Comunitat Valenciana, si todo está bien, la resolución llega en un mes o menos; con errores, puede irse a tres meses o más.",
        "**Pedid el NIF a Hacienda** con el modelo 036. Todas las entidades lo necesitan, aunque no vayan a tener actividad económica. Primero es provisional y pasa a definitivo cuando aportáis el documento de constitución y los estatutos.",
        "**Abrid una cuenta bancaria a nombre del club** con su NIF, y sacad el certificado digital del club: los trámites con la administración se hacen por internet.",
        "**Afiliaos a la federación y tramitad las licencias.** La licencia federativa lleva el seguro deportivo obligatorio, con unas prestaciones mínimas que fija el [Real Decreto 849/1993](https://www.boe.es/eli/es/rd/1993/06/04/849/con).",
      ],
    },
    {
      tipo: "error",
      titulo: "El error que más tiempo hace perder",
      texto:
        "Presentar la solicitud con un documento que falta o con datos que no coinciden: el nombre escrito distinto en el acta y en los estatutos, una fecha de los estatutos anterior a la del acta o un domicilio incompleto. El registro te lo devuelve para que lo corrijas y el plazo vuelve a empezar.",
    },

    { tipo: "apartado", id: "menores", antetitulo: "Si hay niños", titulo: "Si el club va a tener deportistas menores de edad" },
    {
      tipo: "parrafo",
      texto:
        "Casi todos los clubes de base entrenan a menores, y eso trae dos obligaciones de la [Ley Orgánica 8/2021](https://www.boe.es/buscar/pdf/2021/BOE-A-2021-9347-consolidado.pdf) de protección de la infancia:",
    },
    {
      tipo: "lista",
      elementos: [
        "**Un delegado o delegada de protección** (art. 48): la persona del club a la que pueden acudir los menores y las familias, y que se ocupa de que se cumplan los protocolos.",
        "**El certificado negativo del Registro Central de Delincuentes Sexuales** (art. 57) de todas las personas que tengan contacto habitual con los menores: entrenadores, monitores, delegados y también voluntarios.",
      ],
    },
    {
      tipo: "consejo",
      titulo: "Pregunta a tu federación por su protocolo",
      texto:
        "Muchas federaciones tienen ya un protocolo de protección de menores y un modelo para nombrar al delegado o delegada. Adaptarlo es más fácil que escribirlo de cero.",
    },

    { tipo: "apartado", id: "dinero", antetitulo: "El primer año", titulo: "Cómo financiar un club que empieza" },
    {
      tipo: "parrafo",
      texto:
        "Con el club inscrito, empieza lo difícil: pagar fichas, equipaciones, arbitrajes, desplazamientos e instalaciones. Las tres fuentes de dinero de casi todos los clubes de base son las cuotas de los socios, las subvenciones y los patrocinadores.",
    },
    {
      tipo: "tabla",
      filas: [
        ["", "Cuándo se puede contar con ella", "Qué hay que tener"],
        ["Cuotas", "Desde el primer día", "Las cuotas aprobadas por la asamblea y la cuenta del club"],
        ["Subvenciones", "Cuando sale la convocatoria; algunas piden antigüedad en el registro", "Club inscrito, NIF, estar al corriente con Hacienda y la Seguridad Social"],
        ["Patrocinio", "Desde que tengáis algo que ofrecer", "Una propuesta clara para la empresa y un contrato sencillo"],
      ],
      nota: "Algunas subvenciones piden uno o dos años de inscripción en el registro: cuanto antes inscribáis el club, antes podréis pedirlas.",
    },
    {
      tipo: "parrafo",
      texto:
        "Para las subvenciones, mira [dónde buscarlas y cómo pedirlas](/guias/subvenciones-para-clubes-deportivos). Para el patrocinio, no hace falta esperar a tener años de historia: un comercio de tu barrio puede patrocinar a un club que empieza si le ofreces algo concreto. Tienes [más de 100 ideas de patrocinio](/guias/ideas-de-patrocinio-para-clubes-deportivos) y los pasos para [conseguir los primeros patrocinadores](/guias/como-conseguir-patrocinadores-para-un-club-deportivo).",
    },
    {
      tipo: "checklist",
      titulo: "Cuando el club esté inscrito, comprueba que tienes",
      elementos: [
        "La resolución del registro y los estatutos sellados, guardados en un sitio que encuentre toda la junta.",
        "El NIF del club, definitivo.",
        "La cuenta bancaria a nombre del club.",
        "El certificado digital del club.",
        "La afiliación a la federación y las licencias con su seguro.",
        "Si hay menores: delegado o delegada de protección y los certificados de delitos sexuales de quien trabaje con ellos.",
        "Un calendario con las convocatorias de subvenciones de tu ayuntamiento y tu comunidad.",
      ],
    },
    {
      tipo: "llamada",
      titulo: "Empieza el club con su página para patrocinadores",
      texto:
        "En ApoyaClub creas la página de tu club en 10 minutos, con lo que puedes ofrecer a una empresa y su precio, partiendo de más de 100 ideas. Preparas un dossier a medida de cada empresa y las de tu zona te escriben directamente, sin comisiones. Y hay más herramientas dentro.",
    },
  ],
  preguntas: [
    {
      pregunta: "¿Cuántas personas hacen falta para crear un club deportivo?",
      respuesta:
        "Depende de la comunidad autónoma. En la Comunitat Valenciana, por ejemplo, el acta de constitución tiene que estar firmada por al menos 3 socios fundadores mayores de edad, que ocupan los cargos de presidente, vicepresidente y secretario.",
    },
    {
      pregunta: "¿Hace falta notario para crear un club deportivo?",
      respuesta:
        "No necesariamente. El acta de constitución puede hacerse en documento privado, firmado por los socios fundadores. Lo que sí hay que hacer es inscribir el club en el registro de entidades deportivas de tu comunidad.",
    },
    {
      pregunta: "¿Cuánto se tarda en crear un club deportivo?",
      respuesta:
        "La inscripción depende del registro de cada comunidad. En la Comunitat Valenciana, con la documentación correcta, la resolución suele llegar en un mes o menos; si hay errores, puede tardar tres meses o más.",
    },
    {
      pregunta: "¿Un club deportivo necesita NIF?",
      respuesta:
        "Sí. Todas las entidades tienen que pedirlo a la Agencia Tributaria con el modelo 036, aunque no vayan a tener actividad económica. Sin NIF no se puede abrir una cuenta bancaria ni pedir subvenciones.",
    },
    {
      pregunta: "¿Qué obligaciones tiene un club con deportistas menores?",
      respuesta:
        "La Ley Orgánica 8/2021 obliga a las entidades que hacen actividades deportivas habituales con menores a tener un delegado o delegada de protección, y a pedir el certificado negativo de delitos sexuales a todas las personas con contacto habitual con ellos, también a los voluntarios.",
    },
  ],
  relacionadas: [
    "subvenciones-para-clubes-deportivos",
    "como-conseguir-patrocinadores-para-un-club-deportivo",
    "ideas-de-patrocinio-para-clubes-deportivos",
  ],
};
