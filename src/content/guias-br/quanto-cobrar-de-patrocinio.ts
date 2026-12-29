import type { Guia } from "@/lib/guias/tipos";

/**
 * Quanto cobrar de patrocínio (Rafael, 29/12/2026).
 *
 * Igual que la de España, sin tarifas de mercado: no hay ninguna fuente
 * fiable de lo que se paga en el deporte de base en Brasil, y cambia
 * mucho de una ciudad a otra. La guía enseña a calcular el valor de
 * cada cota con los números del propio club. No es traducción: cotas
 * master / oficial / apoiador, permuta, temporada, contador.
 *
 * Las cifras del ejemplo están marcadas como inventadas y van en
 * «reais» escrito, sin el símbolo.
 *
 * Sin datos de terceros: los impuestos (nota fiscal, recibo) dependen
 * de cómo esté constituido el club y del municipio, así que se remite
 * al contador en vez de afirmar nada.
 */
export const quantoCobrarDePatrocinio: Guia = {
  slug: "quanto-cobrar-de-patrocinio-esportivo",
  categoria: "clubes",
  titulo: "Quanto cobrar de patrocínio: como dar valor às cotas do seu clube",
  tituloSeo: "Quanto cobrar de patrocínio esportivo: como calcular o valor",
  descripcion:
    "Como definir o valor das cotas de patrocínio do seu clube com os números de vocês: o que custa entregar, quantas pessoas veem e o que a empresa ganha.",
  entradilla:
    "«E quanto a gente pede?» é a pergunta que mais trava um clube. Se pedir pouco, a empresa não valoriza; se pedir muito sem explicar, ela não responde. Não existe uma tabela oficial, mas existe um jeito de chegar a um valor que você consegue defender com os seus números.",
  portada: "/guias/br/quanto-cobrar.webp",
  portadaAlt: "Quanto cobrar de patrocínio: o custo, o alcance, o que a empresa ganha e as cotas master, oficial e apoiador",
  publicada: "2026-12-29",
  actualizada: "2026-12-29",
  resumen: [
    "Não existe tabela oficial: o valor depende do clube, da cidade e do que vocês oferecem. O que dá para fazer é calcular com os seus números.",
    "Comece pelo que custa para o clube entregar (camisas, faixa, impressão) e some o que vocês precisam cobrir. Esse é o valor mínimo.",
    "Depois pense em quantas pessoas veem a marca e no que a empresa ganha. É isso que justifica o valor na hora de explicar.",
    "Monte cotas de tamanhos diferentes, como master, oficial e apoiador, cada uma com o que inclui, quanto custa e por quanto tempo.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "nao-tem-tabela", antetitulo: "Antes de tudo", titulo: "Não existe tabela oficial (e isso é bom)" },
    {
      tipo: "parrafo",
      texto:
        "Não há uma tabela de preços de patrocínio no esporte de base. A marca na camisa não vale o mesmo num clube com 300 famílias e num com 40, nem numa capital e numa cidade do interior. Por isso, desconfie de quem diz «o preço de uma faixa» sem conhecer o seu clube.",
    },
    {
      tipo: "parrafo",
      texto:
        "A parte boa é que isso deixa você definir o valor, desde que saiba explicar. **Um valor com um porquê convence mais do que um valor baixo sem explicação.**",
    },

    { tipo: "apartado", id: "tres-perguntas", antetitulo: "O método", titulo: "Três perguntas para chegar ao valor" },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**Quanto custa para o clube?** Estampar a marca nas camisas, fazer a faixa, o troféu do torneio. Abaixo disso, o clube perde dinheiro.",
        "**Quantas pessoas veem?** O público dos jogos, os seguidores nas redes, as famílias do clube. É isso que a empresa está comprando.",
        "**O que a empresa ganha?** Clientes novos, ser conhecida no bairro, a imagem de uma empresa que apoia o esporte. É isso que faz ela dizer sim.",
      ],
    },
    { tipo: "subtitulo", titulo: "1. O que custa: o seu valor mínimo" },
    {
      tipo: "parrafo",
      texto:
        "Peça orçamento do que vocês precisam para entregar: a estampa da marca, a faixa, os coletes, o material do torneio. Some uma margem para o que o clube quer cobrir com o patrocínio (viagens, arbitragem, inscrições, material). **Esse é o mínimo abaixo do qual não vale a pena descer.**",
    },
    { tipo: "subtitulo", titulo: "2. Quantas pessoas veem" },
    {
      tipo: "parrafo",
      texto:
        "Faça a conta com dados que você consegue defender. Para uma faixa: o público médio de cada jogo vezes o número de jogos em casa na temporada. Para as redes: quantos posts com a marca e quantas pessoas viram cada um (aparece nas estatísticas do perfil profissional do Instagram). Para a camisa: todos os jogos, mais as fotos que vocês postam de cada um.",
    },
    {
      tipo: "consejo",
      titulo: "Use só números reais",
      texto:
        "Se não sabe quantas pessoas vão aos jogos, conte em dois ou três jogos. Um número inventado aparece e tira a sua credibilidade justo quando você mais precisa dela: na negociação.",
    },
    { tipo: "subtitulo", titulo: "3. O que a empresa ganha" },
    {
      tipo: "parrafo",
      texto:
        "É o que de verdade importa para a empresa. Se você oferece um desconto para as famílias do clube, a empresa consegue contar quantos clientes chegam. Na [página para empresas](/para-empresas#calculadora) há uma calculadora em reais em que a empresa vê quantas vendas precisa para recuperar o que investe. Mostre para ela.",
    },

    { tipo: "apartado", id: "exemplo", antetitulo: "Com números", titulo: "Um exemplo passo a passo" },
    {
      tipo: "ejemplo",
      titulo: "Faixa no ginásio do Vôlei Jardim América (números inventados)",
      lineas: [
        "O que custa: a faixa, 350 reais (orçamento da gráfica).",
        "O que o clube quer cobrir com ela: as bolas das categorias de base, cerca de 900 reais.",
        "Valor mínimo: 1.250 reais por temporada.",
        "",
        "Quem vê: cerca de 120 pessoas por jogo × 10 jogos em casa = umas 1.200 vezes no ano, mais as fotos de cada jogo nas redes.",
        "O que a empresa ganha: 10 % de desconto para as famílias do clube, para contar quantos clientes chegam.",
        "",
        "Proposta: 1.400 reais por temporada, com a faixa, uma menção por mês nas redes e o desconto para as famílias.",
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "Repare que a proposta não diz só «uma faixa por 1.400 reais». Diz o que a empresa recebe, quantas pessoas vão ver e como ela pode conferir se vale a pena. É isso que faz um valor parecer justo.",
    },

    { tipo: "apartado", id: "cotas", antetitulo: "Para todas as empresas", titulo: "Cotas de tamanhos diferentes" },
    {
      tipo: "parrafo",
      texto:
        "Nem toda empresa pode pagar o mesmo. Se você só tem uma cota grande, perde a padaria; se só tem pequenas, deixa dinheiro na mesa com a maior empresa da cidade. O melhor é ter **de três a cinco opções de tamanhos diferentes**. Se faltar inspiração, veja [50 ideias de patrocínio para clubes esportivos](/guias/ideias-de-patrocinio-para-clubes-esportivos).",
    },
    {
      tipo: "tabla",
      filas: [
        ["Cota", "O que pode incluir", "Para quem"],
        ["Apoiador", "Menção nas redes, a marca no site do clube, um sorteio no intervalo", "O comércio que quer experimentar"],
        ["Oficial", "Faixa no ginásio ou no campo, a marca na manga ou no short", "A empresa média da região"],
        ["Master", "A marca na frente da camisa, o nome do torneio do clube", "A empresa que quer ser «a do clube»"],
        ["Permuta", "Material, transporte, lanche ou fisioterapia em troca de visibilidade", "A empresa que prefere dar o que faz"],
      ],
      nota: "Para saber quanto pedir em cada cota a partir do custo da temporada, use a calculadora de patrocínio.",
    },
    {
      tipo: "parrafo",
      texto:
        "A nossa [calculadora de patrocínio](/calculadora-patrocinio) faz essa divisão por você: você coloca quanto custa a temporada e o que já tem, e ela distribui o que falta entre um master, alguns oficiais e apoiadores, com valores arredondados.",
    },

    { tipo: "apartado", id: "detalhes", antetitulo: "Não esqueça", titulo: "Detalhes que mudam o valor" },
    {
      tipo: "lista",
      elementos: [
        "**A duração.** Coloque o valor por temporada, não «por ano», e diga quais meses cobre.",
        "**Pagamento.** Diga se é à vista, em parcelas ou por mês, e em que datas. Pix facilita para os dois lados.",
        "**Mais de uma temporada.** Você pode oferecer um valor um pouco melhor para quem fechar duas temporadas: dá tranquilidade ao clube.",
        "**A permuta também tem valor.** Se uma empresa dá o transporte, anote quanto custaria pagar por ele: assim você sabe o que dá em troca.",
        "**Nota fiscal ou recibo.** Depende de como o clube está constituído e da cidade. Antes de fechar, confirme com o contador do clube como emitir e quais impostos se aplicam.",
      ],
    },
    {
      tipo: "error",
      titulo: "Os erros que mais se repetem",
      texto:
        "Pedir «o que você puder ajudar» (a empresa não sabe o que fazer e acaba dando pouco ou nada), colocar o mesmo valor em tudo, baixar o valor na primeira objeção em vez de tirar algo do que oferece, e não dizer o que a empresa recebe em troca.",
    },
    {
      tipo: "consejo",
      titulo: "Se disserem que está caro, não baixe o valor: mude a proposta",
      texto:
        "Ofereça uma versão menor (menos posts, uma categoria de base em vez do time principal) por menos dinheiro. Assim o valor de cada coisa continua o mesmo e a próxima empresa não vai pedir o desconto.",
    },
    {
      tipo: "checklist",
      titulo: "Antes de mandar os seus valores",
      elementos: [
        "Sei quanto custa entregar cada cota.",
        "Os números de público e seguidores são reais.",
        "Tenho cotas de tamanhos diferentes.",
        "Cada cota diz o que a empresa recebe, quantas vezes e até quando.",
        "O valor é por temporada e diz quais meses cobre.",
        "Já sei com o contador como emitir a nota ou o recibo.",
      ],
    },
    {
      tipo: "llamada",
      titulo: "As suas cotas com valor, prontas para mostrar",
      texto:
        "Na ApoyaClub você cria cada cota de patrocínio com o valor, o que a empresa recebe e a duração, escolhe entre mais de 100 ideias e mostra tudo na página do clube e num mídia kit para cada empresa.",
    },
  ],
  preguntas: [
    {
      pregunta: "Quanto se cobra por um patrocínio esportivo?",
      respuesta:
        "Não existe tabela oficial no esporte de base: depende do clube, da cidade e do que se oferece. O recomendável é calcular com três dados: quanto custa para o clube entregar, quantas pessoas vão ver a marca e o que a empresa ganha.",
    },
    {
      pregunta: "Quanto cobrar para colocar a marca na camisa?",
      respuesta:
        "Some o custo da estampa e o que o clube quer cobrir, e pense em quantas pessoas vão ver: jogos, fotos e redes de toda a temporada. A frente da camisa do time principal é o espaço mais visível e costuma ser a cota mais cara do clube.",
    },
    {
      pregunta: "O que são cotas de patrocínio?",
      respuesta:
        "São os pacotes que o clube oferece, cada um com o que inclui e o valor. É comum ter uma cota master (a principal), algumas oficiais e várias de apoiador, além da permuta, em que a empresa paga com produtos ou serviços.",
    },
    {
      pregunta: "O que fazer se a empresa disser que está caro?",
      respuesta:
        "Em vez de baixar o valor, ofereça uma cota menor por menos dinheiro. Assim você mantém o valor do que oferece e a empresa pode começar com algo que caiba no orçamento dela.",
    },
    {
      pregunta: "O clube precisa emitir nota fiscal pelo patrocínio?",
      respuesta:
        "Depende de como o clube está constituído e das regras do município. Antes de fechar o primeiro patrocínio, fale com o contador do clube para saber se emite nota fiscal ou recibo e quais impostos se aplicam.",
    },
  ],
  relacionadas: [
    "como-fazer-midia-kit-para-clube-esportivo",
    "como-conseguir-patrocinio-para-clube-esportivo",
    "lei-de-incentivo-ao-esporte-para-clubes",
  ],
};
