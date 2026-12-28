import type { CategoriaDeGuia } from "./tipos";

/**
 * Los idiomas en que hay guías. Las de Brasil (/br) no son traducciones
 * de las de España: están escritas para clubes brasileños, con sus leyes
 * y sus fuentes (Rafael, 27/12/2026). Lo mismo las de Portugal (/pt), en
 * portugués de Portugal y con las leyes portuguesas. Por eso cada idioma
 * tiene su lista y sus slugs.
 */
export type IdiomaDeGuia = "es" | "br" | "pt";

type TextosDeGuias = {
  /** Para `Intl` (fechas) y para `inLanguage` de los datos estructurados. */
  intl: string;
  inLanguage: string;
  categorias: Record<CategoriaDeGuia, string>;
  inicio: string;
  guias: string;
  migas: string;
  autorCargo: string;
  autorBio: string;
  escritoPor: string;
  sobreElAutor: string;
  conoceSuHistoria: string;
  actualizadaEl: string;
  minLectura: (minutos: number) => string;
  enResumen: string;
  enEstaGuia: string;
  dudas: string;
  preguntasFrecuentes: string;
  sigueLeyendo: string;
  leerLaGuia: string;
  ampliarImagen: string;
  cerrarImagen: string;
  deslizaImagen: string;
  /** Llamadas: para clubes (con o sin campaña de meses gratis) y para empresas. */
  club: {
    lateralTitulo: string;
    lateralTexto: string;
    lateralBoton: (campana: boolean) => string;
    finalAntetitulo: string;
    finalTitulo: string;
    finalTexto: (campana: boolean) => string;
    finalBoton: (campana: boolean) => string;
    etiquetaLlamada: (campana: boolean) => string;
    botonLlamada: string;
  };
  empresa: {
    lateralTitulo: string;
    lateralTexto: string;
    lateralBoton: string;
    finalAntetitulo: string;
    finalTitulo: string;
    finalTexto: string;
    finalBoton: string;
    etiquetaLlamada: string;
    botonLlamada: string;
  };
  indice: {
    metaTitulo: string;
    metaDescripcion: string;
    etiqueta: string;
    tituloAntes: string;
    tituloResaltado: string;
    entradilla: string;
    temas: string;
    todas: string;
    nGuias: (n: number) => string;
    sinGuias: string;
    verTodas: string;
    proximamente: string;
    proximamenteTexto: string;
    finalTitulo: string;
    finalTexto: string;
    finalBoton: (campana: boolean) => string;
  };
};

