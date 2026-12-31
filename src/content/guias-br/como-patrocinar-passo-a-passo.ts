import type { Guia } from "@/lib/guias/tipos";

/**
 * Guia para empresas: como patrocinar um time esportivo passo a passo
 * (Rafael, 31/12/2026). Adaptada da de Espanha, não traduzida: temporada,
 * categorias de base, contador. O calendário não segue setembro-junho: no
 * Brasil depende de cada competição, por isso fala em «antes da temporada»
 * e manda perguntar ao clube. O «Você sabia?» de Jägermeister e do
 * Eintracht Braunschweig está comprovado com as mesmas fontes da de
 * Espanha. Sem dados fiscais do Brasil.
 */
export const comoPatrocinarPassoAPassoBr: Guia = {
  slug: "como-patrocinar-um-time-esportivo-passo-a-passo",
  categoria: "empresas",
  titulo: "Como patrocinar um time esportivo passo a passo: da ideia à renovação",
  tituloSeo: "Como patrocinar um time esportivo passo a passo: guia para empresas",
  descripcion:
    "Como patrocinar um clube ou time esportivo passo a passo: o que você quer conseguir, orçamento, escolher o clube, o contrato, aproveitar, medir e renovar.",
  entradilla:
    "Patrocinar um clube não é só pagar e ver o seu logo numa camisa. As empresas que aproveitam bem seguem sempre os mesmos passos: sabem o que querem, escolhem bem, colocam por escrito, aproveitam durante a temporada e decidem com dados se renovam. Aqui estão, em ordem e com o que fazer em cada um.",
  portada: "/guias/br/como-patrocinar-passo-a-passo.webp",
  portadaAlt:
    "Capa do guia «Como patrocinar um time esportivo passo a passo» com as fases: decidir, escolher, assinar, aproveitar e medir",
  publicada: "2026-12-31",
  actualizada: "2026-12-31",
  resumen: [
    "Comece sabendo o que você quer conseguir (clientes, imagem ou se envolver na sua região) e quanto pode investir, em dinheiro ou em permuta.",
    "Escolha um clube cujo público se pareça com os seus clientes, peça uma proposta concreta e coloque tudo por escrito: o que você dá, o que recebe, quando e como se mede.",
    "O patrocínio rende se você aproveitar: conte no seu negócio e nas suas redes, ofereça algo às famílias e apareça no clube.",
    "No fim da temporada, peça um resumo com fotos e links, conte os clientes que chegaram e decida se renova.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "de-relance", antetitulo: "O caminho", titulo: "Os 7 passos de um bom patrocínio" },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "🎯", titulo: "1. O que você quer", texto: "Clientes, imagem ou se envolver na sua região. Escolha um principal." },
        { icono: "💰", titulo: "2. Quanto pode", texto: "Dinheiro, produto ou serviço. Comece pequeno." },
        { icono: "🔎", titulo: "3. Qual clube", texto: "O que reúne pessoas parecidas com os seus clientes, perto de você." },
        { icono: "📝", titulo: "4. Por escrito", texto: "O que você dá, o que recebe, quando e como se mede." },
        { icono: "📣", titulo: "5. Aproveite", texto: "Conte, ofereça algo às famílias e apareça." },
        { icono: "📏", titulo: "6. Meça", texto: "Um cupom, um vale ou a carteirinha de sócio." },
        { icono: "🔁", titulo: "7. Decida se renova", texto: "Com o resumo do clube e os seus números." },
      ],
    },
    {
      tipo: "consejo",
      titulo: "Você sabia?",
      texto:
        "O patrocínio de camisa mais famoso do começo nasceu de um truque. Em 1973 a federação alemã não permitia publicidade nas camisas, então a Jägermeister, uma empresa de Wolfenbüttel, a cidade vizinha, e o Eintracht Braunschweig transformaram o cervo do logo da marca no escudo oficial do clube ([Mast-Jägermeister](https://pressemappe.mast-jaegermeister.de/download/58/downloads/2560/trikotsponsoring_factsheet_20250619_de.pdf?lang=all)). Estrearam em 24 de março de 1973 contra o Schalke 04 ([Wikipedia](https://en.wikipedia.org/wiki/Eintracht_Braunschweig)) e em novembro daquele ano a federação acabou liberando a publicidade ([Der Freitag](https://www.freitag.de/autoren/mara-pfeiffer/alles-begann-bei-wormatia-worms)). Um negócio vizinho e o clube da região: a mesma ideia de hoje.",
    },
    { tipo: "apartado", id: "passo-1", antetitulo: "Passo 1", titulo: "Decida o que você quer conseguir" },
    {
      tipo: "parrafo",
      texto:
        "Todo o resto depende disso. Um patrocínio pode servir para coisas diferentes, e não se escolhe o mesmo clube nem se mede do mesmo jeito para cada uma. **Escolha um objetivo principal**, mesmo que consiga os outros também.",
    },
    {
      tipo: "tabla",
      filas: [
        ["Se o que você quer é…", "Procure…", "E meça com…"],
        ["Mais clientes", "Um clube cujas famílias morem perto do seu negócio e uma oferta para elas", "Um cupom ou um vale do clube"],
        ["Ser conhecido na região", "Visibilidade: faixa, camisa, torneio, redes do clube", "Quantas pessoas veem e se mencionam você"],
        ["Se envolver na sua região", "Apoiar a base, o esporte feminino ou um projeto concreto", "O que foi feito com o seu apoio, com fotos"],
      ],
    },
    { tipo: "apartado", id: "passo-2", antetitulo: "Passo 2", titulo: "Defina quanto pode investir" },
    {
      tipo: "parrafo",
      texto:
        "Não há tabela: cada clube define o valor de acordo com o que oferece. Decida antes um máximo e se pode dar **dinheiro, produto ou serviço**, ou uma mistura. Se é o seu primeiro patrocínio, comece com algo pequeno e cresça se funcionar. Explicamos em [quanto custa patrocinar um time de base](/guias/quanto-custa-patrocinar-um-time-de-base), e na [calculadora de rentabilidade](/calculadora-rentabilidad-patrocinio) você vê quantos clientes precisa para o patrocínio sair de graça.",
    },
    { tipo: "apartado", id: "passo-3", antetitulo: "Passo 3", titulo: "Escolha o clube" },
    {
      tipo: "parrafo",
      texto:
        "O melhor clube não é o maior, mas **o que reúne pessoas parecidas com os seus clientes e fica perto do seu negócio**. Peça os números separados (jogadores, famílias, público e seguidores), uma proposta concreta com valor e compare dois ou três. As perguntas para fazer e os sinais de alerta estão em [como escolher qual clube patrocinar](/guias/como-escolher-qual-clube-patrocinar), e ideias do que pedir de acordo com o seu ramo em [ideias de patrocínio para o seu negócio](/guias/ideias-de-patrocinio-para-empresas-de-acordo-com-o-seu-negocio).",
    },
    { tipo: "apartado", id: "passo-4", antetitulo: "Passo 4", titulo: "Coloque por escrito" },
    {
      tipo: "parrafo",
      texto: "Um acordo de boca acaba em mal-entendido no fim da temporada. Não precisa de um contrato longo, mas ele tem que dizer o importante:",
    },
    {
      tipo: "checklist",
      titulo: "O que não pode faltar",
      elementos: [
        "Quem assina pelo clube e pela sua empresa.",
        "O que você dá (dinheiro, produto ou serviço) e quando paga, com nota fiscal ou recibo.",
        "O que você recebe, com detalhe: onde a sua marca aparece, quantas publicações, quais jogos ou eventos e até quando.",
        "Como o seu logo é usado: pedem o arquivo e mostram como fica antes de imprimir.",
        "Se na sua publicidade aparecerem jogadores menores de idade, que o clube tenha a autorização das famílias.",
        "Como se mede (cupom, vale, carteirinha) e que o clube mande um resumo no final.",
        "O que acontece se algo não for cumprido, e quando se conversa sobre renovar.",
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "Sobre tributos, o documento do pagamento e o que pode ser deduzido, confirme com o seu contador. Se for por um projeto incentivado, o guia da [Lei de Incentivo ao Esporte](/guias/lei-de-incentivo-ao-esporte-para-clubes) explica como funciona.",
    },
    { tipo: "apartado", id: "passo-5", antetitulo: "Passo 5", titulo: "Aproveite durante a temporada" },
    {
      tipo: "parrafo",
      texto:
        "É aqui que mais empresas deixam a desejar: assinam, veem o logo e esquecem. O patrocínio rende de verdade quando **você também conta**.",
    },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "🪧", titulo: "No seu negócio", texto: "Um cartaz na vitrine ou no caixa: «Orgulhosos patrocinadores do clube». As famílias reconhecem." },
        { icono: "📱", titulo: "Nas suas redes", texto: "Compartilhe as publicações do clube, a foto com o time e os resultados do fim de semana." },
        { icono: "🎟️", titulo: "Para as famílias", texto: "Uma oferta só para o pessoal do clube, divulgada no começo e lembrada de vez em quando." },
        { icono: "🤝", titulo: "Pessoalmente", texto: "Vá a algum jogo, entregue uma premiação ou convide o time. Quando conhecem você, muda muito." },
      ],
    },
    { tipo: "apartado", id: "passo-6", antetitulo: "Passo 6", titulo: "Meça" },
    {
      tipo: "parrafo",
      texto:
        "Se você quer saber o que o patrocínio trouxe, decida desde o primeiro dia como vai contar: **um cupom do clube**, **um vale** que se usa no seu negócio ou **um desconto ao mostrar a carteirinha de sócio**. Anote também o que não é venda: quantas vezes a sua marca foi publicada e quantas pessoas havia nos jogos.",
    },
    { tipo: "apartado", id: "passo-7", antetitulo: "Passo 7", titulo: "Decida se renova" },
    {
      tipo: "parrafo",
      texto:
        "No fim da temporada, peça ao clube um **resumo com fotos e links** do que foi feito e coloque ao lado dos seus números: o que custou e os clientes que chegaram. Com isso você decide se renova igual, se aumenta ou se muda algo. E se renovar, faça antes de o clube fechar a temporada seguinte: é quando se encomendam os uniformes.",
    },
    { tipo: "apartado", id: "calendario", antetitulo: "Quando fazer cada coisa", titulo: "O calendário de um patrocínio" },
    {
      tipo: "tabla",
      filas: [
        ["Quando", "O que fazer"],
        ["Alguns meses antes da temporada", "Conversar com os clubes: é quando planejam o ano"],
        ["Antes de começar", "Assinar, mandar o logo e o clube encomendar uniformes e faixas"],
        ["Durante a temporada", "Aproveitar: cartazes, redes, oferta para as famílias, algum jogo"],
        ["No meio da temporada", "Revisar com o clube o que foi cumprido e como vai a oferta"],
        ["No final", "Pedir o resumo, contar resultados e decidir se renova"],
      ],
      nota: "O calendário muda conforme o esporte e a competição. Pergunte ao clube quando começa a temporada dele.",
    },
    { tipo: "apartado", id: "erros", antetitulo: "Cuidado", titulo: "Erros comuns" },
    { tipo: "error", titulo: "Assinar e esquecer", texto: "Sem você contar também, o patrocínio rende pela metade. Reserve um tempo por mês para aproveitar." },
    { tipo: "error", titulo: "Não saber o que queria", texto: "Se você não decidir o objetivo no começo, no final não vai saber se funcionou." },
    { tipo: "error", titulo: "Chegar atrasado", texto: "Se você conversar com o clube com a temporada já começada, os uniformes já estão feitos. As melhores opções fecham antes." },
    {
      tipo: "llamada",
      titulo: "Comece pelo passo 3: procure o seu clube",
      texto:
        "Na ApoyaClub você vê os clubes da sua região, o que oferecem, os seus números e o valor de cada proposta, ou se é a combinar, e escreve direto para eles. Procurar é grátis e não precisa de cadastro.",
    },
  ],
  preguntas: [
    {
      pregunta: "Como patrocinar um time esportivo?",
      respuesta:
        "Decida o que você quer conseguir e quanto pode investir, escolha um clube cujo público se pareça com os seus clientes, peça uma proposta concreta, coloque por escrito, aproveite durante a temporada, meça e decida no final se renova.",
    },
    {
      pregunta: "Precisa de contrato para patrocinar um clube?",
      respuesta:
        "É muito recomendável, mesmo que curto: o que você dá e quando, o que recebe com detalhe, como o seu logo é usado, como se mede e o que acontece se algo não for cumprido.",
    },
    {
      pregunta: "Qual é o melhor momento para patrocinar um clube?",
      respuesta:
        "Antes de a temporada começar, quando o clube prepara uniformes e faixas. Como o calendário muda conforme o esporte, pergunte ao clube quando ele planeja o ano.",
    },
    {
      pregunta: "Como aproveitar um patrocínio?",
      respuesta:
        "Conte você também: um cartaz no seu negócio, publicações nas suas redes, uma oferta só para as famílias do clube e aparecer em algum jogo ou premiação.",
    },
  ],
  relacionadas: ["como-escolher-qual-clube-patrocinar", "quanto-custa-patrocinar-um-time-de-base"],
};
