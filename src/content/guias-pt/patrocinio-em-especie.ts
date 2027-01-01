import type { Guia } from "@/lib/guias/tipos";

/**
 * Guia para empresas: patrocinar um clube com produtos ou serviços, sem
 * dinheiro (Rafael, 1/1/2027). Adaptada da de Espanha, não traduzida.
 *
 * Sem regras fiscais de Portugal: como se fatura cada parte depende do
 * negócio e de como o clube está constituído, por isso remete-se para o
 * contabilista, como nas outras guias de Portugal. O «Sabia que…?» sai
 * do Škoda Storyboard (parceiro de veículos do Tour desde 2004, 209
 * veículos em 2023; oficina de bicicletas em 1895), como na de Espanha.
 */
export const patrocinioEmEspeciePt: Guia = {
  slug: "patrocinio-em-especie-produtos-ou-servicos",
  categoria: "empresas",
  titulo: "Patrocínio em espécie: como patrocinar um clube com produtos ou serviços, sem pôr dinheiro",
  tituloSeo: "Patrocínio em espécie: patrocinar um clube com produtos ou serviços",
  descripcion:
    "Como patrocinar um clube desportivo com os seus produtos ou serviços: exemplos por negócio, como lhes dar valor, o que pôr por escrito e erros a evitar.",
  entradilla:
    "Não é preciso pôr dinheiro para patrocinar um clube. Se tem uma gráfica, um restaurante, uma clínica ou uma empresa de autocarros, pode dar o que já faz e receber a mesma visibilidade que um patrocinador que paga. Esta guia explica como se faz bem: o que oferecer, como lhe dar valor e o que pôr por escrito.",
  portada: "/guias/pt/patrocinio-em-especie.webp",
  portadaAlt:
    "Capa da guia «Patrocínio em espécie» com exemplos do que um negócio pode dar: material, transporte, comida, gráfica ou um serviço",
  publicada: "2027-01-01",
  actualizada: "2027-01-01",
  resumen: [
    "No patrocínio em espécie o seu negócio dá produtos ou serviços em vez de dinheiro, e o clube dá-lhe visibilidade em troca.",
    "Ao seu negócio custa o que custa produzir, não o preço a que vende: por isso costuma ser a forma mais fácil de começar.",
    "Dê-lhe um valor em euros e escreva-o no acordo: é a base para saber o que lhe cabe e para a parte fiscal.",
    "Funciona melhor quando dá algo de que o clube precisa mesmo: pergunte antes o que lhe faz falta.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "o-que-e", antetitulo: "A ideia", titulo: "O que é o patrocínio em espécie" },
    {
      tipo: "parrafo",
      texto:
        "É um patrocínio normal, com uma diferença: **em vez de pagar, o seu negócio dá o que faz**. A loja de desporto dá as bolas, a empresa de autocarros leva a equipa aos jogos fora, o restaurante dá a refeição do torneio. Em troca, o clube dá-lhe o mesmo que a um patrocinador que paga: o seu logótipo na camisola ou numa lona, menções nas redes, o seu nome no torneio.",
    },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "💸", titulo: "Custa-lhe menos", texto: "Dá o que já faz: ao seu negócio custa produzi-lo, não o que cobra por vendê-lo." },
        { icono: "🎯", titulo: "Resolve algo ao clube", texto: "Cobre uma despesa que o clube teria de pagar na mesma: material, viagens, lonas, fisioterapia." },
        { icono: "👀", titulo: "Veem-no a funcionar", texto: "As famílias veem o seu produto ou serviço em ação, o que convence mais do que um logótipo sozinho." },
      ],
    },
    {
      tipo: "consejo",
      titulo: "Sabia que…?",
      texto:
        "No Tour de França, os carros que acompanham os ciclistas são da Škoda: é parceira oficial e fornecedora de veículos da corrida desde 2004, e em 2023 deu 209 veículos à organização ([Škoda Storyboard](https://www.skoda-storyboard.com/en/press-releases/spotlight-on-e-mobility-celebrating-the-20th-anniversary-of-skoda-autos-partnership-with-tour-de-france/)). Faz sentido: a marca começou em 1895 como uma oficina de bicicletas em Mladá Boleslav ([Škoda Storyboard](https://www.skoda-storyboard.com/en/press-releases/125-years-ago-vaclav-laurin-and-vaclav-klement-laid-the-foundation-stone-for-skoda-auto/)). Um patrocínio em espécie em grande: a marca dá o que fabrica e toda a gente o vê funcionar.",
    },
    { tipo: "apartado", id: "exemplos", antetitulo: "Conforme o seu negócio", titulo: "O que pode dar cada negócio" },
    {
      tipo: "tabla",
      filas: [
        ["O seu negócio", "O que pode dar", "O que o clube costuma precisar"],
        ["Loja de desporto", "Bolas, coletes, cones, estojo de primeiros socorros", "Material para a época"],
        ["Autocarros ou transportes", "Algumas viagens aos jogos fora", "Deslocações, uma das maiores despesas"],
        ["Gráfica ou reclamos", "Lonas, cartazes, dorsais, vinis", "O que se vê no campo e nos torneios"],
        ["Restaurante, café ou padaria", "Comida ou bebida para um torneio ou a festa de fim de época", "Eventos que juntam as famílias"],
        ["Fisioterapia ou clínica", "Sessões, uma palestra de prevenção, avaliações", "Cuidar dos atletas e da formação"],
        ["Ginásio", "Preparação física ou a sala fora de época", "Treinar quando não há campo"],
        ["Fotografia ou vídeo", "As fotos das equipas ou o vídeo de um torneio", "Conteúdo para as redes e para o dossier"],
        ["Oficina", "Revisão da carrinha do clube", "Manter o veículo das viagens"],
      ],
      nota: "São exemplos habituais, não uma lista fechada. Muitos clubes publicam o que precisam: comece por perguntar.",
    },
    { tipo: "apartado", id: "valor", antetitulo: "O mais importante", titulo: "Dê-lhe um valor em euros" },
    {
      tipo: "parrafo",
      texto:
        "Mesmo sem dinheiro pelo meio, **o que dá tem um valor e convém escrevê-lo**. Serve para três coisas: saber que visibilidade lhe cabe (não é o mesmo uma caixa de bolas que todas as viagens da época), o clube poder mostrar a outra empresa quanto vale cada coisa, e a parte fiscal.",
    },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**Use o seu preço normal de venda**, o que cobraria a qualquer cliente, não um preço inflacionado para parecer mais.",
        "**Conte as unidades ou as vezes**: 20 bolas, 4 viagens, 10 sessões. Assim os dois sabem o que se entrega.",
        "**Compare com o que o clube pede em dinheiro.** Se tem uma proposta de 600 euros e o seu vale 300, combinem que parte da visibilidade lhe cabe ou completem o resto em dinheiro.",
      ],
    },
    {
      tipo: "tabla",
      filas: [
        ["", "Exemplo"],
        ["O que dá", "4 viagens de autocarro a jogos fora"],
        ["O seu preço normal", "150 euros por viagem"],
        ["Valor do patrocínio", "600 euros"],
        ["O que recebe", "O mesmo que o clube dá por 600 euros em dinheiro: por exemplo, o seu logótipo na manga e uma lona no campo"],
      ],
      nota: "Números de exemplo para perceber a conta, não um preço de referência.",
    },
    { tipo: "apartado", id: "fiscal", antetitulo: "Atenção", titulo: "A parte fiscal também conta em espécie" },
    {
      tipo: "parrafo",
      texto:
        "Não haver dinheiro não quer dizer que não haja impostos. O que dá ao clube e a publicidade que recebe têm um valor, e é por isso que convém escrevê-lo no acordo. **Como se fatura cada parte, e se há IVA, depende do seu negócio e de como o clube está constituído: confirme com o seu contabilista** antes de entregar. Se em vez de patrocínio for um donativo, a guia de [mecenato desportivo](/guias/mecenato-desportivo-donativos-clubes) explica como funciona.",
    },
    { tipo: "apartado", id: "por-escrito", antetitulo: "Sem mal-entendidos", titulo: "O que pôr por escrito" },
    {
      tipo: "checklist",
      titulo: "O acordo, mesmo que seja de uma página",
      elementos: [
        "O que entrega exatamente: produto ou serviço, quantidade e características",
        "Quando o entrega: datas ou prazos (o clube conta com isso para jogar)",
        "O valor em euros que combinaram",
        "O que recebe em troca: onde aparece a sua marca, quantas vezes e durante quanto tempo",
        "O que acontece se uma das partes não puder cumprir",
        "Quanto dura o acordo e se se renova",
      ],
    },
    { tipo: "apartado", id: "misto", antetitulo: "O melhor dos dois", titulo: "Metade em espécie, metade em dinheiro" },
    {
      tipo: "parrafo",
      texto:
        "Não tem de ser tudo ou nada. Muitos acordos misturam as duas coisas: a loja de desporto dá o material e uma quantia pequena, ou o restaurante dá a refeição do torneio e paga uma lona. **Para o clube, o dinheiro é mais flexível; para si, o produto é mais barato.** Misturar costuma deixar os dois satisfeitos.",
    },
    {
      tipo: "llamada",
      titulo: "Veja o que precisam os clubes da sua zona",
      texto:
        "No ApoyaClub os clubes publicam o que lhes faz falta (material, transporte, fisioterapia, um fotógrafo…) e o que dão em troca. Se o seu negócio faz precisamente isso, escreva-lhes diretamente. Procurar é grátis e não é preciso registar-se.",
    },
    { tipo: "apartado", id: "erros", antetitulo: "Cuidado", titulo: "Erros a evitar" },
    {
      tipo: "error",
      titulo: "Dar o que lhe sobra em vez do que precisam",
      texto: "Se o clube não o usa, não se vê, e não recebe nada. Pergunte antes o que lhe faz falta.",
    },
    {
      tipo: "error",
      titulo: "Não lhe dar valor",
      texto: "Sem um valor escrito, ninguém sabe que visibilidade lhe cabe nem como se declara. Combine-o antes de entregar.",
    },
    {
      tipo: "error",
      titulo: "Entregar tarde",
      texto: "Se as bolas chegam em fevereiro ou o autocarro falha num sábado, cria um problema ao clube. Ponha datas e cumpra-as.",
    },
  ],
  preguntas: [
    {
      pregunta: "O que é um patrocínio em espécie?",
      respuesta:
        "Um patrocínio em que a empresa dá produtos ou serviços em vez de dinheiro, por exemplo material, transporte, comida ou um serviço profissional, e o clube dá-lhe visibilidade em troca, tal como a um patrocinador que paga.",
    },
    {
      pregunta: "O patrocínio em espécie tem impostos?",
      respuesta:
        "Não deixa de ter por não haver dinheiro. Por isso convém escrever o valor no acordo. Como se fatura cada parte depende do seu negócio e do clube: confirme com o seu contabilista.",
    },
    {
      pregunta: "Como se dá valor ao que ofereço?",
      respuesta:
        "Com o seu preço normal de venda pelas unidades ou vezes que entrega. Esse valor compara-se com o que o clube pede em dinheiro para saber que visibilidade lhe cabe.",
    },
    {
      pregunta: "Pode combinar-se com dinheiro?",
      respuesta: "Sim, e é muito habitual: uma parte em produto ou serviço e outra em dinheiro.",
    },
  ],
  relacionadas: [
    "ideias-de-patrocinio-para-empresas-segundo-o-seu-negocio",
    "quanto-custa-patrocinar-uma-equipa-de-formacao",
    "mecenato-desportivo-donativos-clubes",
  ],
};
