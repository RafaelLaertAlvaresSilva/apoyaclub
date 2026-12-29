import type { Guia } from "@/lib/guias/tipos";

/**
 * 50 ideias de patrocínio para clubes esportivos (Rafael, 29/12/2026).
 *
 * Las ideas salen del catálogo de la plataforma (`lib/catalogo-ideas.ts`
 * y `messages/br/ideas.json`), resumidas y escritas para Brasil: camisa,
 * quadra, intervalo, categorias de base, escolinha, permuta, transmissão
 * ao vivo. Son las mismas que el club encuentra luego en su panel. Sin
 * precios: cada club pone los suyos (y para eso está la guía de quanto
 * cobrar). Sin datos de terceros.
 */
export const ideiasDePatrocinio: Guia = {
  slug: "ideias-de-patrocinio-para-clubes-esportivos",
  categoria: "ideas",
  titulo: "50 ideias de patrocínio para clubes esportivos (por tipo)",
  tituloSeo: "50 ideias de patrocínio para clubes esportivos",
  descripcion:
    "Ideias de patrocínio para clubes esportivos: uniforme, ginásio, intervalo, redes, categorias de base, torneios, famílias e permuta. E como escolher as suas.",
  entradilla:
    "A camisa não é a única coisa que um clube pode oferecer. Um torneio, o intervalo dos jogos, as redes, as categorias de base ou um desconto para as famílias também são propostas que uma empresa entende e paga. Aqui estão cinquenta, separadas por tipo.",
  portada: "/guias/br/ideias-de-patrocinio.webp",
  portadaAlt: "Ideias de patrocínio para clubes esportivos: uniforme, ginásio e jogos, intervalo, redes, categorias de base, eventos, famílias e permuta",
  publicada: "2026-12-29",
  actualizada: "2026-12-29",
  resumen: [
    "Um clube pode oferecer muito mais do que a camisa: o ginásio ou o campo, o intervalo dos jogos, as redes, as categorias de base, torneios, vantagens para as famílias e permuta.",
    "O ideal é ter de cinco a dez propostas de tamanhos diferentes, para caberem várias empresas ao mesmo tempo.",
    "Cada proposta precisa dizer o que a empresa recebe: onde a marca aparece, quantas vezes e por quanto tempo.",
    "O valor quem define é cada clube, de acordo com o tamanho, a categoria e o público.",
  ],
  cuerpo: [
    {
      tipo: "parrafo",
      texto:
        "Uma empresa não diz sim para «colaborar com o clube»: diz sim para **algo concreto que ela consegue imaginar**. Por isso vale a pena ter várias propostas, de tamanhos diferentes, para cada negócio encontrar a sua. Aqui estão 50 ideias separadas por tipo. Escolha as que combinam com o seu clube e defina você as condições.",
    },
    { tipo: "apartado", id: "uniforme", titulo: "Uniforme" },
    {
      tipo: "parrafo",
      texto:
        "A camisa é a primeira coisa em que todo mundo pensa, mas tem mais espaços do que parece, e cada um pode ser de uma empresa diferente.",
    },
    {
      tipo: "lista",
      elementos: [
        "**Frente da camisa de jogo:** o espaço mais visível, o que aparece em cada foto e em cada transmissão.",
        "**Costas da camisa:** o segundo espaço mais valioso, e o que melhor se lê da arquibancada.",
        "**Manga da camisa:** um espaço pequeno e acessível para um comércio do bairro que não pode ficar com a frente.",
        "**Short de jogo:** outro espaço que quase nenhum clube vende, normalmente porque ninguém pensou nele.",
        "**Camisa de treino:** aparece menos nos jogos, mas é usada vários dias por semana.",
        "**Agasalho e mochilas do clube:** o que os atletas levam para a escola, o trabalho e as viagens durante anos.",
      ],
    },
    { tipo: "apartado", id: "ginasio", titulo: "Ginásio, campo e jogos" },
    {
      tipo: "parrafo",
      texto:
        "Cada jogo em casa reúne as mesmas pessoas durante horas no mesmo lugar: é a vitrine mais constante do clube.",
    },
    {
      tipo: "lista",
      elementos: [
        "**Faixa ou placa:** publicidade fixa no campo, na quadra ou no ginásio, visível em todos os jogos em casa.",
        "**Nome do ginásio ou do campo:** o espaço leva o nome da empresa em tudo o que o clube publica.",
        "**Placar ou telão:** o lugar para onde todo mundo olha várias vezes por jogo.",
        "**Menções do locutor:** o locutor cita a empresa na escalação, no intervalo e no final.",
        "**Estande da empresa em dia de jogo:** uma mesa ou um pequeno estande para o negócio se apresentar pessoalmente.",
        "**Patrocinador de um jogo:** um jogo específico leva o nome da empresa, com pontapé ou saque inicial e fotos.",
      ],
    },
    { tipo: "apartado", id: "intervalo", titulo: "O intervalo" },
    {
      tipo: "parrafo",
      texto:
        "Dez ou quinze minutos com todo o público olhando para a quadra e sem nada para fazer. É um tempo que dá para oferecer.",
    },
    {
      tipo: "lista",
      elementos: [
        "**Patrocinador do intervalo:** o intervalo de toda a temporada leva o nome de uma empresa.",
        "**Sorteio no intervalo:** sorteia-se um produto ou serviço da empresa entre o público.",
        "**O desafio do intervalo:** um torcedor tenta um arremesso ou um desafio, com prêmio da empresa se acertar.",
        "**Minijogo da base:** os menores jogam alguns minutos na quadra principal, com as famílias na arquibancada.",
        "**Degustação:** uma padaria, uma sorveteria ou uma lanchonete distribui amostras para o público.",
        "**Prêmio de melhor do jogo:** alguém da empresa entra na quadra e entrega o prêmio ao melhor jogador ou jogadora.",
      ],
    },
    {
      tipo: "consejo",
      titulo: "O pequeno também vende",
      texto:
        "Um sorteio ou uma degustação no intervalo custam pouco para a empresa e são uma boa primeira parceria. Se der certo, no ano seguinte fica mais fácil propor algo maior.",
    },
    { tipo: "apartado", id: "redes", titulo: "Redes sociais e transmissões" },
    {
      tipo: "parrafo",
      texto:
        "As redes do clube chegam a famílias, ex-atletas e vizinhos que nem sempre vão ao jogo. E o que se publica dá para medir.",
    },
    {
      tipo: "lista",
      elementos: [
        "**Posts semanais com a marca:** um número fixo de posts por mês em que a empresa aparece.",
        "**Stories durante os jogos:** a empresa acompanha o pré-jogo, o intervalo e o resultado.",
        "**Empresa da semana:** toda semana o clube apresenta um negócio do bairro que apoia o clube.",
        "**Sorteio em conjunto:** o clube sorteia um produto ou serviço da empresa entre os seguidores.",
        "**Patrocinador da transmissão:** se o clube transmite os jogos, mesmo que seja pelo YouTube ou pelo Instagram, a transmissão tem patrocinador.",
        "**Melhores momentos:** os vídeos do jogo que se publicam depois, com a marca do patrocinador.",
      ],
    },
    { tipo: "apartado", id: "base", titulo: "Categorias de base" },
    {
      tipo: "parrafo",
      texto:
        "A base é o que mais mobiliza famílias. Muitas empresas gostam de se associar à formação das crianças e dos adolescentes da região.",
    },
    {
      tipo: "lista",
      elementos: [
        "**Patrocinador da base:** uma empresa apoia todas as categorias de base ao mesmo tempo.",
        "**Patrocinador de uma categoria:** sub-11, sub-13, sub-15: uma empresa fica com uma categoria.",
        "**Empresa amiga da base:** vários negócios com um valor pequeno cada um, para quem não pode investir muito.",
        "**Atleta do mês:** um reconhecimento mensal para alguém da base, entregue pela empresa.",
        "**Palestra para as famílias:** um profissional fala aos pais sobre alimentação, lesões, descanso ou uso do celular.",
        "**Patrocinador da escolinha ou da colônia de férias:** a escolinha do clube, a colônia de férias ou as atividades nas escolas.",
      ],
    },
    { tipo: "apartado", id: "eventos", titulo: "Eventos e torneios" },
    {
      tipo: "parrafo",
      texto:
        "Um torneio ou um evento tem data, público e resultado: é o mais fácil de explicar para uma empresa que nunca patrocinou.",
    },
    {
      tipo: "lista",
      elementos: [
        "**O torneio com o nome da empresa:** o torneio do clube leva o nome do patrocinador principal.",
        "**Troféus e medalhas:** a empresa paga e aparece neles.",
        "**Camisetas do torneio:** todos os participantes levam uma camiseta com a marca.",
        "**Patrocinador da final:** o jogo com mais público do torneio, oferecido à parte.",
        "**Comida e bebida do evento:** uma lanchonete ou um buffet cuida da comida da festa ou do torneio em troca de visibilidade.",
        "**Dia do clube:** o dia em que jogam todas as equipes e vem todo mundo.",
      ],
    },
    { tipo: "apartado", id: "familias", titulo: "Famílias, sócios e bairro" },
    {
      tipo: "parrafo",
      texto:
        "O que mais interessa a um comércio é que as pessoas do clube entrem pela porta dele. Estas ideias foram pensadas para isso.",
    },
    {
      tipo: "lista",
      elementos: [
        "**Desconto para sócios e famílias:** a empresa faz um preço especial para as pessoas do clube, e o clube divulga.",
        "**Vantagens da carteirinha de sócio:** vários comércios dão vantagens a quem mostrar a carteirinha do clube.",
        "**Cupons nos jogos:** vales da empresa distribuídos para o público.",
        "**O clube na vitrine:** camisa autografada, troféus e o cartaz do próximo jogo na loja do patrocinador.",
        "**Ação solidária em conjunto:** uma arrecadação de alimentos, brinquedos ou material entre o clube e a empresa.",
        "**Um produto com o escudo do clube:** a padaria lança o pão do clube, a sorveteria um sabor com o nome do time.",
      ],
    },
    {
      tipo: "consejo",
      titulo: "O desconto para as famílias mede o resultado",
      texto:
        "Se a empresa dá um código ou um desconto só para as pessoas do clube, ela sabe quantos clientes chegaram graças ao patrocínio. É o melhor argumento para renovar.",
    },
    { tipo: "apartado", id: "permuta", titulo: "Permuta" },
    {
      tipo: "parrafo",
      texto:
        "Nem tudo precisa ser dinheiro. Muitas empresas preferem dar o que fazem, e isso poupa ao clube um gasto que ele teria de qualquer jeito.",
    },
    {
      tipo: "lista",
      elementos: [
        "**Fisioterapia ou atendimento médico:** cuidado com lesões ou avaliações no início da temporada.",
        "**Ônibus ou van para as viagens:** uma empresa de transporte leva a equipe aos jogos fora de casa.",
        "**Fotógrafo ou vídeo:** fotos e melhores momentos dos jogos em casa toda semana.",
        "**Gráfica e comunicação visual:** cartazes, faixas, adesivos e números das camisas ao longo do ano.",
        "**Material esportivo:** bolas, cones, coletes e redes para a temporada.",
        "**Alimentação e hospedagem:** lanches para as viagens ou hospedagem para torneios fora.",
        "**Contabilidade:** cuidar das contas e da papelada do clube.",
        "**Site, informática ou redes:** manter o site do clube ou ajudar com os posts.",
      ],
    },
    { tipo: "apartado", id: "como-escolher", antetitulo: "Antes de oferecer", titulo: "Como escolher e preparar as suas propostas" },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**Escolha de cinco a dez:** as que vocês realmente conseguem cumprir com as pessoas e o tempo que o clube tem.",
        "**Misture tamanhos:** alguma pequena ou de permuta para começar, alguma média e uma grande para o patrocinador master.",
        "**Escreva o que a empresa recebe:** onde a marca aparece, quantas vezes e por quanto tempo.",
        "**Defina o valor você mesmo:** de acordo com o clube, a categoria e o público. Veja [quanto cobrar de patrocínio](/guias/quanto-cobrar-de-patrocinio-esportivo).",
        "**Prepare um [mídia kit](/guias/como-fazer-midia-kit-para-clube-esportivo) para cada empresa** com as propostas que combinam com ela, não com as 50.",
      ],
    },
    {
      tipo: "error",
      titulo: "O erro típico: oferecer só «a camisa»",
      texto:
        "Se você só tem um espaço para vender, só pode ter um patrocinador. Com várias propostas de tamanhos diferentes, cabem muitas empresas ao mesmo tempo, e cada uma paga pelo que realmente interessa a ela.",
    },
    {
      tipo: "parrafo",
      texto:
        "Para saber como encontrar as empresas e como falar com elas, veja o guia [como conseguir patrocínio para clube esportivo](/guias/como-conseguir-patrocinio-para-clube-esportivo). E se o clube tem um projeto social ou de formação, a [Lei de Incentivo ao Esporte](/guias/lei-de-incentivo-ao-esporte-para-clubes) pode ser outro caminho.",
    },
    {
      tipo: "llamada",
      titulo: "Mais de 100 ideias, já escritas com os dados do seu clube",
      texto:
        "Na ApoyaClub você aperta um botão e recebe ideias de patrocínio adaptadas à sua modalidade. Escolhe as que combinam, coloca o valor e publica na página do clube.",
    },
  ],
  preguntas: [
    {
      pregunta: "O que um clube esportivo pode oferecer a um patrocinador?",
      respuesta:
        "Espaços no uniforme, publicidade no ginásio ou no campo, o intervalo dos jogos, posts nas redes, as categorias de base, torneios e eventos, vantagens para as famílias do clube e permuta. O importante é que cada proposta diga o que a empresa recebe.",
    },
    {
      pregunta: "Quantas propostas de patrocínio um clube deve ter?",
      respuesta:
        "De cinco a dez, de tamanhos diferentes: alguma pequena ou de permuta para começar, alguma média e uma grande para o patrocinador master. Assim cabem várias empresas ao mesmo tempo.",
    },
    {
      pregunta: "O que é permuta no patrocínio esportivo?",
      respuesta:
        "É quando a empresa dá o que faz em vez de dinheiro: o transporte, a fisioterapia, a gráfica, o material ou a comida de um torneio. Poupa ao clube um gasto que ele teria de qualquer forma, e a empresa aparece como parceira.",
    },
    {
      pregunta: "Quanto cobrar por cada ideia de patrocínio?",
      respuesta:
        "Não existe uma tabela que sirva para todos: cada clube define os valores de acordo com o tamanho, a categoria e quantas pessoas alcança. No guia sobre quanto cobrar de patrocínio há um método passo a passo.",
    },
  ],
  relacionadas: [
    "quanto-cobrar-de-patrocinio-esportivo",
    "como-fazer-midia-kit-para-clube-esportivo",
    "como-conseguir-patrocinio-para-clube-esportivo",
  ],
};
