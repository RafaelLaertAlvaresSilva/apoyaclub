import type { Guia } from "@/lib/guias/tipos";

/**
 * Guia para empresas: responsabilidade social com o desporto de
 * formação (Rafael, 1/1/2027). Adaptada da de Espanha, não traduzida.
 *
 * Fontes (1/1/2027): OMS/OPAS 9/11/2026 (um em cada quatro adolescentes
 * sem nenhum dia com 60 minutos; só 14% os sete dias), ficha da OMS
 * Europa (raparigas 84,7% vs rapazes 77,6% abaixo do mínimo), Fundação
 * FC Barcelona (UNICEF na camisola desde 2006 e 1,5 milhões de euros por
 * ano). O mecenato (130%, 140% plurianual) sai da guia de mecenato
 * desportivo, onde está com as suas fontes.
 */
export const rscDesportoDeFormacaoPt: Guia = {
  slug: "responsabilidade-social-desporto-de-formacao",
  categoria: "empresas",
  titulo: "Responsabilidade social e desporto de formação: como apoiar um clube da sua zona a sério",
  tituloSeo: "Responsabilidade social e desporto de formação: guia para empresas",
  descripcion:
    "Como fazer responsabilidade social com o desporto de formação: que projetos apoiar, patrocínio ou mecenato, e como medir e contar sem parecer só marketing.",
  entradilla:
    "Muitas empresas querem fazer algo pela sua zona e não sabem por onde começar. O clube de desporto de formação ao lado é uma das opções mais próximas: miúdos e miúdas a mexer-se, famílias do bairro e um projeto que se vê todas as semanas. Esta guia explica que projetos fazem sentido, como o pôr em prática e como o contar sem parecer só publicidade.",
  portada: "/guias/pt/responsabilidade-social-desporto.webp",
  portadaAlt:
    "Capa da guia «Responsabilidade social e desporto de formação» com projetos que uma empresa pode apoiar: bolsas, equipa feminina, desporto inclusivo e hábitos saudáveis",
  publicada: "2027-01-01",
  actualizada: "2027-01-01",
  resumen: [
    "O desporto de formação encaixa na responsabilidade social: é próximo, vê-se e faz falta, porque a maioria dos adolescentes mexe-se menos do que o recomendado.",
    "Funciona melhor um projeto concreto (bolsas, uma equipa feminina, desporto inclusivo) do que um logótipo solto.",
    "Pode ser patrocínio, com visibilidade em troca, ou mecenato, sem contrapartidas comerciais: cada um é tratado de forma diferente.",
    "Combine números simples desde o início (quantas crianças, quantas bolsas, quantas horas) para o poder contar com dados.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "porque", antetitulo: "O porquê", titulo: "Porque é que o desporto de formação encaixa" },
    {
      tipo: "parrafo",
      texto:
        "A responsabilidade social é o que uma empresa faz pela sua envolvente para lá de vender. O desporto de formação tem algo difícil de encontrar: **é próximo, vê-se e chega a famílias de todo o tipo**. E faz falta. Segundo as estimativas da OMS publicadas em novembro de 2026, **um em cada quatro adolescentes dos 11 aos 17 anos não fez pelo menos 60 minutos de atividade física em nenhum dia da semana anterior**, e só 14% o fizeram nos sete dias ([OPAS/OMS](https://www.paho.org/pt/noticias/9-11-2026-um-em-cada-quatro-adolescentes-em-todo-mundo-relatou-nao-ter-tido-nenhum-dia)).",
    },
    {
      tipo: "parrafo",
      texto:
        "E as raparigas mexem-se menos do que os rapazes: nas estimativas anteriores da OMS, não chegavam ao mínimo recomendado 84,7% delas contra 77,6% deles ([OMS Europa](https://www.who.int/europe/news-room/fact-sheets/item/physical-activity)). Um clube que treina três tardes por semana é precisamente o contrário.",
    },
    {
      tipo: "consejo",
      titulo: "Sabia que…?",
      texto:
        "Em 2006 o FC Barcelona pôs o logótipo da UNICEF na camisola e, em vez de cobrar, comprometeu-se a doar 1,5 milhões de euros por ano aos seus projetos ([Fundação FC Barcelona](https://foundation.fcbarcelona.com/en/card/3991648)). O mundo ao contrário: o clube pagava para levar o logótipo. Não é preciso chegar a tanto, mas diz muito do valor de juntar uma marca a uma causa.",
    },
    { tipo: "apartado", id: "projetos", antetitulo: "Ideias concretas", titulo: "Que projetos pode apoiar" },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "🎟️", titulo: "Bolsas para famílias", texto: "Pagar a quota das crianças cujas famílias não podem. É das coisas mais agradecidas e mede-se facilmente." },
        { icono: "⚽", titulo: "A equipa feminina", texto: "Ajudar a que haja equipa de raparigas ou a que não desapareça: inscrições, material, viagens." },
        { icono: "♿", titulo: "Desporto inclusivo", texto: "Um grupo de desporto adaptado ou a integração de jovens com deficiência nas equipas." },
        { icono: "🍎", titulo: "Hábitos saudáveis", texto: "Palestras de alimentação ou prevenção de lesões para as famílias." },
        { icono: "🤝", titulo: "Voluntariado", texto: "A sua equipa a ajudar num torneio ou num dia do clube. Junta a empresa ao bairro." },
        { icono: "🏫", titulo: "Desporto na escola", texto: "O clube a levar atividades a uma escola ou a um bairro sem oferta desportiva." },
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "Muitos clubes já fazem ação social por conta própria: visitas a associações, campanhas de recolha, dias com escolas. **Pergunte o que já fazem**: apoiar algo que funciona costuma dar mais resultado do que inventar um projeto de raiz.",
    },
    { tipo: "apartado", id: "patrocinio-ou-mecenato", antetitulo: "A forma", titulo: "Patrocínio ou mecenato?" },
    {
      tipo: "tabla",
      filas: [
        ["", "Patrocínio", "Mecenato"],
        ["O que recebe", "Visibilidade: a sua marca na camisola, nas redes, no torneio", "Nenhuma contrapartida comercial"],
        ["Quando encaixa", "Quer ser associado ao projeto", "Quer ajudar sem fazer publicidade"],
        ["Impostos", "Depende de como o clube está constituído: confirme o IVA e o documento", "Se o clube cumprir os requisitos, o donativo conta como gasto a 130% (140% com contrato plurianual)"],
      ],
      nota: "São duas coisas diferentes para as Finanças. A guia de [mecenato desportivo](/guias/mecenato-desportivo-donativos-clubes) explica os requisitos e os limites. Confirme com o seu contabilista.",
    },
    { tipo: "apartado", id: "medir", antetitulo: "Com dados", titulo: "Como medir e contar" },
    {
      tipo: "parrafo",
      texto:
        "A responsabilidade social que não se pode contar com dados fica-se por uma fotografia. Combine com o clube, desde o início, **três ou quatro números simples** e peça-lhos no fim da época.",
    },
    {
      tipo: "tabla",
      filas: [
        ["Projeto", "O que medir"],
        ["Bolsas", "Quantas crianças jogaram graças a elas e durante quantas épocas"],
        ["Equipa feminina", "Quantas raparigas estão inscritas e quantas havia antes"],
        ["Desporto inclusivo", "Quantos participantes e quantas sessões"],
        ["Hábitos saudáveis", "Quantas palestras e quantas famílias assistiram"],
        ["Voluntariado", "Quantas pessoas da sua empresa e quantas horas"],
      ],
      nota: "Números que o clube possa contar sem esforço. Melhor poucos e reais do que muitos e inventados.",
    },
    {
      tipo: "checklist",
      titulo: "Para o contar bem",
      elementos: [
        "Conte o projeto e a quem ajuda, não só que a sua empresa está por trás",
        "Use os números combinados, com a época a que se referem",
        "Se aparecem menores em fotos ou vídeos, o clube precisa da autorização dos pais ou tutores",
        "Deixe falar o clube: o agradecimento dele convence mais do que o seu anúncio",
        "Repita todas as épocas: responsabilidade social de um ano e acabou não convence ninguém",
      ],
    },
    {
      tipo: "llamada",
      titulo: "Veja que ação social fazem os clubes da sua zona",
      texto:
        "No ApoyaClub os clubes contam na sua página o que fazem fora do campo, além do que oferecem às empresas e do que precisam. Assim encontra um projeto que já funciona. Procurar é grátis e não é preciso registar-se.",
    },
    { tipo: "apartado", id: "erros", antetitulo: "Cuidado", titulo: "Erros a evitar" },
    {
      tipo: "error",
      titulo: "Chamar responsabilidade social a um logótipo",
      texto: "Se só põe a marca na camisola, é patrocínio, e está bem. Chamar-lhe responsabilidade social sem um projeto por trás nota-se e tira credibilidade.",
    },
    {
      tipo: "error",
      titulo: "Prometer e desaparecer",
      texto: "Bolsas num ano e nada no seguinte deixam famílias penduradas. Se não puder continuar, avise com tempo.",
    },
    {
      tipo: "error",
      titulo: "Usar imagens de menores sem autorização",
      texto: "Antes de publicar fotos ou vídeos de crianças, confirme com o clube que tem a autorização dos pais ou tutores.",
    },
  ],
  preguntas: [
    {
      pregunta: "Apoiar um clube de formação conta como responsabilidade social?",
      respuesta:
        "Sim, se houver um projeto por trás: bolsas para famílias, uma equipa feminina, desporto inclusivo, hábitos saudáveis ou voluntariado. Pôr só um logótipo é patrocínio, não responsabilidade social.",
    },
    {
      pregunta: "É melhor patrocínio ou mecenato?",
      respuesta:
        "Depende do que quer: com patrocínio recebe visibilidade; com mecenato não há contrapartidas comerciais e, se o clube cumprir os requisitos, o donativo conta a mais como gasto. Confirme com o seu contabilista.",
    },
    {
      pregunta: "Como demonstro o impacto?",
      respuesta:
        "Combinando com o clube três ou quatro números simples desde o início, como quantas crianças beneficiaram ou quantas horas de voluntariado, e pedindo-os no fim da época.",
    },
  ],
  relacionadas: [
    "mecenato-desportivo-donativos-clubes",
    "quanto-custa-patrocinar-uma-equipa-de-formacao",
    "como-escolher-que-clube-patrocinar",
  ],
};
