import type { Guia } from "@/lib/guias/tipos";

/**
 * Guia para empresas: como patrocinar uma equipa desportiva passo a passo
 * (Rafael, 31/12/2026). Adaptada da de Espanha, não traduzida: época,
 * escalões de formação, contabilista. O «Sabia que…?» de Jägermeister e do
 * Eintracht Braunschweig está comprovado com as mesmas fontes da de
 * Espanha. Sem dados fiscais de Portugal.
 */
export const comoPatrocinarPassoAPassoPt: Guia = {
  slug: "como-patrocinar-uma-equipa-desportiva-passo-a-passo",
  categoria: "empresas",
  titulo: "Como patrocinar uma equipa desportiva passo a passo: da ideia à renovação",
  tituloSeo: "Como patrocinar uma equipa desportiva passo a passo: guia para empresas",
  descripcion:
    "Como patrocinar um clube ou uma equipa desportiva passo a passo: o que quer conseguir, orçamento, escolher o clube, o contrato, tirar partido, medir e renovar.",
  entradilla:
    "Patrocinar um clube não é só pagar e ver o logótipo numa camisola. As empresas que tiram partido seguem sempre os mesmos passos: sabem o que querem, escolhem bem, põem por escrito, aproveitam durante a época e decidem com dados se repetem. Aqui estão, por ordem e com o que tem de fazer em cada um.",
  portada: "/guias/pt/como-patrocinar-passo-a-passo.webp",
  portadaAlt:
    "Capa da guia «Como patrocinar uma equipa desportiva passo a passo» com as fases: decidir, escolher, assinar, aproveitar e medir",
  publicada: "2026-12-31",
  actualizada: "2026-12-31",
  resumen: [
    "Comece por saber o que quer conseguir (clientes, imagem ou envolver-se na sua zona) e quanto pode dedicar, em dinheiro ou em espécie.",
    "Escolha um clube cujo público se pareça com os seus clientes, peça uma proposta concreta e ponha tudo por escrito: o que dá, o que recebe, quando e como se mede.",
    "O patrocínio rende se o aproveitar: conte-o no seu negócio e nas suas redes, ofereça algo às famílias e deixe-se ver no clube.",
    "No fim da época, peça um resumo com fotos e links, conte os clientes que lhe chegaram e decida se renova.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "de-relance", antetitulo: "O percurso", titulo: "Os 7 passos de um bom patrocínio" },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "🎯", titulo: "1. O que quer", texto: "Clientes, imagem ou envolver-se na sua zona. Escolha um principal." },
        { icono: "💶", titulo: "2. Quanto pode", texto: "Dinheiro, produto ou serviço. Comece pequeno." },
        { icono: "🔎", titulo: "3. Que clube", texto: "O que junta pessoas parecidas com os seus clientes, perto de si." },
        { icono: "📝", titulo: "4. Por escrito", texto: "O que dá, o que recebe, quando e como se mede." },
        { icono: "📣", titulo: "5. Aproveite", texto: "Conte-o, ofereça algo às famílias e deixe-se ver." },
        { icono: "📏", titulo: "6. Meça", texto: "Um código, um vale ou o cartão de sócio." },
        { icono: "🔁", titulo: "7. Decida se repete", texto: "Com o resumo do clube e os seus números." },
      ],
    },
    {
      tipo: "consejo",
      titulo: "Sabia que…?",
      texto:
        "O patrocínio de camisola mais famoso dos primeiros tempos começou com um truque. Em 1973 a federação alemã não permitia publicidade nas camisolas, por isso a Jägermeister, uma empresa de Wolfenbüttel, a localidade ao lado, e o Eintracht Braunschweig transformaram o veado do logótipo da marca no emblema oficial do clube ([Mast-Jägermeister](https://pressemappe.mast-jaegermeister.de/download/58/downloads/2560/trikotsponsoring_factsheet_20250619_de.pdf?lang=all)). Estrearam-no a 24 de março de 1973 contra o Schalke 04 ([Wikipedia](https://en.wikipedia.org/wiki/Eintracht_Braunschweig)) e em novembro desse ano a federação acabou por permitir a publicidade ([Der Freitag](https://www.freitag.de/autoren/mara-pfeiffer/alles-begann-bei-wormatia-worms)). Um negócio ao lado e o clube da sua zona: a mesma ideia de hoje.",
    },
    { tipo: "apartado", id: "passo-1", antetitulo: "Passo 1", titulo: "Decida o que quer conseguir" },
    {
      tipo: "parrafo",
      texto:
        "Tudo o resto depende disto. Um patrocínio pode servir para coisas diferentes, e não se escolhe o mesmo clube nem se mede da mesma forma para cada uma. **Escolha um objetivo principal**, mesmo que consiga também os outros.",
    },
    {
      tipo: "tabla",
      filas: [
        ["Se o que quer é…", "Procure…", "E meça com…"],
        ["Mais clientes", "Um clube cujas famílias vivam perto do seu negócio e uma oferta para elas", "Um código ou um vale do clube"],
        ["Que o conheçam na sua zona", "Visibilidade: lona, camisola, torneio, redes do clube", "Quantas pessoas veem e se o mencionam"],
        ["Envolver-se na sua zona", "Apoiar a formação, o desporto feminino ou um projeto concreto", "O que se fez com o seu apoio, com fotos"],
      ],
    },
    { tipo: "apartado", id: "passo-2", antetitulo: "Passo 2", titulo: "Defina quanto pode dedicar" },
    {
      tipo: "parrafo",
      texto:
        "Não há tabela: cada clube define o preço conforme o que oferece. Decida antes um máximo e se pode dar **dinheiro, produto ou serviço**, ou uma mistura. Se é o seu primeiro patrocínio, comece com algo pequeno e cresça se funcionar. Explicamos em [quanto custa patrocinar uma equipa de formação](/guias/quanto-custa-patrocinar-uma-equipa-de-formacao), e na [calculadora de rentabilidade](/calculadora-rentabilidad-patrocinio) vê quantos clientes precisa para que lhe saia de graça.",
    },
    { tipo: "apartado", id: "passo-3", antetitulo: "Passo 3", titulo: "Escolha o clube" },
    {
      tipo: "parrafo",
      texto:
        "O melhor clube não é o maior, mas **o que junta pessoas parecidas com os seus clientes e está perto do seu negócio**. Peça os números em separado (jogadores, famílias, público e seguidores), uma proposta concreta com preço e compare dois ou três. Tem as perguntas a fazer e os sinais de alarme em [como escolher que clube patrocinar](/guias/como-escolher-que-clube-patrocinar), e ideias do que pedir segundo o seu setor em [ideias de patrocínio para o seu negócio](/guias/ideias-de-patrocinio-para-empresas-segundo-o-seu-negocio).",
    },
    { tipo: "apartado", id: "passo-4", antetitulo: "Passo 4", titulo: "Ponha por escrito" },
    {
      tipo: "parrafo",
      texto: "Um acordo de palavra acaba em mal-entendidos em junho. Não precisa de um contrato longo, mas tem de dizer o importante:",
    },
    {
      tipo: "checklist",
      titulo: "O que não pode faltar",
      elementos: [
        "Quem assina pelo clube e pela sua empresa.",
        "O que dá (dinheiro, produto ou serviço) e quando se paga, com fatura ou recibo.",
        "O que recebe, com detalhe: onde aparece a sua marca, quantas publicações, que jogos ou eventos e até quando.",
        "Como se usa o seu logótipo: pedem-lhe o ficheiro e mostram-lhe como fica antes de imprimir.",
        "Se na sua publicidade aparecerem jogadores menores, que o clube tenha a autorização das famílias.",
        "Como se mede (código, vale, cartão) e que o clube lhe envie um resumo no fim.",
        "O que acontece se algo não for cumprido, e quando se fala de renovar.",
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "Sobre o IVA, o documento do pagamento e o que pode deduzir, confirme com o seu contabilista. Se for um donativo, a guia de [mecenato desportivo](/guias/mecenato-desportivo-donativos-clubes) explica como funciona.",
    },
    { tipo: "apartado", id: "passo-5", antetitulo: "Passo 5", titulo: "Aproveite durante a época" },
    {
      tipo: "parrafo",
      texto:
        "É aqui que mais empresas ficam aquém: assinam, veem o logótipo e esquecem-se. O patrocínio rende de verdade quando **também é você a contá-lo**.",
    },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "🪧", titulo: "No seu negócio", texto: "Um cartaz na montra ou na caixa: «Orgulhosos patrocinadores do clube». As famílias reconhecem-no." },
        { icono: "📱", titulo: "Nas suas redes", texto: "Partilhe as publicações do clube, a foto com a equipa e os resultados do fim de semana." },
        { icono: "🎟️", titulo: "Para as famílias", texto: "Uma oferta só para o pessoal do clube, anunciada no início e lembrada de vez em quando." },
        { icono: "🤝", titulo: "Em pessoa", texto: "Vá a algum jogo, entregue um prémio ou convide a equipa. Que lhe ponham cara muda muito." },
      ],
    },
    { tipo: "apartado", id: "passo-6", antetitulo: "Passo 6", titulo: "Meça" },
    {
      tipo: "parrafo",
      texto:
        "Se quer saber o que lhe trouxe, decida desde o primeiro dia como vai contar: **um código do clube**, **um vale** que se usa no seu negócio ou **um desconto ao mostrar o cartão de sócio**. Aponte também o que não é venda: quantas vezes a sua marca foi publicada e quantas pessoas havia nos jogos.",
    },
    { tipo: "apartado", id: "passo-7", antetitulo: "Passo 7", titulo: "Decida se repete" },
    {
      tipo: "parrafo",
      texto:
        "No fim da época, peça ao clube um **resumo com fotos e links** do que se fez e ponha-o ao lado dos seus números: o que custou e os clientes que chegaram. Com isso decide se renova igual, se cresce ou se muda algo. E se renovar, faça-o antes de o clube fechar a época seguinte: é quando se encomendam os equipamentos.",
    },
    { tipo: "apartado", id: "calendario", antetitulo: "Quando fazer cada coisa", titulo: "O calendário de um patrocínio" },
    {
      tipo: "tabla",
      filas: [
        ["Quando", "O que fazer"],
        ["Antes do verão", "Falar com os clubes: é quando preparam a época seguinte"],
        ["Verão e setembro", "Assinar, enviar o logótipo e o clube encomendar equipamentos e lonas"],
        ["Durante a época", "Aproveitar: cartazes, redes, oferta para as famílias, algum jogo"],
        ["A meio da época", "Rever com o clube o que se cumpriu e como vai a oferta"],
        ["No fim", "Pedir o resumo, contar resultados e decidir se renova"],
      ],
      nota: "Na maioria das modalidades coletivas de formação, a época vai de setembro a junho. Pergunte ao clube pelo calendário dele.",
    },
    { tipo: "apartado", id: "erros", antetitulo: "Cuidado", titulo: "Erros habituais" },
    { tipo: "error", titulo: "Assinar e esquecer", texto: "Sem que também o conte, o patrocínio rende metade. Dedique um pouco de tempo por mês a aproveitá-lo." },
    { tipo: "error", titulo: "Não saber o que queria", texto: "Se não decidir o objetivo no início, no fim não vai saber se funcionou." },
    { tipo: "error", titulo: "Chegar tarde", texto: "Se falar com o clube em outubro, as camisolas já estão feitas. As melhores opções fecham-se antes de a época começar." },
    {
      tipo: "llamada",
      titulo: "Comece pelo passo 3: procure o seu clube",
      texto:
        "Na ApoyaClub vê os clubes da sua zona, o que oferecem, os seus números e o preço de cada proposta, ou se é a combinar, e escreve-lhes diretamente. Procurar é grátis e não precisa de registo.",
    },
  ],
  preguntas: [
    {
      pregunta: "Como se patrocina uma equipa desportiva?",
      respuesta:
        "Decida o que quer conseguir e quanto pode dedicar, escolha um clube cujo público se pareça com os seus clientes, peça uma proposta concreta, ponha por escrito, aproveite durante a época, meça e decida no fim se renova.",
    },
    {
      pregunta: "É preciso um contrato para patrocinar um clube?",
      respuesta:
        "É muito recomendável, mesmo que seja curto: o que dá e quando, o que recebe com detalhe, como se usa o seu logótipo, como se mede e o que acontece se algo não for cumprido.",
    },
    {
      pregunta: "Qual é o melhor momento para patrocinar um clube?",
      respuesta:
        "Antes de a época começar, quando o clube prepara equipamentos e lonas. Na maioria das modalidades coletivas de formação, isso é entre a primavera e setembro.",
    },
    {
      pregunta: "Como tiro partido de um patrocínio?",
      respuesta:
        "Conte-o também: um cartaz no seu negócio, publicações nas suas redes, uma oferta só para as famílias do clube e deixar-se ver nalgum jogo ou entrega de prémios.",
    },
  ],
  relacionadas: ["como-escolher-que-clube-patrocinar", "quanto-custa-patrocinar-uma-equipa-de-formacao"],
};
