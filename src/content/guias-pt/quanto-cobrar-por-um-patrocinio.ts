import type { Guia } from "@/lib/guias/tipos";

/**
 * Quanto cobrar por um patrocínio (Portugal) (Rafael, 29/12/2026).
 *
 * Como la de España y la de Brasil, sin tarifas de mercado: no hay
 * ninguna fuente fiable de lo que se paga en el desporto de formação en
 * Portugal. La guía enseña a calcular el valor con los números del
 * propio club. Portugués de Portugal: época, lona, pavilhão,
 * contabilista certificado, níveis principal / oficial / colaborador.
 *
 * Las cifras del ejemplo están marcadas como inventadas y van en
 * «euros» escrito, sin el símbolo (prueba de las guías).
 *
 * IVA (fuente abierta el 29/12/2026): la taxa normal es 23 % en el
 * continente, 22 % en la Madeira y 16 % en los Açores.
 * https://www.pwc.pt/pt/pwcinforfisco/guia-fiscal/2026/iva.html
 * Si el patrocinio de un clube concreto lleva IVA o no depende de su
 * enquadramento: se remite al contabilista certificado.
 */
export const quantoCobrarPorUmPatrocinio: Guia = {
  slug: "quanto-cobrar-por-um-patrocinio-desportivo",
  categoria: "clubes",
  titulo: "Quanto cobrar por um patrocínio: como dar preço ao que o seu clube oferece",
  tituloSeo: "Quanto cobrar por um patrocínio desportivo: como calcular",
  descripcion:
    "Como pôr preço às propostas de patrocínio do seu clube com os vossos números: o que custa cumprir, quantas pessoas veem e o que a empresa ganha.",
  entradilla:
    "«E quanto pedimos?» é a pergunta que mais trava um clube. Se pedir pouco, a empresa não dá valor; se pedir muito sem explicar, não responde. Não há uma tabela oficial, mas há uma forma de chegar a um preço que consegue defender com os seus números.",
  portada: "/guias/pt/quanto-cobrar.webp",
  portadaAlt: "Quanto cobrar por um patrocínio: o custo, o alcance, o que a empresa ganha e os níveis principal, oficial e colaborador",
  publicada: "2026-12-29",
  actualizada: "2026-12-29",
  resumen: [
    "Não há tabela oficial: o preço depende do clube, da terra e do que oferecem. O que pode fazer é calculá-lo com os vossos números.",
    "Comece pelo que custa ao clube cumprir (camisolas, lona, impressão) e some o que precisam de cobrir. Esse é o preço mínimo.",
    "Depois pense em quantas pessoas veem a marca e no que a empresa ganha. É isso que justifica o preço quando o explica.",
    "Monte propostas de vários tamanhos e diga sempre se o preço inclui IVA ou não. Na dúvida, fale com o contabilista certificado do clube.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "nao-ha-tabela", antetitulo: "Antes de mais", titulo: "Não há uma tabela oficial (e ainda bem)" },
    {
      tipo: "parrafo",
      texto:
        "Não existe uma tabela de preços do patrocínio no desporto de formação. A marca na camisola não vale o mesmo num clube com 300 famílias e num com 40, nem em Lisboa e numa vila do interior. Por isso, desconfie de quem lhe diz «o preço de uma lona» sem conhecer o seu clube.",
    },
    {
      tipo: "parrafo",
      texto:
        "A boa notícia é que isso deixa-o definir o preço, desde que o saiba explicar. **Um preço com um porquê convence mais do que um preço baixo sem explicação.**",
    },

    { tipo: "apartado", id: "tres-perguntas", antetitulo: "O método", titulo: "Três perguntas para chegar ao preço" },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**Quanto custa ao clube?** Estampar a marca nas camisolas, fazer a lona, o troféu do torneio. Abaixo disto, o clube perde dinheiro.",
        "**Quantas pessoas veem?** O público dos jogos, os seguidores nas redes, as famílias do clube. É isto que a empresa compra.",
        "**O que ganha a empresa?** Clientes novos, ser conhecida na zona, a imagem de uma empresa que apoia o desporto. É isto que a faz dizer que sim.",
      ],
    },
    { tipo: "subtitulo", titulo: "1. O que custa: o seu preço mínimo" },
    {
      tipo: "parrafo",
      texto:
        "Peça orçamento do que precisam para cumprir: a estampagem da marca, a lona, os coletes, o material do torneio. Some uma margem para o que o clube quer cobrir com o patrocínio (deslocações, arbitragens, inscrições, material). **Esse é o mínimo abaixo do qual não convém descer.**",
    },
    { tipo: "subtitulo", titulo: "2. Quantas pessoas veem" },
    {
      tipo: "parrafo",
      texto:
        "Faça a conta com dados que consegue defender. Para uma lona: o público médio de cada jogo vezes o número de jogos em casa na época. Para as redes: quantas publicações com a marca e quantas pessoas viram cada uma (aparece nas estatísticas da conta profissional do Instagram). Para a camisola: todos os jogos, mais as fotografias que publicam de cada um.",
    },
    {
      tipo: "consejo",
      titulo: "Use só números verdadeiros",
      texto:
        "Se não sabe quantas pessoas vão aos jogos, conte-as em dois ou três jogos. Um número inventado nota-se e tira-lhe credibilidade justamente quando mais precisa dela: na negociação.",
    },
    { tipo: "subtitulo", titulo: "3. O que ganha a empresa" },
    {
      tipo: "parrafo",
      texto:
        "É o que realmente importa à empresa. Se oferece um desconto às famílias do clube, a empresa consegue contar quantos clientes lhe chegam. Na [página para empresas](/para-empresas#calculadora) há uma calculadora em que a empresa vê quantas vendas precisa para recuperar o que paga. Mostre-lha.",
    },

    { tipo: "apartado", id: "exemplo", antetitulo: "Com números", titulo: "Um exemplo passo a passo" },
    {
      tipo: "ejemplo",
      titulo: "Lona no pavilhão do Andebol Clube da Ribeira (números inventados)",
      lineas: [
        "O que custa: a lona, 120 euros (orçamento da gráfica).",
        "O que o clube quer cobrir com ela: as bolas da formação, cerca de 300 euros.",
        "Preço mínimo: 420 euros por época.",
        "",
        "Quem a vê: cerca de 150 pessoas por jogo × 12 jogos em casa = umas 1.800 vezes por época, mais as fotografias de cada jogo nas redes.",
        "O que ganha a empresa: 10 % de desconto para as famílias do clube, para contar quantos clientes chegam.",
        "",
        "Proposta: 450 euros por época (mais IVA, se se aplicar), com a lona, uma menção por mês nas redes e o desconto para as famílias.",
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "Repare que a proposta não diz só «uma lona por 450 euros». Diz o que a empresa recebe, quantas pessoas a vão ver e como pode confirmar que lhe compensa. É isso que faz um preço parecer razoável.",
    },

    { tipo: "apartado", id: "niveis", antetitulo: "Para todas as empresas", titulo: "Vários tamanhos, vários preços" },
    {
      tipo: "parrafo",
      texto:
        "Nem todas as empresas podem pagar o mesmo. Se só tem uma proposta grande, perde a pastelaria; se só tem pequenas, deixa dinheiro na mesa com a maior empresa da terra. O melhor é ter **de três a cinco propostas de tamanhos diferentes**. Se lhe faltarem ideias, veja [50 ideias de patrocínio para clubes desportivos](/guias/ideias-de-patrocinio-para-clubes-desportivos).",
    },
    {
      tipo: "tabla",
      filas: [
        ["Nível", "O que pode incluir", "Para quem"],
        ["Colaborador", "Menção nas redes, o logótipo no site do clube, um sorteio no intervalo", "O comércio que quer experimentar"],
        ["Oficial", "Lona no pavilhão ou no campo, a marca na manga ou nos calções", "A PME da zona"],
        ["Principal", "A marca na frente da camisola, o nome do torneio do clube", "A empresa que quer ser «a do clube»"],
        ["Em espécie", "Material, transporte, lanches ou fisioterapia em troca de visibilidade", "A empresa que prefere dar o que faz"],
      ],
      nota: "Para saber quanto pedir em cada nível a partir do custo da época, use a calculadora de patrocínio.",
    },
    {
      tipo: "parrafo",
      texto:
        "A nossa [calculadora de patrocínio](/calculadora-patrocinio) faz essa divisão por si: indica quanto custa a época e o que já tem, e ela reparte o que falta entre um principal, alguns oficiais e colaboradores, com valores arredondados. Se a empresa preferir apoiar sem publicidade, explique-lhe o [mecenato desportivo](/guias/mecenato-desportivo-donativos-clubes).",
    },

    { tipo: "apartado", id: "detalhes", antetitulo: "Não se esqueça", titulo: "Detalhes que mudam o preço" },
    {
      tipo: "lista",
      elementos: [
        "**O IVA.** Diga sempre se o preço inclui IVA ou se acresce. A taxa normal é de 23 % no continente, 22 % na Madeira e 16 % nos Açores. Se o patrocínio do seu clube leva IVA ou não depende do enquadramento do clube: confirme com o contabilista certificado.",
        "**A duração.** Ponha o preço por época, não «por ano», e diga que meses cobre.",
        "**Várias épocas.** Pode oferecer um preço um pouco melhor a quem assinar duas épocas: dá tranquilidade ao clube.",
        "**O apoio em espécie também tem preço.** Se uma empresa vos dá o autocarro, anote quanto custaria pagá-lo: assim sabe o que dá em troca.",
      ],
    },
    {
      tipo: "error",
      titulo: "Os erros que mais se repetem",
      texto:
        "Pedir «o que puder ajudar» (a empresa não sabe o que fazer e acaba por dar pouco ou nada), pôr o mesmo preço em tudo, baixar o preço à primeira em vez de tirar algo do que oferece, e não dizer o que a empresa recebe em troca.",
    },
    {
      tipo: "consejo",
      titulo: "Se lhe disserem que é caro, não baixe o preço: mude a proposta",
      texto:
        "Ofereça uma versão mais pequena (menos publicações, uma equipa da formação em vez da principal) por menos dinheiro. Assim o preço de cada coisa continua o mesmo e a próxima empresa não lhe pede o desconto.",
    },
    {
      tipo: "checklist",
      titulo: "Antes de enviar os seus preços",
      elementos: [
        "Sei quanto custa cumprir cada proposta.",
        "Os números de público e seguidores são verdadeiros.",
        "Tenho propostas de vários tamanhos.",
        "Cada proposta diz o que a empresa recebe, quantas vezes e até quando.",
        "Digo se o preço inclui IVA.",
        "O preço é por época e diz que meses cobre.",
      ],
    },
    {
      tipo: "llamada",
      titulo: "As suas propostas com preço, prontas a mostrar",
      texto:
        "Na ApoyaClub cria cada proposta de patrocínio com o preço, o que a empresa recebe e a duração, escolhe entre mais de 100 ideias e mostra tudo na página do clube e num dossier para cada empresa.",
    },
  ],
  preguntas: [
    {
      pregunta: "Quanto se cobra por um patrocínio desportivo?",
      respuesta:
        "Não há tabela oficial no desporto de formação: depende do clube, da terra e do que se oferece. O recomendável é calculá-lo com três dados: quanto custa ao clube cumprir, quantas pessoas vão ver a marca e o que ganha a empresa.",
    },
    {
      pregunta: "Quanto cobrar para pôr a marca na camisola?",
      respuesta:
        "Some o custo da estampagem e o que o clube quer cobrir, e pense em quantas pessoas a vão ver: jogos, fotografias e redes de toda a época. A frente da camisola da equipa principal é o espaço mais visível e costuma ser a proposta mais cara do clube.",
    },
    {
      pregunta: "O patrocínio leva IVA?",
      respuesta:
        "Depende do enquadramento do clube. Por isso, diga sempre se o preço inclui IVA ou se acresce, e confirme com o contabilista certificado do clube antes de emitir a primeira fatura.",
    },
    {
      pregunta: "O que faço se a empresa disser que é muito caro?",
      respuesta:
        "Em vez de baixar o preço, ofereça uma proposta mais pequena por menos dinheiro. Assim mantém o valor do que oferece e a empresa pode começar com algo que lhe sirva.",
    },
    {
      pregunta: "É melhor pedir um valor ou deixar a empresa decidir?",
      respuesta:
        "Peça sempre um valor concreto com o que inclui. «O que puder ajudar» deixa a empresa sem saber o que fazer, e quase sempre acaba numa ajuda pequena ou em nenhuma.",
    },
  ],
  relacionadas: [
    "como-fazer-um-dossier-de-patrocinio-desportivo",
    "como-conseguir-patrocinio-para-um-clube-desportivo",
    "mecenato-desportivo-donativos-clubes",
  ],
};
