import type { Guia } from "@/lib/guias/tipos";

/**
 * Guia para empresas: ideias de patrocínio segundo o tipo de negócio
 * (Rafael, 31/12/2026). Adaptada da de Espanha, não traduzida: padaria,
 * autoescola, uniformes, categorias de base. O calendário muda: no
 * Brasil a temporada não vai de setembro a junho, por isso «quando
 * propor» fala de perguntar ao clube e das férias de janeiro e julho.
 * Sem números nem leis.
 */
export const ideiasParaOSeuNegocioBr: Guia = {
  slug: "ideias-de-patrocinio-para-empresas-de-acordo-com-o-seu-negocio",
  categoria: "empresas",
  titulo: "Ideias de patrocínio esportivo para o seu negócio: o que pedir ao clube de acordo com o seu ramo",
  tituloSeo: "Ideias de patrocínio esportivo para empresas por tipo de negócio",
  descripcion:
    "O que pedir a um clube se você tem um bar, uma ótica, uma oficina, uma academia ou um curso: ideias por ramo, um exemplo completo e a mensagem para propor.",
  entradilla:
    "Colocar o logo na camisa é a ideia de sempre, mas não é a única nem sempre a melhor. Dependendo do que você vende, há jeitos de patrocinar um clube que aproximam muito mais você das famílias. Aqui estão ideias concretas para nove tipos de negócio, um exemplo completo e a mensagem para propor ao clube.",
  portada: "/guias/br/ideias-para-o-seu-negocio.webp",
  portadaAlt:
    "Capa do guia «Ideias de patrocínio para o seu negócio» com ícones de um bar, uma ótica, uma oficina, uma imobiliária, um curso e uma clínica",
  publicada: "2026-12-31",
  actualizada: "2026-12-31",
  resumen: [
    "Peça ao clube o que os seus clientes enxergam e, se puder, algo que os convide a vir ao seu negócio: um desconto, uma avaliação, um combo.",
    "Cada ramo tem a sua ideia forte: o bar, o lugar das confraternizações do clube; a ótica ou a clínica, um dia de avaliação para a base; a loja de esportes, ser fornecedora dos uniformes.",
    "Combine desde o começo como você vai saber se funciona: um cupom do clube, um vale ou a carteirinha de sócio.",
    "Comece com uma ideia pequena e concreta, e aumente na temporada seguinte se ela trouxe clientes.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "regra", antetitulo: "Antes de escolher", titulo: "A regra: que vejam você e tenham um motivo para vir" },
    {
      tipo: "parrafo",
      texto:
        "Um patrocínio funciona melhor quando faz duas coisas ao mesmo tempo: **que as famílias do clube vejam a sua marca** e **que tenham um motivo para entrar no seu negócio**. O logo resolve a primeira. A segunda vem de uma oferta pensada para elas.",
    },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "👀", titulo: "Que vejam você", texto: "Faixa no campo ou no ginásio, camisa, redes do clube, o torneio da base." },
        { icono: "🚪", titulo: "Que venham", texto: "Um desconto, uma avaliação, um combo ou uma aula grátis só para o pessoal do clube." },
        { icono: "📏", titulo: "Que dê para contar", texto: "Um cupom, um vale ou a carteirinha de sócio: assim você sabe quais clientes chegam pelo clube." },
      ],
    },
    { tipo: "apartado", id: "comercio", antetitulo: "Comércio e alimentação", titulo: "Bares, padarias e lojas de esportes" },
    { tipo: "subtitulo", titulo: "🍽️ Bar, lanchonete ou restaurante" },
    {
      tipo: "lista",
      elementos: [
        "**O que pedir:** que o seu espaço seja o lugar das confraternizações do clube (fim de temporada, depois dos jogos) e o seu nome na faixa do campo.",
        "**Como aproveitar:** um «combo do clube» nos dias de jogo, com preço especial para jogadores e famílias.",
        "**Como saber se funciona:** quantos combos do clube você vende e quantas confraternizações do clube acontecem no seu espaço.",
      ],
    },
    { tipo: "subtitulo", titulo: "🥖 Padaria, hortifrúti ou mercado de bairro" },
    {
      tipo: "lista",
      elementos: [
        "**O que pedir:** oferecer o lanche ou as frutas dos torneios da base, com a sua marca nos saquinhos ou na barraca.",
        "**Como aproveitar:** um vale-desconto dentro do saquinho, para usar na sua loja.",
        "**Como saber se funciona:** os vales que voltam para o seu caixa.",
      ],
    },
    { tipo: "subtitulo", titulo: "👟 Loja de esportes" },
    {
      tipo: "lista",
      elementos: [
        "**O que pedir:** ser a fornecedora dos uniformes ou do material do clube, com o seu nome neles.",
        "**Como aproveitar:** um preço especial para sócios em todo o resto (tênis, roupa, proteções) e um dia para testar material no clube.",
        "**Como saber se funciona:** as vendas feitas com a carteirinha de sócio ou o cupom do clube.",
      ],
    },
    { tipo: "apartado", id: "saude", antetitulo: "Saúde e cuidado", titulo: "Óticas e clínicas" },
    { tipo: "subtitulo", titulo: "👓 Ótica" },
    {
      tipo: "lista",
      elementos: [
        "**O que pedir:** um dia de triagem da visão para os jogadores da base, organizado com o clube, e o seu nome na camisa de treino.",
        "**Como aproveitar:** um desconto para sócios em óculos e lentes, inclusive esportivos.",
        "**Como saber se funciona:** os agendamentos que as famílias fazem depois do dia de triagem e as vendas com o cupom do clube.",
      ],
    },
    { tipo: "subtitulo", titulo: "🩺 Clínica de fisioterapia ou outro centro de saúde" },
    {
      tipo: "lista",
      elementos: [
        "**O que pedir:** dar uma palestra sobre prevenção de lesões para técnicos e famílias, e aparecer nas redes do clube como a clínica de confiança dele.",
        "**Como aproveitar:** uma primeira avaliação com preço especial para jogadores e famílias.",
        "**Como saber se funciona:** os pacientes novos que dizem vir do clube.",
      ],
    },
    {
      tipo: "consejo",
      titulo: "O que um clube mais valoriza",
      texto:
        "Em um clube de base ninguém tem tempo para organizar uma palestra ou um dia de triagem. Se você levar tudo pensado (data, lugar e o que precisa), fica muito mais fácil acontecer, e o seu negócio fica como o que ajudou de verdade.",
    },
    { tipo: "apartado", id: "servicos", antetitulo: "Serviços", titulo: "Oficinas, imobiliárias, cursos e academias" },
    { tipo: "subtitulo", titulo: "🔧 Oficina mecânica" },
    {
      tipo: "lista",
      elementos: [
        "**O que pedir:** o seu nome na faixa do campo e nas publicações do clube antes dos jogos fora de casa.",
        "**Como aproveitar:** uma revisão do carro com preço especial para as famílias que levam os jogadores aos jogos.",
        "**Como saber se funciona:** os orçamentos e serviços com o cupom do clube.",
      ],
    },
    { tipo: "subtitulo", titulo: "🏠 Imobiliária" },
    {
      tipo: "lista",
      elementos: [
        "**O que pedir:** dar nome ao torneio do clube ou às premiações, e aparecer no site e nas redes do clube.",
        "**Como aproveitar:** um estande no torneio e uma avaliação de imóvel sem compromisso para as famílias.",
        "**Como saber se funciona:** os contatos que dizem vir do clube. É um ramo de decisões longas: veja o resultado ao longo da temporada, não no primeiro mês.",
      ],
    },
    { tipo: "subtitulo", titulo: "📚 Curso, escola de idiomas ou autoescola" },
    {
      tipo: "lista",
      elementos: [
        "**O que pedir:** patrocinar as categorias sub-17 e sub-20, que têm a idade dos seus alunos, e uma bolsa para um jogador do clube.",
        "**Como aproveitar:** um desconto na matrícula para jogadores e irmãos.",
        "**Como saber se funciona:** as matrículas feitas com o cupom do clube.",
      ],
    },
    { tipo: "subtitulo", titulo: "🏋️ Academia" },
    {
      tipo: "lista",
      elementos: [
        "**O que pedir:** cuidar da preparação física do time principal ou de uma sessão por mês para a base, com o seu nome na roupa de treino.",
        "**Como aproveitar:** uma mensalidade especial para os pais e mães do clube, que passam horas esperando nos treinos.",
        "**Como saber se funciona:** as matrículas novas com o cupom do clube.",
      ],
    },
    { tipo: "apartado", id: "resumo-ramos", antetitulo: "De relance", titulo: "A ideia forte de cada negócio" },
    {
      tipo: "tabla",
      filas: [
        ["Negócio", "Ideia que costuma funcionar", "Como medir"],
        ["Bar ou restaurante", "Ser o lugar das confraternizações do clube e um combo para famílias", "Combos do clube vendidos"],
        ["Padaria ou mercado", "O lanche dos torneios com um vale dentro", "Vales usados"],
        ["Loja de esportes", "Fornecedora dos uniformes e preço para sócios", "Vendas com a carteirinha"],
        ["Ótica", "Dia de triagem para a base", "Agendamentos e vendas com cupom"],
        ["Fisioterapia ou saúde", "Palestra de prevenção e avaliação especial", "Pacientes que vêm do clube"],
        ["Oficina", "Revisão especial para as famílias que viajam", "Serviços com cupom"],
        ["Imobiliária", "Dar nome ao torneio e um estande", "Contatos ao longo da temporada"],
        ["Curso ou autoescola", "Patrocinar sub-17 e sub-20 e uma bolsa", "Matrículas com cupom"],
        ["Academia", "Preparação física do time e mensalidade para pais", "Matrículas com cupom"],
      ],
      nota: "São ideias para começar. O clube conhece as famílias dele: pergunte o que encaixa melhor.",
    },
    {
      tipo: "parrafo",
      texto:
        "Com o valor que o clube pedir e o que cada cliente deixa, veja na [calculadora de rentabilidade do patrocínio](/calculadora-rentabilidad-patrocinio) quantos clientes você precisa por mês para o patrocínio sair de graça. E antes de decidir com qual clube, confira [como escolher qual clube patrocinar](/guias/como-escolher-qual-clube-patrocinar).",
    },
    { tipo: "apartado", id: "exemplo", antetitulo: "Passo a passo", titulo: "Um exemplo completo: uma ótica e um clube de basquete" },
    {
      tipo: "tabla",
      filas: [
        ["", "Como se faz"],
        ["O negócio", "Uma ótica de bairro. Os clientes são, principalmente, famílias da região."],
        ["O clube", "Um clube de basquete com categorias de base, que treina no ginásio ao lado."],
        ["O combinado", "O nome na camisa de treino da base, um dia de triagem da visão no ginásio no começo da temporada e um desconto para sócios em óculos e lentes."],
        ["O que o clube faz", "Divulga o dia de triagem e o desconto nas redes e no grupo das famílias, e lembra de novo no meio da temporada."],
        ["Como se mede", "Os agendamentos que saem do dia de triagem e as vendas com o cupom do clube."],
        ["No fim da temporada", "O clube manda um resumo com fotos, e a ótica compara clientes e custo para decidir se renova."],
      ],
      nota: "Exemplo inventado para ver como se monta um patrocínio do começo ao fim.",
    },
    { tipo: "apartado", id: "tamanhos", antetitulo: "Sem arriscar", titulo: "Três tamanhos para começar" },
    {
      tipo: "tabla",
      filas: [
        ["Tamanho", "O que inclui", "Para quem"],
        ["Para testar", "Uma oferta para as famílias, divulgada pelo clube nas redes", "Se é o seu primeiro patrocínio ou o clube não conhece você"],
        ["Para ser visto", "O anterior e o seu nome na faixa do campo ou na roupa de treino", "Se você já sabe que as famílias são suas clientes"],
        ["Para ser a referência", "O anterior, a camisa ou o torneio com o seu nome e um dia de triagem ou palestra", "Se você quer ser «o negócio do clube» na região"],
      ],
      nota: "O valor de cada nível quem define é o clube. Comece pelo primeiro e suba se trouxe clientes.",
    },
    { tipo: "apartado", id: "quando", antetitulo: "O momento", titulo: "Quando propor" },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "📅", titulo: "Antes da temporada começar", texto: "Pergunte ao clube quando começam as competições e quando ele encomenda uniformes e faixas: é o melhor momento para entrar." },
        { icono: "☀️", titulo: "Férias de janeiro e julho", texto: "Muitos clubes fazem torneios e colônias de férias. Patrocinar um é um jeito curto e barato de testar." },
        { icono: "🏆", titulo: "Fim de temporada", texto: "Festas e premiações: boa ocasião para estar presente e preparar a temporada seguinte." },
      ],
    },
    { tipo: "apartado", id: "mensagem", antetitulo: "Pronta para enviar", titulo: "A mensagem para propor ao clube" },
    {
      tipo: "parrafo",
      texto:
        "Muitos clubes têm vergonha de pedir e vão adorar que você dê o primeiro passo. Troque o que está entre colchetes e mande por e-mail ou WhatsApp:",
    },
    {
      tipo: "ejemplo",
      titulo: "Mensagem de exemplo",
      lineas: [
        "Oi, sou [nome], da [seu negócio], na [rua ou bairro]. Muitas famílias do clube de vocês são nossas vizinhas e a gente gostaria de apoiar vocês nesta temporada.",
        "Pensamos em [a sua ideia: por exemplo, um desconto para sócios e um dia de triagem para a base] e queríamos saber quais opções de patrocínio vocês têm.",
        "Podemos conversar esta semana? Meu telefone é [telefone].",
      ],
    },
    { tipo: "apartado", id: "erros", antetitulo: "Cuidado", titulo: "Erros para evitar" },
    {
      tipo: "error",
      titulo: "Pedir só o logo na camisa",
      texto: "Aparece, mas não dá a ninguém um motivo para entrar no seu negócio. Inclua sempre algo para as famílias, mesmo que pequeno.",
    },
    {
      tipo: "error",
      titulo: "Uma oferta que ninguém conhece",
      texto: "Se o clube e as redes não falarem do desconto, as famílias não ficam sabendo. Peça que seja divulgado no começo da temporada e lembrado de vez em quando.",
    },
    {
      tipo: "error",
      titulo: "Não combinar como medir",
      texto: "Sem um cupom, um vale ou a carteirinha de sócio, no fim da temporada você não vai saber o que o patrocínio trouxe. Combine isso antes de começar.",
    },
    {
      tipo: "llamada",
      titulo: "Encontre o clube que combina com o seu negócio",
      texto:
        "Na ApoyaClub os clubes da sua região mostram o que oferecem e por quanto, e você pode escrever para eles propondo a sua ideia. Procurar é grátis e não precisa de cadastro.",
    },
  ],
  preguntas: [
    {
      pregunta: "O que uma pequena empresa pode patrocinar em um clube esportivo?",
      respuesta:
        "Além do logo na camisa: a faixa do campo, o torneio da base, o lanche de um torneio, os uniformes, uma palestra ou dia de triagem para os jogadores, ou uma oferta só para as famílias do clube.",
    },
    {
      pregunta: "Qual patrocínio combina com um bar ou restaurante?",
      respuesta:
        "Ser o lugar das confraternizações do clube e oferecer um combo especial para jogadores e famílias nos dias de jogo. É fácil de medir: quantos combos do clube você vende.",
    },
    {
      pregunta: "Como saber se o patrocínio traz clientes?",
      respuesta:
        "Combinando desde o começo um jeito de contar: um cupom do clube, um vale que se usa no seu negócio ou um desconto ao mostrar a carteirinha de sócio.",
    },
    {
      pregunta: "Preciso dar dinheiro ou posso dar produtos ou serviços?",
      respuesta:
        "Dá para combinar. Muitos clubes aceitam material, comida para um torneio ou um serviço em troca de visibilidade. Coloque por escrito do mesmo jeito que se fosse dinheiro.",
    },
  ],
  relacionadas: ["como-escolher-qual-clube-patrocinar", "ideias-de-patrocinio-para-clubes-esportivos"],
};