export const TEXTOS_GUIAS: Record<IdiomaDeGuia, TextosDeGuias> = {
  es: {
    intl: "es-ES",
    inLanguage: "es",
    categorias: { clubes: "Para clubes", empresas: "Para empresas", ideas: "Ideas de patrocinio" },
    inicio: "Inicio",
    guias: "Guías",
    migas: "Migas de pan",
    autorCargo: "Fisioterapeuta deportivo y fundador de ApoyaClub",
    autorBio:
      "Fisioterapeuta deportivo con más de diez años en el deporte de base: Real Federación Española de Balonmano, Club Balonmano Benidorm, Club Balonmano Guadalajara y Club Rugby Alcalá. Ha visto de cerca lo que cuesta a los clubes encontrar patrocinadores, y por eso creó ApoyaClub.",
    escritoPor: "Escrito por",
    sobreElAutor: "Sobre el autor",
    conoceSuHistoria: "Conoce su historia →",
    actualizadaEl: "Actualizada el",
    minLectura: (m) => `${m} min de lectura`,
    enResumen: "En resumen",
    enEstaGuia: "En esta guía",
    dudas: "Dudas",
    preguntasFrecuentes: "Preguntas frecuentes",
    sigueLeyendo: "Sigue leyendo",
    leerLaGuia: "Leer la guía →",
    ampliarImagen: "Ampliar imagen",
    cerrarImagen: "Cerrar imagen",
    deslizaImagen: "Desliza para ver toda la imagen",
    club: {
      lateralTitulo: "Consigue tus patrocinadores con ApoyaClub",
      lateralTexto: "Página del club, más de 100 ideas, un dossier para cada empresa y el seguimiento de cada patrocinador.",
      lateralBoton: (c) => (c ? "6 meses gratis →" : "Prueba 1 mes gratis →"),
      finalAntetitulo: "Para clubes deportivos",
      finalTitulo: "Pon en práctica esta guía con ApoyaClub",
      finalTexto: (c) =>
        "Crea la página de tu club, elige tus oportunidades de patrocinio, prepara un dossier para cada empresa y lleva el seguimiento de tus patrocinadores." +
        (c ? " Los primeros clubes tienen 6 meses gratis." : " El primer mes es gratis."),
      finalBoton: (c) => (c ? "Quiero mis 6 meses gratis" : "Empieza tu mes gratis"),
      etiquetaLlamada: (c) => (c ? "ApoyaClub · 6 meses gratis" : "ApoyaClub · 1 mes gratis"),
      botonLlamada: "Empieza gratis →",
    },
    empresa: {
      lateralTitulo: "Encuentra clubes para patrocinar",
      lateralTexto: "Busca clubes de tu zona por deporte, mira lo que ofrecen y escríbeles. Gratis y sin registrarte.",
      lateralBoton: "Buscar clubes →",
      finalAntetitulo: "Para empresas",
      finalTitulo: "Encuentra el club de tu zona",
      finalTexto:
        "En ApoyaClub los clubes enseñan qué ofrecen y a qué precio. Buscar es gratis, no hace falta crear una cuenta y escribes directamente al club.",
      finalBoton: "Buscar clubes",
      etiquetaLlamada: "ApoyaClub · Gratis para empresas",
      botonLlamada: "Buscar clubes →",
    },
    indice: {
      metaTitulo: "Guías de patrocinio deportivo para clubes y empresas | ApoyaClub",
      metaDescripcion:
        "Guías prácticas para conseguir patrocinadores para tu club deportivo y para que las empresas patrocinen al club de su zona: pasos, ejemplos, ideas y errores que evitar.",
      etiqueta: "Guías de ApoyaClub",
      tituloAntes: "Patrocinio deportivo, explicado",
      tituloResaltado: "paso a paso",
      entradilla:
        "Guías prácticas para que los clubes consigan y cuiden a sus patrocinadores, y para que las empresas descubran lo que el club de su zona puede hacer por ellas. Con ejemplos reales y sin rodeos.",
      temas: "Temas de las guías",
      todas: "Todas las guías",
      nGuias: (n) => (n === 1 ? "1 guía" : `${n} guías`),
      sinGuias: "Estamos preparando las primeras guías de este tema. Abajo tienes las que vienen.",
      verTodas: "Ver todas las guías",
      proximamente: "Próximamente",
      proximamenteTexto: "Publicamos una guía nueva cada semana.",
      finalTitulo: "¿Llevas un club deportivo?",
      finalTexto:
        "ApoyaClub te ayuda a poner en práctica estas guías: página del club, oportunidades de patrocinio, un dossier para cada empresa y el seguimiento de cada patrocinador.",
      finalBoton: (c) => (c ? "Empieza con 6 meses gratis" : "Empieza con un mes gratis"),
    },
  },
  br: {
    intl: "pt-BR",
    inLanguage: "pt-BR",
    categorias: { clubes: "Para clubes", empresas: "Para empresas", ideas: "Ideias de patrocínio" },
    inicio: "Início",
    guias: "Guias",
    migas: "Navegação",
    autorCargo: "Fisioterapeuta esportivo e fundador da ApoyaClub",
    autorBio:
      "Fisioterapeuta esportivo com mais de dez anos no esporte de base na Espanha: Real Federação Espanhola de Handebol, Club Balonmano Benidorm, Club Balonmano Guadalajara e Club Rugby Alcalá. Viu de perto o quanto custa aos clubes encontrar patrocinadores, e por isso criou a ApoyaClub.",
    escritoPor: "Escrito por",
    sobreElAutor: "Sobre o autor",
    conoceSuHistoria: "Conheça a história →",
    actualizadaEl: "Atualizado em",
    minLectura: (m) => `${m} min de leitura`,
    enResumen: "Em resumo",
    enEstaGuia: "Neste guia",
    dudas: "Dúvidas",
    preguntasFrecuentes: "Perguntas frequentes",
    sigueLeyendo: "Continue lendo",
    leerLaGuia: "Ler o guia →",
    ampliarImagen: "Ampliar imagem",
    cerrarImagen: "Fechar imagem",
    deslizaImagen: "Deslize para ver a imagem inteira",
    club: {
      lateralTitulo: "Consiga seus patrocinadores com a ApoyaClub",
      lateralTexto: "Página do clube, mais de 100 ideias, um dossiê para cada empresa e o acompanhamento de cada patrocinador.",
      lateralBoton: (c) => (c ? "6 meses grátis →" : "Teste 1 mês grátis →"),
      finalAntetitulo: "Para clubes esportivos",
      finalTitulo: "Coloque este guia em prática com a ApoyaClub",
      finalTexto: (c) =>
        "Crie a página do seu clube, escolha as suas oportunidades de patrocínio, prepare um dossiê para cada empresa e acompanhe os seus patrocinadores." +
        (c ? " Os primeiros clubes têm 6 meses grátis." : " O primeiro mês é grátis."),
      finalBoton: (c) => (c ? "Quero os meus 6 meses grátis" : "Comece o seu mês grátis"),
      etiquetaLlamada: (c) => (c ? "ApoyaClub · 6 meses grátis" : "ApoyaClub · 1 mês grátis"),
      botonLlamada: "Comece grátis →",
    },
    empresa: {
      lateralTitulo: "Encontre clubes para patrocinar",
      lateralTexto: "Busque clubes da sua região por esporte, veja o que oferecem e fale com eles. Grátis e sem cadastro.",
      lateralBoton: "Buscar clubes →",
      finalAntetitulo: "Para empresas",
      finalTitulo: "Encontre o clube da sua região",
      finalTexto:
        "Na ApoyaClub os clubes mostram o que oferecem e por quanto. Buscar é grátis, não precisa criar conta e você fala direto com o clube.",
      finalBoton: "Buscar clubes",
      etiquetaLlamada: "ApoyaClub · Grátis para empresas",
      botonLlamada: "Buscar clubes →",
    },
    indice: {
      metaTitulo: "Guias de patrocínio esportivo para clubes e empresas | ApoyaClub",
      metaDescripcion:
        "Guias práticos para conseguir patrocínio para o seu clube esportivo e para que as empresas patrocinem o clube da sua região: passos, exemplos, ideias e leis.",
      etiqueta: "Guias da ApoyaClub",
      tituloAntes: "Patrocínio esportivo, explicado",
      tituloResaltado: "passo a passo",
      entradilla:
        "Guias práticos para que os clubes consigam e cuidem dos seus patrocinadores, e para que as empresas descubram o que o clube da sua região pode fazer por elas. Com exemplos reais e sem enrolação.",
      temas: "Temas dos guias",
      todas: "Todos os guias",
      nGuias: (n) => (n === 1 ? "1 guia" : `${n} guias`),
      sinGuias: "Estamos preparando os primeiros guias deste tema.",
      verTodas: "Ver todos os guias",
      proximamente: "Em breve",
      proximamenteTexto: "Publicamos guias novos com frequência.",
      finalTitulo: "Você cuida de um clube esportivo?",
      finalTexto:
        "A ApoyaClub ajuda você a colocar estes guias em prática: página do clube, oportunidades de patrocínio, um dossiê para cada empresa e o acompanhamento de cada patrocinador.",
      finalBoton: (c) => (c ? "Comece com 6 meses grátis" : "Comece com um mês grátis"),
    },
  },
  pt: {
    intl: "pt-PT",
    inLanguage: "pt-PT",
    categorias: { clubes: "Para clubes", empresas: "Para empresas", ideas: "Ideias de patrocínio" },
    inicio: "Início",
    guias: "Guias",
    migas: "Navegação",
    autorCargo: "Fisioterapeuta desportivo e fundador da ApoyaClub",
    autorBio:
      "Fisioterapeuta desportivo com mais de dez anos no desporto de formação em Espanha: Real Federação Espanhola de Andebol, Club Balonmano Benidorm, Club Balonmano Guadalajara e Club Rugby Alcalá. Viu de perto o quanto custa aos clubes encontrar patrocinadores, e por isso criou a ApoyaClub.",
    escritoPor: "Escrito por",
    sobreElAutor: "Sobre o autor",
    conoceSuHistoria: "Conheça a história →",
    actualizadaEl: "Atualizado a",
    minLectura: (m) => `${m} min de leitura`,
    enResumen: "Em resumo",
    enEstaGuia: "Neste guia",
    dudas: "Dúvidas",
    preguntasFrecuentes: "Perguntas frequentes",
    sigueLeyendo: "Continue a ler",
    leerLaGuia: "Ler o guia →",
    ampliarImagen: "Ampliar imagem",
    cerrarImagen: "Fechar imagem",
    deslizaImagen: "Deslize para ver a imagem toda",
    club: {
      lateralTitulo: "Consiga os seus patrocinadores com a ApoyaClub",
      lateralTexto: "Página do clube, mais de 100 ideias, um dossier para cada empresa e o acompanhamento de cada patrocinador.",
      lateralBoton: (c) => (c ? "6 meses grátis →" : "Experimente 1 mês grátis →"),
      finalAntetitulo: "Para clubes desportivos",
      finalTitulo: "Ponha este guia em prática com a ApoyaClub",
      finalTexto: (c) =>
        "Crie a página do seu clube, escolha as suas oportunidades de patrocínio, prepare um dossier para cada empresa e acompanhe os seus patrocinadores." +
        (c ? " Os primeiros clubes têm 6 meses grátis." : " O primeiro mês é grátis."),
      finalBoton: (c) => (c ? "Quero os meus 6 meses grátis" : "Comece o seu mês grátis"),
      etiquetaLlamada: (c) => (c ? "ApoyaClub · 6 meses grátis" : "ApoyaClub · 1 mês grátis"),
      botonLlamada: "Comece grátis →",
    },
    empresa: {
      lateralTitulo: "Encontre clubes para patrocinar",
      lateralTexto: "Procure clubes da sua zona por modalidade, veja o que oferecem e escreva-lhes. Grátis e sem registo.",
      lateralBoton: "Procurar clubes →",
      finalAntetitulo: "Para empresas",
      finalTitulo: "Encontre o clube da sua zona",
      finalTexto:
        "Na ApoyaClub os clubes mostram o que oferecem e a que preço. Procurar é grátis, não precisa de criar conta e escreve diretamente ao clube.",
      finalBoton: "Procurar clubes",
      etiquetaLlamada: "ApoyaClub · Grátis para empresas",
      botonLlamada: "Procurar clubes →",
    },
    indice: {
      metaTitulo: "Guias de patrocínio desportivo para clubes e empresas | ApoyaClub",
      metaDescripcion:
        "Guias práticos para conseguir patrocinadores para o seu clube desportivo e para que as empresas patrocinem o clube da sua zona: passos, exemplos, ideias e leis.",
      etiqueta: "Guias da ApoyaClub",
      tituloAntes: "Patrocínio desportivo, explicado",
      tituloResaltado: "passo a passo",
      entradilla:
        "Guias práticos para que os clubes consigam e cuidem dos seus patrocinadores, e para que as empresas descubram o que o clube da sua zona pode fazer por elas. Com exemplos reais e sem rodeios.",
      temas: "Temas dos guias",
      todas: "Todos os guias",
      nGuias: (n) => (n === 1 ? "1 guia" : `${n} guias`),
      sinGuias: "Estamos a preparar os primeiros guias deste tema.",
      verTodas: "Ver todos os guias",
      proximamente: "Em breve",
      proximamenteTexto: "Publicamos guias novos com frequência.",
      finalTitulo: "Gere um clube desportivo?",
      finalTexto:
        "A ApoyaClub ajuda-o a pôr estes guias em prática: página do clube, oportunidades de patrocínio, um dossier para cada empresa e o acompanhamento de cada patrocinador.",
      finalBoton: (c) => (c ? "Comece com 6 meses grátis" : "Comece com um mês grátis"),
    },
  },
};
