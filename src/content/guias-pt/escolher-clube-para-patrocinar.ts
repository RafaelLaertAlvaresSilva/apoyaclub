import type { Guia } from "@/lib/guias/tipos";

/**
 * Guia para empresas: como escolher que clube patrocinar (Rafael,
 * 31/12/2026). Adaptada da de Espanha, não traduzida: época, escalões de
 * formação, equipa sénior, «perto da sua empresa».
 *
 * Sem dados fiscais de Portugal: a fatura e o tratamento do patrocínio ou
 * do donativo dependem do clube e da empresa, por isso remete-se para o
 * contabilista e para a guia de mecenato desportivo.
 */
export const escolherClubeParaPatrocinarPt: Guia = {
  slug: "como-escolher-que-clube-patrocinar",
  categoria: "empresas",
  titulo: "Como escolher que clube desportivo patrocinar: o que verificar, o que perguntar e o que evitar",
  tituloSeo: "Como escolher que clube desportivo patrocinar: guia para empresas",
  descripcion:
    "Guia para empresas: como escolher o clube desportivo a patrocinar, o que verificar, que perguntas fazer, que sinais de alarme vigiar e como comparar propostas.",
  entradilla:
    "Patrocinar um clube desportivo perto da sua empresa pode trazer-lhe clientes e boa imagem, mas só se escolher bem. Esta guia ajuda-o a decidir com critério: o que ver, o que perguntar antes de assinar e como comparar duas ou três propostas.",
  portada: "/guias/pt/escolher-clube.webp",
  portadaAlt:
    "Capa da guia «Como escolher que clube patrocinar» com quatro pontos: perto dos seus clientes, o público encaixa, números reais e tudo por escrito",
  publicada: "2026-12-31",
  actualizada: "2026-12-31",
  resumen: [
    "Comece pelos seus clientes: escolha um clube cujo público se pareça com eles (famílias com crianças, jovens ou adultos) e que jogue e viva perto do seu negócio.",
    "Peça ao clube uma proposta concreta por escrito, com o que recebe, o preço e até quando, e os seus números reais: jogadores, famílias, público e seguidores.",
    "Desconfie se não lhe der números ou os inflacionar somando grupos, se não houver fatura nem contrato, ou se lhe prometer vendas garantidas.",
    "Compare dois ou três clubes com os mesmos critérios, comece com algo pequeno na primeira época e peça um resumo no fim para decidir se renova.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "os-seus-clientes", antetitulo: "O ponto de partida", titulo: "Comece pelos seus clientes, não pelo clube" },
    {
      tipo: "parrafo",
      texto:
        "O melhor clube para patrocinar não é o maior nem o que joga melhor: é **o que junta pessoas parecidas com os seus clientes**. Antes de ver clubes, pense a quem vende e onde vivem. Com isso claro, a escolha fica muito mais fácil.",
    },
    {
      tipo: "tabla",
      filas: [
        ["Se os seus clientes são…", "Costuma encaixar…", "Porquê"],
        ["Famílias com crianças", "A formação: escolinhas e escalões de formação", "Atrás de cada jogador há pais, avós e irmãos que vão aos jogos"],
        ["Jovens dos 16 aos 25 anos", "Escalões de juniores e equipa sénior", "É a idade dos jogadores e dos amigos deles"],
        ["Adultos que cuidam da saúde", "Clubes de corrida, padel, natação ou veteranos", "Partilham interesses com o seu negócio"],
        ["Público em geral da sua zona", "A equipa principal, se tiver público em casa", "Cada jogo junta vizinhos no mesmo sítio"],
      ],
      nota: "É uma orientação. O que manda é a quem vende e quem vai de facto a esse clube.",
    },
    {
      tipo: "consejo",
      titulo: "Pergunte à sua volta",
      texto:
        "Os seus funcionários, clientes e fornecedores com filhos que fazem desporto sabem que clubes se mexem na sua zona e quais estão bem organizados. É a referência mais fiável que vai ter.",
    },
    { tipo: "apartado", id: "perto", antetitulo: "A proximidade", titulo: "Perto a sério: onde joga e onde vive a sua gente" },
    {
      tipo: "parrafo",
      texto:
        "Um patrocínio local funciona porque quem vê a sua marca pode ir ao seu negócio. Verifique **onde o clube joga em casa, onde treina e de onde são as famílias**. Um clube da freguesia ao lado pode ter metade dos jogadores a viver na sua, e um que joga a duas ruas pode vir de toda a cidade.",
    },
    { tipo: "apartado", id: "o-que-pedir", antetitulo: "O que lhe tem de mostrar", titulo: "O que um clube sério lhe deve mostrar" },
    {
      tipo: "checklist",
      titulo: "Peça ao clube",
      elementos: [
        "Uma proposta concreta: o que recebe (logótipo, lona, redes, um torneio…), quanto custa e durante quanto tempo.",
        "Os números reais: equipas, jogadores, famílias, público médio por jogo e seguidores nas redes.",
        "O calendário da época: quantos jogos em casa e que eventos tem previstos.",
        "Fotos ou links do que fez com outros patrocinadores, se os teve.",
        "Uma pessoa de contacto que responda e trate de cumprir o acordado.",
        "Um documento do pagamento (fatura ou recibo). Como se trata o patrocínio ou o donativo na sua empresa, confirme com o seu contabilista.",
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "Com os números e o preço, pode fazer as contas na [calculadora de rentabilidade do patrocínio](/calculadora-rentabilidad-patrocinio): diz-lhe quantos clientes do clube precisa por mês para que o patrocínio lhe saia de graça.",
    },
    { tipo: "apartado", id: "perguntas-ao-clube", antetitulo: "Antes de assinar", titulo: "As perguntas que convém fazer" },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "Quantas pessoas vão em média a um jogo em casa? Contam-nas ou é um cálculo aproximado?",
        "Onde vai exatamente a minha marca e quantas vezes vai ser vista durante a época?",
        "O que vão publicar nas redes sobre a minha empresa e quando?",
        "Posso oferecer um desconto às famílias do clube? Como lho fazem chegar?",
        "Quem trata de que o acordado se cumpra?",
        "Vão enviar-me um resumo no fim da época, com fotos e links?",
        "Têm outros patrocinadores? Algum é do meu setor?",
        "Se na minha publicidade aparecerem jogadores menores, têm a autorização das famílias para usar a imagem deles?",
      ],
    },
    { tipo: "apartado", id: "alarmes", antetitulo: "Cuidado", titulo: "Sinais de alarme" },
    {
      tipo: "error",
      titulo: "Não lhe dá números, ou inflaciona-os",
      texto:
        "Se um clube soma sócios, famílias e seguidores para dizer que chega a milhares de pessoas, está a contar várias vezes as mesmas pessoas. Um clube sério dá-lhe cada número em separado e diz-lhe de onde sai.",
    },
    {
      tipo: "error",
      titulo: "Não sabe o que recebe",
      texto:
        "«Ajudam-nos e pomos-vos na camisola» não é uma proposta. Sem o detalhe do quê, onde, quanto e até quando, no fim da época não vai conseguir saber se foi cumprido.",
    },
    {
      tipo: "error",
      titulo: "Sem documento nem contrato",
      texto:
        "Pagar sem fatura ou recibo e sem um acordo por escrito deixa-o sem justificar a despesa e sem nada a reclamar se algo não for cumprido.",
    },
    {
      tipo: "error",
      titulo: "Promete-lhe vendas garantidas",
      texto:
        "Nenhum clube lhe pode garantir clientes. O que pode prometer é o que depende dele: onde aparece a sua marca, quantas publicações, quantos jogos e um resumo no fim.",
    },
    { tipo: "apartado", id: "comparar", antetitulo: "Com critério", titulo: "Como comparar duas ou três propostas" },
    {
      tipo: "parrafo",
      texto:
        "Se tem várias opções, ponha-as lado a lado e dê de 1 a 3 pontos a cada critério. Não precisa de ser exato: serve para ver de relance qual encaixa melhor no seu negócio e não se deixar levar só pelo preço.",
    },
    {
      tipo: "tabla",
      filas: [
        ["Critério", "Clube A", "Clube B", "Clube C"],
        ["Perto dos seus clientes", "3", "2", "1"],
        ["O público parece-se com os seus clientes", "2", "3", "2"],
        ["Proposta clara e por escrito", "3", "1", "2"],
        ["Números reais e explicados", "2", "1", "3"],
        ["Preço razoável para o que inclui", "2", "3", "2"],
        ["Total", "12", "10", "10"],
      ],
      nota: "Exemplo inventado para mostrar o método. Mude os critérios se ao seu negócio importar outra coisa.",
    },
    { tipo: "apartado", id: "comecar-pequeno", antetitulo: "Sem risco", titulo: "Comece pequeno e decida com dados" },
    {
      tipo: "parrafo",
      texto:
        "Na primeira época não precisa de apostar forte. Uma proposta pequena (uma lona, uma campanha nas redes, material para a formação ou um desconto para as famílias) deixa-o ver como o clube trabalha. No fim, com o resumo do clube e os clientes que lhe chegaram, decide se renova ou se cresce.",
    },
    {
      tipo: "llamada",
      titulo: "Compare clubes perto da sua empresa",
      texto:
        "Na ApoyaClub cada clube mostra o que oferece, a que preço e os seus números. Procurar é grátis, não precisa de registo e escreve diretamente ao clube.",
    },
  ],
  preguntas: [
    {
      pregunta: "Como escolho que clube desportivo patrocinar?",
      respuesta:
        "Comece pelos seus clientes: procure um clube cujo público se pareça com eles e que jogue e viva perto do seu negócio. Depois peça uma proposta concreta por escrito e os números reais, e compare duas ou três opções com os mesmos critérios.",
    },
    {
      pregunta: "O que devo pedir a um clube antes de o patrocinar?",
      respuesta:
        "O que recebe, quanto custa e até quando, por escrito; os números (jogadores, famílias, público e seguidores); o calendário da época; uma pessoa de contacto; um documento do pagamento; e um resumo no fim, com fotos e links.",
    },
    {
      pregunta: "É melhor patrocinar a formação ou a equipa principal?",
      respuesta:
        "Depende dos seus clientes. A formação aproxima-o das famílias com crianças; a equipa principal, do público que vai aos jogos e dos jovens. Veja a quem vende e escolha a que junta pessoas parecidas.",
    },
    {
      pregunta: "Como sei se um clube inflaciona os números?",
      respuesta:
        "Desconfie de um único número enorme de «alcance» que soma sócios, famílias e seguidores: a mesma pessoa conta várias vezes. Peça cada número em separado e pergunte como foi contado, por exemplo se o público dos jogos é contado ou calculado a olho.",
    },
  ],
  relacionadas: ["mecenato-desportivo-donativos-clubes", "ideias-de-patrocinio-para-clubes-desportivos"],
};
