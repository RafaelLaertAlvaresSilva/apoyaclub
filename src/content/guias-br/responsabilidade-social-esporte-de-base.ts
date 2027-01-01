import type { Guia } from "@/lib/guias/tipos";

/**
 * Guia para empresas: responsabilidade social (RSE) com o esporte de
 * base (Rafael, 1/1/2027). Adaptada da de Espanha, não traduzida.
 *
 * Fontes (1/1/2027): OMS/OPAS 9/11/2026 (um em cada quatro adolescentes
 * sem nenhum dia com 60 minutos; só 14% os sete dias), ficha da OMS
 * Europa (meninas 84,7% vs meninos 77,6% abaixo do mínimo), Lance!
 * (Barcelona pagava 1,5 milhão de euros por ano ao UNICEF, logo na camisa
 * desde 2006). A Lei de Incentivo (até 2% do imposto no lucro real até
 * 2027) sai do guia da Lei de Incentivo, onde está com as suas fontes.
 */
export const responsabilidadeSocialEsporteDeBaseBr: Guia = {
  slug: "responsabilidade-social-empresas-esporte-de-base",
  categoria: "empresas",
  titulo: "Responsabilidade social e esporte de base: como apoiar de verdade um clube da sua região",
  tituloSeo: "Responsabilidade social e esporte de base: guia para empresas",
  descripcion:
    "Como fazer responsabilidade social (RSE) com o esporte de base: que projetos apoiar, patrocínio ou doação, e como medir e divulgar sem parecer só marketing.",
  entradilla:
    "Muitas empresas querem fazer algo pela sua região e não sabem por onde começar. O clube de esporte de base do bairro é uma das opções mais próximas: meninos e meninas se mexendo, famílias da região e um projeto que aparece toda semana. Este guia explica que projetos fazem sentido, como colocar em prática e como divulgar sem parecer só propaganda.",
  portada: "/guias/br/responsabilidade-social-esporte.webp",
  portadaAlt:
    "Capa do guia «Responsabilidade social e esporte de base» com projetos que uma empresa pode apoiar: bolsas, time feminino, esporte inclusivo e hábitos saudáveis",
  publicada: "2027-01-01",
  actualizada: "2027-01-01",
  resumen: [
    "O esporte de base combina com responsabilidade social: é próximo, aparece e faz falta, porque a maioria dos adolescentes se mexe menos do que o recomendado.",
    "Funciona melhor um projeto concreto (bolsas, um time feminino, esporte inclusivo) do que uma marca solta.",
    "Pode ser patrocínio, com visibilidade em troca, ou doação, sem contrapartida. Se o clube tiver projeto na Lei de Incentivo ao Esporte, a empresa do lucro real pode deduzir.",
    "Combine números simples desde o começo (quantas crianças, quantas bolsas, quantas horas) para poder divulgar com dados.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "por-que", antetitulo: "O porquê", titulo: "Por que o esporte de base combina com RSE" },
    {
      tipo: "parrafo",
      texto:
        "Responsabilidade social é o que uma empresa faz pela sua região além de vender. O esporte de base tem algo difícil de encontrar: **é próximo, aparece e chega a famílias de todo tipo**. E faz falta. Segundo as estimativas da OMS publicadas em novembro de 2026, **um em cada quatro adolescentes de 11 a 17 anos não fez pelo menos 60 minutos de atividade física em nenhum dia da semana anterior**, e só 14% fizeram nos sete dias ([OPAS/OMS](https://www.paho.org/pt/noticias/9-11-2026-um-em-cada-quatro-adolescentes-em-todo-mundo-relatou-nao-ter-tido-nenhum-dia)).",
    },
    {
      tipo: "parrafo",
      texto:
        "E as meninas se mexem menos que os meninos: nas estimativas anteriores da OMS, 84,7% delas não chegavam ao mínimo recomendado, contra 77,6% deles ([OMS Europa](https://www.who.int/europe/news-room/fact-sheets/item/physical-activity)). Um clube que treina três tardes por semana é exatamente o contrário.",
    },
    {
      tipo: "consejo",
      titulo: "Você sabia?",
      texto:
        "A partir de 2006, o Barcelona levou o logo do UNICEF na camisa e, em vez de receber, pagava 1,5 milhão de euros por ano ao fundo ([Lance!](https://www.lance.com.br/futebol-internacional/barcelona-prolonga-parceria-com-unicef-aumenta-valor-doacao.html)). O mundo ao contrário: o clube pagava para levar a marca. Não precisa chegar a tanto, mas mostra quanto vale unir uma marca a uma causa.",
    },
    { tipo: "apartado", id: "projetos", antetitulo: "Ideias concretas", titulo: "Que projetos você pode apoiar" },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "🎟️", titulo: "Bolsas para famílias", texto: "Pagar a mensalidade das crianças cujas famílias não podem. É das coisas mais agradecidas e fácil de medir." },
        { icono: "⚽", titulo: "O time feminino", texto: "Ajudar a ter time de meninas ou a que ele não acabe: inscrições, material, viagens." },
        { icono: "♿", titulo: "Esporte inclusivo", texto: "Um grupo de esporte adaptado ou a inclusão de jovens com deficiência nos times." },
        { icono: "🍎", titulo: "Hábitos saudáveis", texto: "Palestras de alimentação ou prevenção de lesões para as famílias." },
        { icono: "🤝", titulo: "Voluntariado", texto: "Sua equipe ajudando num torneio ou num dia do clube. Une a empresa ao bairro." },
        { icono: "🏫", titulo: "Esporte na escola", texto: "O clube levando atividades a uma escola ou a um bairro sem oferta esportiva." },
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "Muitos clubes já fazem ação social por conta própria: visitas a associações, campanhas de arrecadação, dias com escolas. **Pergunte o que eles já fazem**: apoiar algo que funciona costuma dar mais resultado do que inventar um projeto do zero.",
    },
    { tipo: "apartado", id: "patrocinio-ou-doacao", antetitulo: "A forma", titulo: "Patrocínio ou doação?" },
    {
      tipo: "tabla",
      filas: [
        ["", "Patrocínio", "Doação"],
        ["O que você recebe", "Visibilidade: sua marca na camisa, nas redes, no torneio", "Nada em troca, ou só um agradecimento"],
        ["Quando combina", "Você quer ser associado ao projeto", "Você quer ajudar sem fazer propaganda"],
        ["Lei de Incentivo", "Se o clube tiver projeto aprovado, empresas do lucro real deduzem até 2% do imposto devido até 2027", "Também vale para doações a projetos aprovados"],
      ],
      nota: "Empresas do Simples Nacional e MEI não deduzem. O guia da [Lei de Incentivo ao Esporte](/guias/lei-de-incentivo-ao-esporte-para-clubes) explica como funciona. Confirme com o seu contador.",
    },
    { tipo: "apartado", id: "medir", antetitulo: "Com dados", titulo: "Como medir e divulgar" },
    {
      tipo: "parrafo",
      texto:
        "Responsabilidade social que não dá para contar com dados fica só numa foto. Combine com o clube, desde o começo, **três ou quatro números simples** e peça no fim da temporada.",
    },
    {
      tipo: "tabla",
      filas: [
        ["Projeto", "O que medir"],
        ["Bolsas", "Quantas crianças jogaram graças a elas e por quantas temporadas"],
        ["Time feminino", "Quantas meninas estão inscritas e quantas havia antes"],
        ["Esporte inclusivo", "Quantos participantes e quantas sessões"],
        ["Hábitos saudáveis", "Quantas palestras e quantas famílias participaram"],
        ["Voluntariado", "Quantas pessoas da sua empresa e quantas horas"],
      ],
      nota: "Números que o clube consiga contar sem esforço. Melhor poucos e reais do que muitos e inventados.",
    },
    {
      tipo: "checklist",
      titulo: "Para divulgar direito",
      elementos: [
        "Conte o projeto e quem ele ajuda, não só que sua empresa está por trás",
        "Use os números combinados, com a temporada a que se referem",
        "Se aparecem menores em fotos ou vídeos, o clube precisa da autorização dos pais ou responsáveis",
        "Deixe o clube falar: o agradecimento dele convence mais do que o seu anúncio",
        "Repita todas as temporadas: responsabilidade social de um ano só não convence ninguém",
      ],
    },
    {
      tipo: "llamada",
      titulo: "Veja que ação social os clubes da sua região fazem",
      texto:
        "No ApoyaClub os clubes contam na página deles o que fazem fora de campo, além do que oferecem às empresas e do que precisam. Assim você encontra um projeto que já funciona. Buscar é grátis e não precisa se cadastrar.",
    },
    { tipo: "apartado", id: "erros", antetitulo: "Cuidado", titulo: "Erros para evitar" },
    {
      tipo: "error",
      titulo: "Chamar de responsabilidade social uma marca na camisa",
      texto: "Se você só coloca a marca na camisa, é patrocínio, e tudo bem. Chamar de responsabilidade social sem um projeto por trás fica evidente e tira credibilidade.",
    },
    {
      tipo: "error",
      titulo: "Prometer e sumir",
      texto: "Bolsas num ano e nada no seguinte deixam famílias na mão. Se não puder continuar, avise com antecedência.",
    },
    {
      tipo: "error",
      titulo: "Usar imagens de menores sem autorização",
      texto: "Antes de publicar fotos ou vídeos de crianças, confirme com o clube que ele tem a autorização dos pais ou responsáveis.",
    },
  ],
  preguntas: [
    {
      pregunta: "Apoiar um clube de base conta como responsabilidade social?",
      respuesta:
        "Sim, se houver um projeto por trás: bolsas para famílias, um time feminino, esporte inclusivo, hábitos saudáveis ou voluntariado. Só colocar a marca é patrocínio, não responsabilidade social.",
    },
    {
      pregunta: "Dá para deduzir no imposto?",
      respuesta:
        "Se o clube tiver um projeto aprovado na Lei de Incentivo ao Esporte, empresas do lucro real deduzem até 2% do imposto devido até 2027. Simples Nacional e MEI não deduzem. Confirme com o seu contador.",
    },
    {
      pregunta: "Como mostro o impacto?",
      respuesta:
        "Combinando com o clube três ou quatro números simples desde o começo, como quantas crianças foram beneficiadas ou quantas horas de voluntariado, e pedindo no fim da temporada.",
    },
  ],
  relacionadas: [
    "lei-de-incentivo-ao-esporte-para-clubes",
    "quanto-custa-patrocinar-um-time-de-base",
    "como-escolher-qual-clube-patrocinar",
  ],
};
