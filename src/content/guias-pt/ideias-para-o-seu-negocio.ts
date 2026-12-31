import type { Guia } from "@/lib/guias/tipos";

/**
 * Guia para empresas: ideias de patrocínio segundo o tipo de negócio
 * (Rafael, 31/12/2026). Adaptada da de Espanha, não traduzida: café,
 * escola de condução, época, escalões de formação. Sem números nem leis.
 */
export const ideiasParaOSeuNegocioPt: Guia = {
  slug: "ideias-de-patrocinio-para-empresas-segundo-o-seu-negocio",
  categoria: "empresas",
  titulo: "Ideias de patrocínio desportivo para o seu negócio: o que pedir ao clube segundo o seu setor",
  tituloSeo: "Ideias de patrocínio desportivo para empresas segundo o negócio",
  descripcion:
    "O que pedir a um clube se tem um café, uma ótica, uma oficina, um ginásio ou uma escola: ideias por setor, um exemplo completo e a mensagem para o propor.",
  entradilla:
    "Pôr o logótipo na camisola é a ideia de sempre, mas não é a única nem sempre a melhor. Conforme o que vende, há formas de patrocinar um clube que o aproximam muito mais das famílias. Aqui tem ideias concretas para nove tipos de negócio, um exemplo completo e a mensagem para o propor ao clube.",
  portada: "/guias/pt/ideias-para-o-seu-negocio.webp",
  portadaAlt:
    "Capa da guia «Ideias de patrocínio para o seu negócio» com ícones de um café, uma ótica, uma oficina, uma imobiliária, uma escola e uma clínica",
  publicada: "2026-12-31",
  actualizada: "2026-12-31",
  resumen: [
    "Peça ao clube o que os seus clientes veem e, se puder, algo que os convide a vir ao seu negócio: um desconto, uma consulta, um menu.",
    "Cada setor tem a sua ideia forte: o café, o sítio dos convívios do clube; a ótica ou a clínica, uma jornada para a formação; a loja de desporto, ser fornecedora dos equipamentos.",
    "Combine desde o início como vai saber se funciona: um código do clube, um vale ou o cartão de sócio.",
    "Comece por uma ideia pequena e concreta, e alargue-a na época seguinte se lhe trouxe clientes.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "regra", antetitulo: "Antes de escolher", titulo: "A regra: que o vejam e que tenham um motivo para vir" },
    {
      tipo: "parrafo",
      texto:
        "Um patrocínio funciona melhor quando faz duas coisas ao mesmo tempo: **que as famílias do clube vejam a sua marca** e **que tenham um motivo para entrar no seu negócio**. O logótipo resolve a primeira. A segunda consegue-se com uma oferta pensada para elas.",
    },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "👀", titulo: "Que o vejam", texto: "Lona no campo ou no pavilhão, camisola, redes do clube, o torneio da formação." },
        { icono: "🚪", titulo: "Que venham", texto: "Um desconto, uma consulta, um menu ou uma experiência grátis só para o pessoal do clube." },
        { icono: "📏", titulo: "Que se possa contar", texto: "Um código, um vale ou o cartão de sócio: assim sabe que clientes chegam pelo clube." },
      ],
    },
    { tipo: "apartado", id: "comercio", antetitulo: "Comércio e restauração", titulo: "Cafés, alimentação e lojas de desporto" },
    { tipo: "subtitulo", titulo: "☕ Café ou restaurante" },
    {
      tipo: "lista",
      elementos: [
        "**O que pedir:** que o seu espaço seja o sítio dos jantares e convívios do clube (fim de época, depois dos jogos) e o seu nome na lona do campo.",
        "**Como tirar partido:** um «menu do clube» nos dias de jogo, com preço especial para jogadores e famílias.",
        "**Como saber se funciona:** quantos menus do clube serve e quantos convívios do clube se fazem no seu espaço.",
      ],
    },
    { tipo: "subtitulo", titulo: "🥖 Padaria, frutaria ou mercearia do bairro" },
    {
      tipo: "lista",
      elementos: [
        "**O que pedir:** oferecer o lanche ou a fruta dos torneios da formação, com a sua marca nos sacos ou na banca.",
        "**Como tirar partido:** um vale de desconto dentro do saco, para usar na sua loja.",
        "**Como saber se funciona:** os vales que voltam à sua caixa.",
      ],
    },
    { tipo: "subtitulo", titulo: "👟 Loja de desporto" },
    {
      tipo: "lista",
      elementos: [
        "**O que pedir:** ser a fornecedora dos equipamentos ou do material do clube, com o seu nome neles.",
        "**Como tirar partido:** um preço especial para sócios em tudo o resto (sapatilhas, roupa, proteções) e um dia para experimentar material no clube.",
        "**Como saber se funciona:** as vendas feitas com o cartão de sócio ou o código do clube.",
      ],
    },
    { tipo: "apartado", id: "saude", antetitulo: "Saúde e cuidado", titulo: "Óticas e clínicas" },
    { tipo: "subtitulo", titulo: "👓 Ótica" },
    {
      tipo: "lista",
      elementos: [
        "**O que pedir:** uma jornada de rastreio da visão para os jogadores da formação, organizada com o clube, e o seu nome na camisola de treino.",
        "**Como tirar partido:** um desconto para sócios em óculos e lentes, também desportivos.",
        "**Como saber se funciona:** as marcações que as famílias fazem depois da jornada e as vendas com o código do clube.",
      ],
    },
    { tipo: "subtitulo", titulo: "🩺 Clínica de fisioterapia ou outro centro de saúde" },
    {
      tipo: "lista",
      elementos: [
        "**O que pedir:** dar uma palestra de prevenção de lesões a treinadores e famílias, e aparecer nas redes do clube como a sua clínica de confiança.",
        "**Como tirar partido:** uma primeira avaliação a preço especial para jogadores e famílias.",
        "**Como saber se funciona:** os novos pacientes que dizem vir do clube.",
      ],
    },
    {
      tipo: "consejo",
      titulo: "O que um clube mais valoriza",
      texto:
        "Num clube de formação ninguém tem tempo para organizar uma palestra ou uma jornada. Se a levar já pensada (data, sítio e o que precisa), é muito mais fácil que aconteça, e o seu negócio fica como o que ajudou de verdade.",
    },
    { tipo: "apartado", id: "servicos", antetitulo: "Serviços", titulo: "Oficinas, imobiliárias, escolas e ginásios" },
    { tipo: "subtitulo", titulo: "🔧 Oficina" },
    {
      tipo: "lista",
      elementos: [
        "**O que pedir:** o seu nome na lona do campo e nas publicações do clube antes dos jogos fora.",
        "**Como tirar partido:** uma revisão do carro a preço especial para as famílias que levam os jogadores aos jogos.",
        "**Como saber se funciona:** os orçamentos e reparações com o código do clube.",
      ],
    },
    { tipo: "subtitulo", titulo: "🏠 Imobiliária" },
    {
      tipo: "lista",
      elementos: [
        "**O que pedir:** dar nome ao torneio do clube ou aos prémios, e aparecer no site e nas redes do clube.",
        "**Como tirar partido:** uma banca no torneio e uma avaliação de casa sem compromisso para as famílias.",
        "**Como saber se funciona:** os contactos que dizem vir do clube. É um setor de decisões longas: veja o resultado ao longo da época, não no primeiro mês.",
      ],
    },
    { tipo: "subtitulo", titulo: "📚 Centro de explicações ou escola de condução" },
    {
      tipo: "lista",
      elementos: [
        "**O que pedir:** patrocinar os escalões de juniores, que têm a idade dos seus alunos, e uma bolsa para um jogador do clube.",
        "**Como tirar partido:** um desconto na inscrição para jogadores e irmãos.",
        "**Como saber se funciona:** as inscrições feitas com o código do clube.",
      ],
    },
    { tipo: "subtitulo", titulo: "🏋️ Ginásio" },
    {
      tipo: "lista",
      elementos: [
        "**O que pedir:** ocupar-se da preparação física da equipa principal ou de uma sessão por mês para a formação, com o seu nome na roupa de treino.",
        "**Como tirar partido:** uma mensalidade especial para os pais e mães do clube, que passam horas à espera nos treinos.",
        "**Como saber se funciona:** as novas inscrições com o código do clube.",
      ],
    },
    { tipo: "apartado", id: "resumo-setores", antetitulo: "De relance", titulo: "A ideia forte de cada negócio" },
    {
      tipo: "tabla",
      filas: [
        ["Negócio", "Ideia que costuma funcionar", "Como medir"],
        ["Café ou restaurante", "Ser o sítio dos convívios do clube e um menu para famílias", "Menus do clube servidos"],
        ["Alimentação", "O lanche dos torneios com um vale dentro", "Vales usados"],
        ["Loja de desporto", "Fornecedora dos equipamentos e preço para sócios", "Vendas com o cartão"],
        ["Ótica", "Jornada de rastreio para a formação", "Marcações e vendas com código"],
        ["Fisioterapia ou saúde", "Palestra de prevenção e avaliação especial", "Pacientes que vêm do clube"],
        ["Oficina", "Revisão especial para as famílias que viajam", "Reparações com código"],
        ["Imobiliária", "Dar nome ao torneio e uma banca", "Contactos ao longo da época"],
        ["Explicações ou condução", "Patrocinar os juniores e uma bolsa", "Inscrições com código"],
        ["Ginásio", "Preparação física da equipa e mensalidade para pais", "Inscrições com código"],
      ],
      nota: "São ideias para começar. O clube conhece as suas famílias: pergunte-lhe o que encaixa melhor.",
    },
    {
      tipo: "parrafo",
      texto:
        "Com o preço que o clube lhe pedir e o que lhe deixa cada cliente, veja na [calculadora de rentabilidade do patrocínio](/calculadora-rentabilidad-patrocinio) quantos clientes precisa por mês para que lhe saia de graça. E antes de decidir com que clube, reveja [como escolher que clube patrocinar](/guias/como-escolher-que-clube-patrocinar).",
    },
    { tipo: "apartado", id: "exemplo", antetitulo: "Passo a passo", titulo: "Um exemplo completo: uma ótica e um clube de basquetebol" },
    {
      tipo: "tabla",
      filas: [
        ["", "Como se faz"],
        ["O negócio", "Uma ótica de bairro. Os clientes são, sobretudo, famílias da zona."],
        ["O clube", "Um clube de basquetebol com formação, que treina no pavilhão ao lado."],
        ["O combinado", "O nome na camisola de treino da formação, uma jornada de rastreio da visão no pavilhão em outubro e um desconto para sócios em óculos e lentes."],
        ["O que faz o clube", "Anuncia a jornada e o desconto nas redes e no grupo das famílias, e lembra-o em janeiro."],
        ["Como se mede", "As marcações que saem da jornada e as vendas com o código do clube."],
        ["Em junho", "O clube envia-lhe um resumo com fotos, e a ótica compara clientes e custo para decidir se renova."],
      ],
      nota: "Exemplo inventado para ver como se monta um patrocínio do princípio ao fim.",
    },
    { tipo: "apartado", id: "tamanhos", antetitulo: "Sem arriscar", titulo: "Três tamanhos para começar" },
    {
      tipo: "tabla",
      filas: [
        ["Tamanho", "O que inclui", "Para quem"],
        ["Para experimentar", "Uma oferta para as famílias, anunciada pelo clube nas redes", "Se é o seu primeiro patrocínio ou o clube não o conhece"],
        ["Para que o vejam", "O anterior e o seu nome na lona do campo ou na roupa de treino", "Se já sabe que as famílias são suas clientes"],
        ["Para ser a referência", "O anterior, a camisola ou o torneio com o seu nome e uma jornada ou palestra", "Se quer ser «o negócio do clube» na sua zona"],
      ],
      nota: "O preço de cada nível é o clube que o define. Comece pelo primeiro e suba se lhe trouxe clientes.",
    },
    { tipo: "apartado", id: "quando", antetitulo: "O momento", titulo: "Quando propor" },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "📅", titulo: "Antes do início da época", texto: "Na maioria das modalidades coletivas de formação começa em setembro. É quando o clube encomenda equipamentos e lonas: o melhor momento." },
        { icono: "🎄", titulo: "Torneios de Natal e Páscoa", texto: "Muitos clubes organizam torneios de formação nas férias. Patrocinar um é uma forma curta e barata de experimentar." },
        { icono: "🏆", titulo: "Fim de época", texto: "Festas, entregas de prémios e campos de férias: boa ocasião para estar presente e preparar a época seguinte." },
      ],
    },
    { tipo: "apartado", id: "mensagem", antetitulo: "Pronta a enviar", titulo: "A mensagem para propor ao clube" },
    {
      tipo: "parrafo",
      texto:
        "Muitos clubes não se atrevem a pedir e vão gostar que dê o primeiro passo. Mude o que está entre parênteses retos e envie por e-mail ou WhatsApp:",
    },
    {
      tipo: "ejemplo",
      titulo: "Mensagem de exemplo",
      lineas: [
        "Olá, sou [nome], da [o seu negócio], na [rua ou bairro]. Muitas famílias do vosso clube são nossas vizinhas e gostávamos de vos apoiar nesta época.",
        "Tínhamos pensado em [a sua ideia: por exemplo, um desconto para sócios e uma jornada de rastreio para a formação] e gostávamos de saber que opções de patrocínio têm.",
        "Dá-vos jeito falarmos esta semana? O meu telefone é [telefone].",
      ],
    },
    { tipo: "apartado", id: "erros", antetitulo: "Cuidado", titulo: "Erros a evitar" },
    {
      tipo: "error",
      titulo: "Pedir só o logótipo na camisola",
      texto: "Vê-se, mas não dá a ninguém um motivo para entrar no seu negócio. Junte sempre algo para as famílias, mesmo que seja pequeno.",
    },
    {
      tipo: "error",
      titulo: "Uma oferta que ninguém conhece",
      texto: "Se o clube e as redes não falarem do desconto, as famílias não sabem. Peça que seja anunciado no início da época e lembrado de vez em quando.",
    },
    {
      tipo: "error",
      titulo: "Não combinar como medir",
      texto: "Sem um código, um vale ou o cartão de sócio, no fim da época não vai saber o que o patrocínio lhe trouxe. Combine-o antes de começar.",
    },
    {
      tipo: "llamada",
      titulo: "Encontre o clube que encaixa no seu negócio",
      texto:
        "Na ApoyaClub os clubes da sua zona mostram o que oferecem e a que preço, e pode escrever-lhes para propor a sua ideia. Procurar é grátis e não precisa de registo.",
    },
  ],
  preguntas: [
    {
      pregunta: "O que pode patrocinar uma pequena empresa num clube desportivo?",
      respuesta:
        "Além do logótipo na camisola: a lona do campo, o torneio da formação, o lanche de um torneio, os equipamentos, uma palestra ou jornada para os jogadores, ou uma oferta só para as famílias do clube.",
    },
    {
      pregunta: "Que patrocínio convém a um café ou restaurante?",
      respuesta:
        "Ser o sítio dos jantares e convívios do clube e oferecer um menu especial a jogadores e famílias nos dias de jogo. Mede-se facilmente: quantos menus do clube serve.",
    },
    {
      pregunta: "Como sei se o patrocínio me traz clientes?",
      respuesta:
        "Combinando desde o início uma forma de os contar: um código do clube, um vale que se usa no seu negócio ou um desconto ao mostrar o cartão de sócio.",
    },
    {
      pregunta: "Tenho de dar dinheiro ou posso dar produtos ou serviços?",
      respuesta:
        "Pode combinar. Muitos clubes aceitam material, comida para um torneio ou um serviço em troca de visibilidade. Ponha por escrito tal como se fosse dinheiro.",
    },
  ],
  relacionadas: ["como-escolher-que-clube-patrocinar", "ideias-de-patrocinio-para-clubes-desportivos"],
};
