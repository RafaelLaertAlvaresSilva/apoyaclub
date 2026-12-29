import type { Guia } from "@/lib/guias/tipos";

/**
 * Cuánto cobrar por un patrocinio (Rafael, 20/12/2026).
 *
 * Sin tarifas de mercado: no hay ninguna fuente fiable de «lo que se
 * paga» en el deporte base, y depende de cada zona. La guía enseña a
 * calcular el precio con los números del propio club. Las cifras del
 * ejemplo están marcadas como inventadas y van en «euros», no con el
 * símbolo, para que la prueba de las guías no las confunda con precios.
 *
 * Canarias, Ceuta y Melilla (20/12/2026): allí no se aplica el IVA
 *   sino el IGIC (tipo general del 7 %, TaxDown e Infoautónomos) y el
 *   IPSI. La nota remite al gestor para los casos entre territorios.
 * Lo del IVA remite a las guías del contrato y de ventajas fiscales,
 * donde están las fuentes (consulta V1342-25 de la DGT).
 */
export const cuantoCobrarPatrocinio: Guia = {
  slug: "cuanto-cobrar-por-un-patrocinio-deportivo",
  categoria: "clubes",
  titulo: "Cuánto cobrar por un patrocinio: cómo poner precio a lo que ofrece tu club",
  tituloSeo: "Cuánto cobrar por un patrocinio deportivo: cómo calcularlo",
  descripcion:
    "Cómo poner precio a un patrocinio deportivo con los números de tu club: lo que te cuesta, cuánta gente lo ve y cuánto puede ganar la empresa. Con ejemplo.",
  entradilla:
    "«¿Y cuánto pedimos?» es la pregunta que más frena a un club. Si pides poco, la empresa no lo valora; si pides mucho sin explicarlo, no contesta. No hay una tarifa oficial, pero sí una forma de calcular un precio que puedas defender con tus números.",
  portada: "/guias/cuanto-cobrar-patrocinio.webp",
  portadaAlt: "Resumen de la guía: el método de las tres preguntas, el ejemplo de una lona, los tamaños de patrocinio, los detalles que cambian el precio y los errores típicos",
  publicada: "2026-12-20",
  actualizada: "2026-12-30",
  resumen: [
    "No hay una tarifa oficial: el precio depende de tu club, de tu zona y de lo que ofreces. Lo que sí puedes es calcularlo con tus números.",
    "Empieza por lo que te cuesta a ti (camisetas, lona, impresión) y súmale lo que necesitas cubrir. Ese es tu precio mínimo.",
    "Después piensa en cuánta gente lo ve y en qué gana la empresa. Eso es lo que justifica el precio cuando se lo explicas.",
    "Pon precio a cada propuesta, de varios tamaños, y aclara siempre si lleva el IVA incluido o no.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "no-hay-tarifa", antetitulo: "Antes de nada", titulo: "No hay una tarifa oficial (y es buena noticia)" },
    {
      tipo: "parrafo",
      texto:
        "No existe una tabla de precios del patrocinio en el deporte base. Un logo en la camiseta no vale lo mismo en un club con 300 familias que en uno con 40, ni en una ciudad grande que en un pueblo. Por eso desconfía de quien te dé «el precio de una lona» sin conocer tu club.",
    },
    {
      tipo: "parrafo",
      texto:
        "La buena noticia es que eso te deja poner el precio tú, siempre que sepas explicarlo. **Un precio con un porqué convence más que uno bajo sin explicación.**",
    },

    { tipo: "apartado", id: "tres-preguntas", antetitulo: "El método", titulo: "Tres preguntas para calcular el precio" },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**¿Cuánto te cuesta a ti?** Imprimir el logo en las camisetas, hacer la lona, el trofeo del torneo. Por debajo de esto, el club pierde dinero.",
        "**¿Cuánta gente lo ve?** Las personas que van a los partidos, los seguidores en redes, las familias del club. Esto es lo que compra la empresa.",
        "**¿Qué gana la empresa?** Clientes nuevos, que la conozcan en su zona, una imagen de empresa que apoya el deporte. Esto es lo que hace que diga que sí.",
      ],
    },
    {
      tipo: "subtitulo",
      titulo: "1. Lo que te cuesta: tu precio mínimo",
    },
    {
      tipo: "parrafo",
      texto:
        "Pide presupuesto de lo que necesitas para cumplir: la impresión del logo, la lona, los dorsales, el material del torneo. Súmale un margen para lo que el club quiere cubrir con el patrocinio (desplazamientos, arbitrajes, material). **Ese es el mínimo por debajo del cual no conviene bajar.**",
    },
    {
      tipo: "subtitulo",
      titulo: "2. Cuánta gente lo ve",
    },
    {
      tipo: "parrafo",
      texto:
        "Haz la cuenta con datos que puedas defender. Para una lona: cuánta gente va de media a cada partido por el número de partidos en casa de la temporada. Para las redes: cuántas publicaciones con el logo y cuántos seguidores tenéis. Para la camiseta: todos los partidos, más las fotos que se publican de cada uno.",
    },
    {
      tipo: "consejo",
      titulo: "Usa solo números reales",
      texto:
        "Si no sabes cuánta gente va a los partidos, cuéntala dos o tres jornadas. Un número inventado se nota y te quita credibilidad justo cuando más la necesitas: al negociar.",
    },
    {
      tipo: "subtitulo",
      titulo: "3. Qué gana la empresa",
    },
    {
      tipo: "parrafo",
      texto:
        "Es lo que de verdad le importa a la empresa. Si ofreces un descuento para las familias del club, la empresa puede contar cuántos clientes le llegan. En la [página para empresas](/para-empresas#calculadora) hay una calculadora con la que la empresa ve cuántas compras necesita para recuperar lo que paga. Enséñasela.",
    },

    { tipo: "apartado", id: "ejemplo", antetitulo: "Con números", titulo: "Un ejemplo paso a paso" },
    {
      tipo: "ejemplo",
      titulo: "Lona en el campo del Club Deportivo Las Palmeras (números inventados)",
      lineas: [
        "Lo que cuesta: la lona, 120 euros (presupuesto de la imprenta).",
        "Lo que el club quiere cubrir con ella: el material de la cantera, unos 300 euros.",
        "Precio mínimo: 420 euros por temporada.",
        "",
        "Quién la ve: unas 150 personas por partido × 12 partidos en casa = unas 1.800 veces al año, más las fotos de cada partido en redes.",
        "Qué gana la empresa: un 10 % de descuento para las familias del club, para contar cuántos clientes llegan.",
        "",
        "Propuesta: 450 euros por temporada (más IVA), con la lona, una mención al mes en redes y el descuento para familias.",
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "Fíjate en que la propuesta no dice solo «una lona por 450 euros». Dice qué recibe la empresa, cuánta gente lo verá y cómo puede comprobar que le compensa. Eso es lo que hace que un precio parezca razonable.",
    },

    { tipo: "apartado", id: "tamanos", antetitulo: "Para todas las empresas", titulo: "Varios tamaños, varios precios" },
    {
      tipo: "parrafo",
      texto:
        "No todas las empresas pueden pagar lo mismo. Si solo tienes una propuesta grande, pierdes a la panadería; si solo tienes pequeñas, dejas dinero en la mesa con la empresa grande de la zona. Lo mejor es tener **de tres a cinco propuestas de tamaños distintos**.",
    },
    {
      tipo: "tabla",
      filas: [
        ["Tamaño", "Qué puede incluir", "Para quién"],
        ["Pequeño", "Mención en redes, el logo en la web del club, un sorteo en el descanso", "El comercio que quiere probar"],
        ["Mediano", "Lona en el campo, logo en la equipación de un equipo de cantera", "La pyme de la zona"],
        ["Grande", "Logo en el pecho del primer equipo, nombre de un torneo", "La empresa que quiere ser «la del club»"],
        ["En especie", "Material, transporte, fisioterapia o imprenta a cambio de visibilidad", "La empresa que prefiere dar lo que hace"],
      ],
      nota: "Tienes cincuenta ideas, de todos los tamaños, en la guía de ideas de patrocinio.",
    },
    {
      tipo: "parrafo",
      texto:
        "Para repartirlo en números, usa la [calculadora de patrocinio](/calculadora-patrocinio): pones cuánto cuesta la temporada y lo que ya tienes, y reparte lo que falta entre un patrocinador principal, varios oficiales y colaboradores, con precios redondeados.",
    },

    { tipo: "apartado", id: "detalles", antetitulo: "Que no se te olvide", titulo: "Detalles que cambian el precio" },
    {
      tipo: "lista",
      elementos: [
        "**El IVA.** El patrocinio publicitario lleva IVA. Di siempre si tu precio lo incluye o si se suma después; lo explicamos en la [guía del contrato](/guias/contrato-de-patrocinio-deportivo).",
        "**La duración.** Pon el precio por temporada, no «por año», y di qué meses cubre.",
        "**Varias temporadas.** Puedes ofrecer un precio algo mejor a quien firme dos temporadas: al club le da tranquilidad.",
        "**Lo en especie también tiene precio.** Si una empresa te da el autobús, apunta cuánto te costaría pagarlo: así sabes qué le das a cambio.",
      ],
    },
    {
      tipo: "consejo",
      titulo: "En Canarias, Ceuta y Melilla no hay IVA",
      texto:
        "Allí se aplica otro impuesto: en Canarias, el IGIC (su tipo general es del 7 %); en Ceuta y Melilla, el IPSI. Si el club y la empresa están en territorios distintos, por ejemplo uno en Canarias y otro en la península, pregunta a tu gestor cómo hay que facturarlo.",
    },
    {
      tipo: "error",
      titulo: "Los errores que más se repiten",
      texto:
        "Pedir «lo que quieras aportar» (la empresa no sabe qué hacer y acaba dando poco o nada), poner el mismo precio a todo, bajar el precio a la primera en vez de quitar algo de lo que se ofrece, y no decir qué recibe la empresa a cambio.",
    },
    {
      tipo: "consejo",
      titulo: "Si te dicen que es caro, no bajes el precio: cambia la propuesta",
      texto:
        "Ofrece una versión más pequeña (menos publicaciones, un equipo de cantera en vez del primero) por menos dinero. Así el precio de cada cosa sigue siendo el mismo y la próxima empresa no te pedirá la rebaja.",
    },
    {
      tipo: "llamada",
      titulo: "Tus propuestas con precio, listas para enseñar",
      texto:
        "En ApoyaClub creas cada oportunidad de patrocinio con su precio, lo que recibe la empresa y su duración, eliges entre más de cien ideas y las enseñas en la página del club y en un dossier para cada empresa.",
    },
    {
      tipo: "checklist",
      titulo: "Antes de enviar tus precios",
      elementos: [
        "Sé cuánto me cuesta cumplir cada propuesta.",
        "Los números de público y seguidores son reales.",
        "Tengo propuestas de varios tamaños.",
        "Cada propuesta dice qué recibe la empresa, cuántas veces y hasta cuándo.",
        "Digo si el precio lleva el IVA incluido.",
        "El precio es por temporada y dice qué meses cubre.",
      ],
    },
  ],
  preguntas: [
    {
      pregunta: "¿Cuánto se cobra por un patrocinio deportivo?",
      respuesta:
        "No hay una tarifa oficial en el deporte base: depende del club, de la zona y de lo que se ofrece. Lo recomendable es calcularlo con tres datos: lo que le cuesta al club cumplir, cuánta gente verá la marca y qué gana la empresa.",
    },
    {
      pregunta: "¿Cuánto cobrar por poner un logo en la camiseta?",
      respuesta:
        "Suma lo que cuesta imprimirlo y lo que el club quiere cubrir, y piensa en cuánta gente lo verá: partidos, fotos y redes de toda la temporada. El pecho del primer equipo es lo más visible y suele ser la propuesta más cara del club.",
    },
    {
      pregunta: "¿El precio del patrocinio lleva IVA?",
      respuesta:
        "El patrocinio publicitario lleva IVA y el club tiene que hacer factura. Por eso conviene decir siempre si el precio lo incluye o si se suma después. Confírmalo con tu gestor.",
    },
    {
      pregunta: "¿Qué hago si la empresa dice que es muy caro?",
      respuesta:
        "En vez de bajar el precio, ofrécele una propuesta más pequeña por menos dinero. Así mantienes el valor de lo que ofreces y la empresa puede empezar con algo que le encaje.",
    },
    {
      pregunta: "¿Es mejor pedir una cantidad o dejar que la empresa decida?",
      respuesta:
        "Pide siempre una cantidad concreta con lo que incluye. «Lo que quieras aportar» deja a la empresa sin saber qué hacer, y casi siempre acaba en una aportación pequeña o en ninguna.",
    },
  ],
  relacionadas: [
    "ideas-de-patrocinio-para-clubes-deportivos",
    "como-hacer-un-dossier-de-patrocinio-deportivo",
    "contrato-de-patrocinio-deportivo",
  ],
};
