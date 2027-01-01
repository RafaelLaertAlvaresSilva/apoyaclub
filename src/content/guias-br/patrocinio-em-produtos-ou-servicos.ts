import type { Guia } from "@/lib/guias/tipos";

/**
 * Guia para empresas: patrocinar um clube com produtos ou serviços, sem
 * dinheiro (a «permuta»). Rafael, 1/1/2027. Adaptada da de Espanha, não
 * traduzida.
 *
 * Sem regras fiscais do Brasil: como se emite nota de cada parte depende
 * do negócio e de como o clube está constituído, por isso remete-se
 * para o contador. O «Você sabia?» sai do Škoda Storyboard (parceira de
 * veículos do Tour desde 2004, 209 veículos em 2023; oficina de
 * bicicletas em 1895), como na de Espanha. Valores em reais, sem símbolo.
 */
export const patrocinioEmProdutosOuServicosBr: Guia = {
  slug: "patrocinio-em-produtos-ou-servicos-permuta",
  categoria: "empresas",
  titulo: "Patrocínio por permuta: como patrocinar um clube com produtos ou serviços, sem dinheiro",
  tituloSeo: "Patrocínio por permuta: patrocinar um clube com produtos ou serviços",
  descripcion:
    "Como patrocinar um clube esportivo com seus produtos ou serviços: exemplos por negócio, como dar valor ao que você oferece, o que pôr no papel e erros a evitar.",
  entradilla:
    "Não precisa de dinheiro para patrocinar um clube. Se você tem uma gráfica, um restaurante, uma clínica ou uma empresa de ônibus, pode oferecer o que já faz e receber a mesma visibilidade de um patrocinador que paga. É a famosa permuta. Este guia explica como fazer direito: o que oferecer, como dar valor e o que colocar no papel.",
  portada: "/guias/br/patrocinio-em-produtos-ou-servicos.webp",
  portadaAlt:
    "Capa do guia «Patrocínio por permuta» com exemplos do que um negócio pode oferecer: material, transporte, comida, gráfica ou um serviço",
  publicada: "2027-01-01",
  actualizada: "2027-01-01",
  resumen: [
    "No patrocínio por permuta, seu negócio oferece produtos ou serviços em vez de dinheiro, e o clube dá visibilidade em troca.",
    "Para o seu negócio custa o que custa produzir, não o preço de venda: por isso costuma ser o jeito mais fácil de começar.",
    "Dê um valor em reais e coloque no acordo: é a base para saber o que você recebe e para a parte fiscal.",
    "Funciona melhor quando você oferece algo de que o clube precisa de verdade: pergunte antes o que falta.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "o-que-e", antetitulo: "A ideia", titulo: "O que é o patrocínio por permuta" },
    {
      tipo: "parrafo",
      texto:
        "É um patrocínio normal, com uma diferença: **em vez de pagar, seu negócio oferece o que faz**. A loja de esportes dá as bolas, a empresa de ônibus leva o time para os jogos fora, o restaurante dá o almoço do torneio. Em troca, o clube dá o mesmo que a um patrocinador que paga: sua marca na camisa ou numa faixa, menções nas redes, seu nome no torneio.",
    },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "💸", titulo: "Custa menos", texto: "Você dá o que já faz: para o seu negócio custa produzir, não o que você cobra para vender." },
        { icono: "🎯", titulo: "Resolve algo para o clube", texto: "Cobre um gasto que o clube teria de pagar de qualquer jeito: material, viagens, faixas, fisioterapia." },
        { icono: "👀", titulo: "Veem funcionando", texto: "As famílias veem seu produto ou serviço em ação, o que convence mais do que uma marca sozinha." },
      ],
    },
    {
      tipo: "consejo",
      titulo: "Você sabia?",
      texto:
        "No Tour de France, os carros que acompanham os ciclistas são da Škoda: ela é parceira oficial e fornecedora de veículos da prova desde 2004, e em 2023 cedeu 209 veículos para a organização ([Škoda Storyboard](https://www.skoda-storyboard.com/en/press-releases/spotlight-on-e-mobility-celebrating-the-20th-anniversary-of-skoda-autos-partnership-with-tour-de-france/)). Faz sentido: a marca começou em 1895 como uma oficina de bicicletas em Mladá Boleslav ([Škoda Storyboard](https://www.skoda-storyboard.com/en/press-releases/125-years-ago-vaclav-laurin-and-vaclav-klement-laid-the-foundation-stone-for-skoda-auto/)). Uma permuta em grande escala: a marca oferece o que fabrica e todo mundo vê funcionando.",
    },
    { tipo: "apartado", id: "exemplos", antetitulo: "De acordo com o seu negócio", titulo: "O que cada negócio pode oferecer" },
    {
      tipo: "tabla",
      filas: [
        ["Seu negócio", "O que você pode oferecer", "O que o clube costuma precisar"],
        ["Loja de esportes", "Bolas, coletes, cones, kit de primeiros socorros", "Material para a temporada"],
        ["Ônibus ou transporte", "Algumas viagens para os jogos fora", "Deslocamentos, um dos maiores gastos"],
        ["Gráfica ou comunicação visual", "Faixas, cartazes, números, adesivos", "O que aparece no campo e nos torneios"],
        ["Restaurante, lanchonete ou padaria", "Comida ou bebida para um torneio ou a festa de fim de temporada", "Eventos que unem as famílias"],
        ["Fisioterapia ou clínica", "Sessões, uma palestra de prevenção, avaliações", "Cuidar dos atletas e da base"],
        ["Academia", "Preparação física ou a sala fora da temporada", "Treinar quando não tem campo"],
        ["Fotografia ou vídeo", "As fotos dos times ou o vídeo de um torneio", "Conteúdo para as redes e para o mídia kit"],
        ["Oficina mecânica", "Revisão da van do clube", "Manter o veículo das viagens"],
      ],
      nota: "São exemplos comuns, não uma lista fechada. Muitos clubes publicam o que precisam: comece perguntando.",
    },
    { tipo: "apartado", id: "valor", antetitulo: "O mais importante", titulo: "Dê um valor em reais" },
    {
      tipo: "parrafo",
      texto:
        "Mesmo sem dinheiro no meio, **o que você oferece tem um valor e é bom colocar no papel**. Serve para três coisas: saber que visibilidade você recebe (uma caixa de bolas não é o mesmo que todas as viagens da temporada), o clube poder mostrar para outra empresa quanto vale cada coisa, e a parte fiscal.",
    },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**Use o seu preço normal de venda**, o que você cobraria de qualquer cliente, não um preço inflado para parecer mais.",
        "**Conte as unidades ou as vezes**: 20 bolas, 4 viagens, 10 sessões. Assim os dois sabem o que vai ser entregue.",
        "**Compare com o que o clube pede em dinheiro.** Se ele tem uma proposta de 2.000 reais e o seu vale 1.000, combinem que parte da visibilidade é sua ou completem o resto em dinheiro.",
      ],
    },
    {
      tipo: "tabla",
      filas: [
        ["", "Exemplo"],
        ["O que você oferece", "4 viagens de ônibus para jogos fora"],
        ["Seu preço normal", "500 reais por viagem"],
        ["Valor do patrocínio", "2.000 reais"],
        ["O que você recebe", "O mesmo que o clube dá por 2.000 reais em dinheiro: por exemplo, sua marca na manga e uma faixa no campo"],
      ],
      nota: "Números de exemplo para entender a conta, não um preço de referência.",
    },
    { tipo: "apartado", id: "fiscal", antetitulo: "Atenção", titulo: "A parte fiscal também conta na permuta" },
    {
      tipo: "parrafo",
      texto:
        "Não ter dinheiro no meio não quer dizer que não tenha imposto. O que você entrega para o clube e a publicidade que recebe têm um valor, e é por isso que vale colocar no acordo. **Como emitir nota de cada parte depende do seu negócio e de como o clube está constituído: confirme com o seu contador** antes de entregar. Se o clube tiver um projeto aprovado na Lei de Incentivo ao Esporte, as regras são outras: veja o guia da [Lei de Incentivo ao Esporte](/guias/lei-de-incentivo-ao-esporte-para-clubes).",
    },
    { tipo: "apartado", id: "no-papel", antetitulo: "Sem mal-entendidos", titulo: "O que colocar no papel" },
    {
      tipo: "checklist",
      titulo: "O acordo, mesmo que seja de uma página",
      elementos: [
        "O que você entrega exatamente: produto ou serviço, quantidade e características",
        "Quando entrega: datas ou prazos (o clube conta com isso para jogar)",
        "O valor em reais que vocês combinaram",
        "O que você recebe em troca: onde sua marca aparece, quantas vezes e por quanto tempo",
        "O que acontece se uma das partes não puder cumprir",
        "Quanto tempo dura o acordo e se renova",
      ],
    },
    { tipo: "apartado", id: "misto", antetitulo: "O melhor dos dois", titulo: "Metade em permuta, metade em dinheiro" },
    {
      tipo: "parrafo",
      texto:
        "Não precisa ser tudo ou nada. Muitos acordos misturam as duas coisas: a loja de esportes dá o material e um valor pequeno, ou o restaurante dá o almoço do torneio e paga uma faixa. **Para o clube, o dinheiro é mais flexível; para você, o produto sai mais barato.** Misturar costuma deixar os dois satisfeitos.",
    },
    {
      tipo: "llamada",
      titulo: "Veja do que precisam os clubes da sua região",
      texto:
        "No ApoyaClub os clubes publicam o que falta para eles (material, transporte, fisioterapia, um fotógrafo…) e o que dão em troca. Se o seu negócio faz exatamente isso, fale direto com eles. Buscar é grátis e não precisa se cadastrar.",
    },
    { tipo: "apartado", id: "erros", antetitulo: "Cuidado", titulo: "Erros para evitar" },
    {
      tipo: "error",
      titulo: "Dar o que sobra em vez do que precisam",
      texto: "Se o clube não usa, não aparece, e você não recebe nada. Pergunte antes o que falta.",
    },
    {
      tipo: "error",
      titulo: "Não dar valor",
      texto: "Sem um valor no papel, ninguém sabe que visibilidade você recebe nem como declarar. Combine antes de entregar.",
    },
    {
      tipo: "error",
      titulo: "Entregar atrasado",
      texto: "Se as bolas chegam em fevereiro ou o ônibus falha num sábado, você cria um problema para o clube. Coloque datas e cumpra.",
    },
  ],
  preguntas: [
    {
      pregunta: "O que é um patrocínio por permuta?",
      respuesta:
        "Um patrocínio em que a empresa oferece produtos ou serviços em vez de dinheiro, como material, transporte, comida ou um serviço profissional, e o clube dá visibilidade em troca, igual a um patrocinador que paga.",
    },
    {
      pregunta: "A permuta tem imposto?",
      respuesta:
        "Não deixa de ter por não haver dinheiro. Por isso é bom colocar o valor no acordo. Como emitir nota de cada parte depende do seu negócio e do clube: confirme com o seu contador.",
    },
    {
      pregunta: "Como dou valor ao que ofereço?",
      respuesta:
        "Com o seu preço normal de venda pelas unidades ou vezes que você entrega. Esse valor é comparado com o que o clube pede em dinheiro para saber que visibilidade você recebe.",
    },
    {
      pregunta: "Dá para combinar com dinheiro?",
      respuesta: "Sim, e é muito comum: uma parte em produto ou serviço e outra em dinheiro.",
    },
  ],
  relacionadas: [
    "ideias-de-patrocinio-para-empresas-de-acordo-com-o-seu-negocio",
    "quanto-custa-patrocinar-um-time-de-base",
    "lei-de-incentivo-ao-esporte-para-clubes",
  ],
};
