import type { Guia } from "@/lib/guias/tipos";

/**
 * Guia para empresas: como escolher qual clube patrocinar (Rafael,
 * 31/12/2026). Adaptada da de Espanha, não traduzida: temporada,
 * categorias de base, escolinha, «perto da sua empresa».
 *
 * Sem dados fiscais do Brasil: nota fiscal, recibo e o tratamento do
 * patrocínio dependem de como o clube está constituído e do regime da
 * empresa, por isso remete-se ao contador e à guia da Lei de Incentivo.
 */
export const escolherClubeParaPatrocinarBr: Guia = {
  slug: "como-escolher-qual-clube-patrocinar",
  categoria: "empresas",
  titulo: "Como escolher qual clube esportivo patrocinar: o que conferir, o que perguntar e o que evitar",
  tituloSeo: "Como escolher qual clube esportivo patrocinar: guia para empresas",
  descripcion:
    "Guia para empresas: como escolher o clube esportivo para patrocinar, o que conferir, que perguntas fazer, quais sinais de alerta observar e como comparar propostas.",
  entradilla:
    "Patrocinar um clube esportivo perto da sua empresa pode trazer clientes e boa imagem, mas só se você escolher bem. Este guia ajuda a decidir com critério: o que olhar, o que perguntar antes de assinar e como comparar duas ou três propostas.",
  portada: "/guias/br/escolher-clube.webp",
  portadaAlt:
    "Capa do guia «Como escolher qual clube patrocinar» com quatro pontos: perto dos seus clientes, o público encaixa, números reais e tudo por escrito",
  publicada: "2026-12-31",
  actualizada: "2026-12-31",
  resumen: [
    "Comece pelos seus clientes: escolha um clube cujo público se pareça com eles (famílias com crianças, jovens ou adultos) e que jogue e more perto do seu negócio.",
    "Peça ao clube uma proposta concreta por escrito, com o que você recebe, o valor e até quando, e os números reais: jogadores, famílias, público e seguidores.",
    "Desconfie se ele não der números ou inflar somando grupos, se não houver documento nem contrato, ou se prometer vendas garantidas.",
    "Compare dois ou três clubes com os mesmos critérios, comece com algo pequeno na primeira temporada e peça um resumo no final para decidir se renova.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "seus-clientes", antetitulo: "O ponto de partida", titulo: "Comece pelos seus clientes, não pelo clube" },
    {
      tipo: "parrafo",
      texto:
        "O melhor clube para patrocinar não é o maior nem o que joga melhor: é **o que reúne pessoas parecidas com os seus clientes**. Antes de olhar clubes, pense para quem você vende e onde essas pessoas moram. Com isso claro, a escolha fica muito mais fácil.",
    },
    {
      tipo: "tabla",
      filas: [
        ["Se os seus clientes são…", "Costuma encaixar…", "Por quê"],
        ["Famílias com crianças", "A base: escolinhas e categorias de base", "Atrás de cada jogador há pais, avós e irmãos que vão aos jogos"],
        ["Jovens de 16 a 25 anos", "Categorias sub-17, sub-20 e o adulto", "É a idade dos jogadores e dos amigos deles"],
        ["Adultos que cuidam da saúde", "Grupos de corrida, beach tennis, natação ou máster", "Têm interesses em comum com o seu negócio"],
        ["Público em geral da sua região", "O time principal, se tiver público em casa", "Cada jogo reúne vizinhos no mesmo lugar"],
      ],
      nota: "É uma orientação. O que manda é para quem você vende e quem vai de verdade a esse clube.",
    },
    {
      tipo: "consejo",
      titulo: "Pergunte ao seu redor",
      texto:
        "Seus funcionários, clientes e fornecedores com filhos que praticam esporte sabem quais clubes se movimentam na sua região e quais são bem organizados. É a referência mais confiável que você vai ter.",
    },
    { tipo: "apartado", id: "perto", antetitulo: "A proximidade", titulo: "Perto de verdade: onde joga e onde mora a sua gente" },
    {
      tipo: "parrafo",
      texto:
        "Um patrocínio local funciona porque quem vê a sua marca pode ir ao seu negócio. Confira **onde o clube joga em casa, onde treina e de onde são as famílias**. Um clube do bairro vizinho pode ter metade dos jogadores morando no seu, e um que joga a duas quadras pode vir da cidade inteira.",
    },
    { tipo: "apartado", id: "o-que-pedir", antetitulo: "O que ele precisa mostrar", titulo: "O que um clube sério precisa mostrar" },
    {
      tipo: "checklist",
      titulo: "Peça ao clube",
      elementos: [
        "Uma proposta concreta: o que você recebe (logo, faixa, redes, um torneio…), quanto custa e por quanto tempo.",
        "Os números reais: equipes, jogadores, famílias, público médio por jogo e seguidores nas redes.",
        "O calendário da temporada: quantos jogos em casa e quais eventos estão previstos.",
        "Fotos ou links do que fez com outros patrocinadores, se teve.",
        "Uma pessoa de contato que responda e cuide de cumprir o combinado.",
        "Um documento do pagamento (nota fiscal ou recibo, conforme o clube). Como o patrocínio entra na sua empresa, confirme com o seu contador.",
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "Com os números e o valor, você pode fazer a conta na [calculadora de rentabilidade do patrocínio](/calculadora-rentabilidad-patrocinio): ela diz quantos clientes do clube você precisa por mês para o patrocínio sair de graça.",
    },
    { tipo: "apartado", id: "perguntas-ao-clube", antetitulo: "Antes de assinar", titulo: "As perguntas que vale a pena fazer" },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "Quantas pessoas vão em média a um jogo em casa? Vocês contam ou é um cálculo aproximado?",
        "Onde exatamente vai a minha marca e quantas vezes ela vai aparecer durante a temporada?",
        "O que vocês vão publicar nas redes sobre a minha empresa e quando?",
        "Posso oferecer um desconto às famílias do clube? Como vocês fazem isso chegar a elas?",
        "Quem cuida para que o combinado seja cumprido?",
        "Vocês vão me mandar um resumo no fim da temporada, com fotos e links?",
        "Vocês têm outros patrocinadores? Algum é do meu ramo?",
        "Se na minha publicidade aparecerem jogadores menores de idade, vocês têm a autorização das famílias para usar a imagem deles?",
      ],
    },
    { tipo: "apartado", id: "alertas", antetitulo: "Cuidado", titulo: "Sinais de alerta" },
    {
      tipo: "error",
      titulo: "Não dá números, ou infla",
      texto:
        "Se um clube soma sócios, famílias e seguidores para dizer que alcança milhares de pessoas, está contando várias vezes as mesmas pessoas. Um clube sério dá cada número separado e diz de onde ele sai.",
    },
    {
      tipo: "error",
      titulo: "Você não sabe o que recebe",
      texto:
        "«Vocês ajudam e a gente coloca vocês na camisa» não é uma proposta. Sem o detalhe do quê, onde, quanto e até quando, no fim da temporada você não vai saber se foi cumprido.",
    },
    {
      tipo: "error",
      titulo: "Sem documento nem contrato",
      texto:
        "Pagar sem nota fiscal ou recibo e sem um acordo por escrito deixa você sem justificar o gasto e sem nada para cobrar se algo não for cumprido.",
    },
    {
      tipo: "error",
      titulo: "Promete vendas garantidas",
      texto:
        "Nenhum clube pode garantir clientes. O que ele pode prometer é o que depende dele: onde aparece a sua marca, quantas publicações, quantos jogos e um resumo no final.",
    },
    { tipo: "apartado", id: "comparar", antetitulo: "Com critério", titulo: "Como comparar duas ou três propostas" },
    {
      tipo: "parrafo",
      texto:
        "Se você tem várias opções, coloque uma ao lado da outra e dê de 1 a 3 pontos para cada critério. Não precisa ser exato: serve para ver de relance qual encaixa melhor no seu negócio e não decidir só pelo preço.",
    },
    {
      tipo: "tabla",
      filas: [
        ["Critério", "Clube A", "Clube B", "Clube C"],
        ["Perto dos seus clientes", "3", "2", "1"],
        ["O público se parece com os seus clientes", "2", "3", "2"],
        ["Proposta clara e por escrito", "3", "1", "2"],
        ["Números reais e explicados", "2", "1", "3"],
        ["Preço razoável para o que inclui", "2", "3", "2"],
        ["Total", "12", "10", "10"],
      ],
      nota: "Exemplo inventado para mostrar o método. Mude os critérios se para o seu negócio importar outra coisa.",
    },
    { tipo: "apartado", id: "comecar-pequeno", antetitulo: "Sem risco", titulo: "Comece pequeno e decida com dados" },
    {
      tipo: "parrafo",
      texto:
        "Na primeira temporada você não precisa apostar alto. Uma proposta pequena (uma faixa, uma campanha nas redes, material para a base ou um desconto para as famílias) deixa você ver como o clube trabalha. No final, com o resumo do clube e os clientes que chegaram, você decide se renova ou se aumenta.",
    },
    {
      tipo: "llamada",
      titulo: "Compare clubes perto da sua empresa",
      texto:
        "Na ApoyaClub cada clube mostra o que oferece, por quanto e os seus números. Procurar é grátis, não precisa de cadastro e você escreve direto para o clube.",
    },
  ],
  preguntas: [
    {
      pregunta: "Como escolher qual clube esportivo patrocinar?",
      respuesta:
        "Comece pelos seus clientes: procure um clube cujo público se pareça com eles e que jogue e more perto do seu negócio. Depois peça uma proposta concreta por escrito e os números reais, e compare duas ou três opções com os mesmos critérios.",
    },
    {
      pregunta: "O que pedir a um clube antes de patrocinar?",
      respuesta:
        "O que você recebe, quanto custa e até quando, por escrito; os números (jogadores, famílias, público e seguidores); o calendário da temporada; uma pessoa de contato; um documento do pagamento; e um resumo no final, com fotos e links.",
    },
    {
      pregunta: "É melhor patrocinar a base ou o time principal?",
      respuesta:
        "Depende dos seus clientes. A base aproxima você das famílias com crianças; o time principal, do público que vai aos jogos e dos jovens. Veja para quem você vende e escolha o que reúne pessoas parecidas.",
    },
    {
      pregunta: "Como saber se um clube infla os números?",
      respuesta:
        "Desconfie de um único número enorme de «alcance» que soma sócios, famílias e seguidores: a mesma pessoa conta várias vezes. Peça cada número separado e pergunte como foi contado, por exemplo se o público dos jogos é contado ou estimado no olho.",
    },
  ],
  relacionadas: ["lei-de-incentivo-ao-esporte-para-clubes", "ideias-de-patrocinio-para-clubes-esportivos"],
};
