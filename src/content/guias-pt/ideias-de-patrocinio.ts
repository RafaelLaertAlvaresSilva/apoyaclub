import type { Guia } from "@/lib/guias/tipos";

/**
 * 50 ideias de patrocínio para clubes desportivos (Portugal) (Rafael,
 * 29/12/2026).
 *
 * Las ideas salen del catálogo de la plataforma (`lib/catalogo-ideas.ts`
 * y `messages/pt/ideas.json`), resumidas y escritas para Portugal:
 * camisola, pavilhão, intervalo, formação, escalões, apoio em espécie,
 * transmissão em direto. Son las mismas que el club encuentra luego en
 * su panel. Sin precios (para eso está la guía de quanto cobrar). Sin
 * datos de terceros.
 */
export const ideiasDePatrocinioPt: Guia = {
  slug: "ideias-de-patrocinio-para-clubes-desportivos",
  categoria: "ideas",
  titulo: "50 ideias de patrocínio para clubes desportivos (por tipo)",
  tituloSeo: "50 ideias de patrocínio para clubes desportivos",
  descripcion:
    "Ideias de patrocínio para clubes desportivos: equipamento, pavilhão, intervalo, redes, formação, torneios, famílias e apoio em espécie. E como escolher as suas.",
  entradilla:
    "A camisola não é a única coisa que um clube pode oferecer. Um torneio, o intervalo dos jogos, as redes, a formação ou um desconto para as famílias também são propostas que uma empresa percebe e paga. Aqui tem cinquenta, arrumadas por tipo.",
  portada: "/guias/pt/ideias-de-patrocinio.webp",
  portadaAlt: "Ideias de patrocínio para clubes desportivos: equipamento, pavilhão e jogos, intervalo, redes, formação, eventos, famílias e apoio em espécie",
  publicada: "2026-12-29",
  actualizada: "2026-12-29",
  resumen: [
    "Um clube pode oferecer muito mais do que a camisola: o pavilhão ou o campo, o intervalo dos jogos, as redes, a formação, torneios, vantagens para as famílias e apoio em espécie.",
    "O ideal é ter entre cinco e dez propostas de tamanhos diferentes, para caberem várias empresas ao mesmo tempo.",
    "Cada proposta deve dizer o que a empresa recebe: onde aparece a marca, quantas vezes e durante quanto tempo.",
    "O preço é cada clube que o define, de acordo com o tamanho, o escalão e o público.",
  ],
  cuerpo: [
    {
      tipo: "parrafo",
      texto:
        "Uma empresa não diz que sim a «colaborar com o clube»: diz que sim a **algo concreto que consegue imaginar**. Por isso convém ter várias propostas, de tamanhos diferentes, para que cada negócio encontre a sua. Aqui tem 50 ideias arrumadas por tipo. Escolha as que encaixam no seu clube e defina as condições.",
    },
    { tipo: "apartado", id: "equipamento", titulo: "Equipamento" },
    {
      tipo: "parrafo",
      texto:
        "A camisola é a primeira coisa em que toda a gente pensa, mas tem mais espaços do que parece, e cada um pode ser de uma empresa diferente.",
    },
    {
      tipo: "lista",
      elementos: [
        "**Frente da camisola de jogo:** o espaço mais visível, o que aparece em cada fotografia e em cada transmissão.",
        "**Costas da camisola:** o segundo espaço mais valioso, e o que melhor se lê da bancada.",
        "**Manga da camisola:** um espaço pequeno e acessível para um comércio da zona que não pode ficar com a frente.",
        "**Calções de jogo:** outro espaço que quase nenhum clube vende, normalmente porque ninguém se lembrou.",
        "**Camisola de treino:** vê-se menos nos jogos, mas usa-se vários dias por semana.",
        "**Fato de treino e mochilas do clube:** o que os atletas levam para a escola, o trabalho e as viagens durante anos.",
      ],
    },
    { tipo: "apartado", id: "pavilhao", titulo: "Pavilhão, campo e jogos" },
    {
      tipo: "parrafo",
      texto:
        "Cada jogo em casa junta as mesmas pessoas durante horas no mesmo sítio: é a montra mais constante do clube.",
    },
    {
      tipo: "lista",
      elementos: [
        "**Lona ou painel publicitário:** publicidade fixa no campo ou no pavilhão, visível em todos os jogos em casa.",
        "**Nome do pavilhão ou do campo:** o recinto leva o nome da empresa em tudo o que o clube publica.",
        "**Marcador ou ecrã:** o sítio para onde toda a gente olha várias vezes por jogo.",
        "**Menções pelo speaker:** o speaker refere a empresa nas equipas iniciais, no intervalo e no fim.",
        "**Banca da empresa num dia de jogo:** uma mesa ou uma pequena banca para o negócio se apresentar pessoalmente.",
        "**Patrocinador de um jogo:** um jogo concreto leva o nome da empresa, com pontapé de saída simbólico e fotografias.",
      ],
    },
    { tipo: "apartado", id: "intervalo", titulo: "O intervalo" },
    {
      tipo: "parrafo",
      texto:
        "Dez ou quinze minutos com todo o público a olhar para o recinto e sem nada para fazer. É tempo que se pode oferecer.",
    },
    {
      tipo: "lista",
      elementos: [
        "**Patrocinador do intervalo:** o intervalo de toda a época leva o nome de uma empresa.",
        "**Sorteio no intervalo:** sorteia-se um produto ou serviço da empresa entre o público.",
        "**O desafio do intervalo:** um espetador tenta um lançamento ou um desafio, com prémio da empresa se conseguir.",
        "**Minijogo da formação:** os mais pequenos jogam uns minutos no recinto principal, com as famílias na bancada.",
        "**Degustação:** uma pastelaria, uma geladaria ou um café distribui amostras ao público.",
        "**Prémio de melhor em campo:** alguém da empresa entra no recinto e entrega o prémio ao melhor jogador ou jogadora.",
      ],
    },
    {
      tipo: "consejo",
      titulo: "O pequeno também vende",
      texto:
        "Um sorteio ou uma degustação no intervalo custam pouco à empresa e são uma boa primeira colaboração. Se correr bem, no ano seguinte é mais fácil propor-lhe algo maior.",
    },
    { tipo: "apartado", id: "redes", titulo: "Redes sociais e transmissões" },
    {
      tipo: "parrafo",
      texto:
        "As redes do clube chegam a famílias, antigos atletas e vizinhos que nem sempre vão ao jogo. E o que se publica pode medir-se.",
    },
    {
      tipo: "lista",
      elementos: [
        "**Publicações semanais com a marca:** um número fixo de publicações por mês em que aparece a empresa.",
        "**Stories durante os jogos:** a empresa acompanha a antevisão, o intervalo e o resultado.",
        "**Empresa da semana:** todas as semanas o clube apresenta um negócio da zona que o apoia.",
        "**Passatempo em conjunto:** o clube sorteia um produto ou serviço da empresa entre os seguidores.",
        "**Patrocinador da transmissão:** se o clube transmite os jogos em direto, nem que seja pelo YouTube ou pelo Facebook, a transmissão tem patrocinador.",
        "**Resumo e melhores momentos:** os vídeos do jogo que se publicam depois, com a marca do patrocinador.",
      ],
    },
    { tipo: "apartado", id: "formacao", titulo: "Formação" },
    {
      tipo: "parrafo",
      texto:
        "A formação é o que mais famílias mobiliza. Muitas empresas gostam de se associar à formação das crianças e dos jovens da sua zona.",
    },
    {
      tipo: "lista",
      elementos: [
        "**Patrocinador da formação:** uma empresa apoia todas as equipas de formação ao mesmo tempo.",
        "**Patrocinador de um escalão:** infantis, iniciados, juvenis: uma empresa fica com uma equipa de formação.",
        "**Empresa amiga da formação:** vários negócios com um contributo pequeno cada um, para quem não pode dar muito.",
        "**Atleta do mês:** um reconhecimento mensal a alguém da formação, entregue pela empresa.",
        "**Palestra para as famílias:** um profissional fala aos pais sobre alimentação, lesões, descanso ou uso do telemóvel.",
        "**Patrocinador da escolinha ou do campo de férias:** a escola do clube, o campo de férias ou as atividades nas escolas.",
      ],
    },
    { tipo: "apartado", id: "eventos", titulo: "Eventos e torneios" },
    {
      tipo: "parrafo",
      texto:
        "Um torneio ou um evento tem data, público e resultado: é o mais fácil de explicar a uma empresa que nunca patrocinou.",
    },
    {
      tipo: "lista",
      elementos: [
        "**O torneio com o nome da empresa:** o torneio do clube leva o nome do patrocinador principal.",
        "**Troféus e medalhas:** a empresa paga-os e aparece neles.",
        "**T-shirts do torneio:** todos os participantes levam uma t-shirt com a marca.",
        "**Patrocinador da final:** o jogo com mais público do torneio, oferecido à parte.",
        "**Comida e bebida do evento:** um café ou um catering trata da comida da gala ou do torneio em troca de visibilidade.",
        "**Dia do clube:** o dia em que jogam todas as equipas e vem toda a gente.",
      ],
    },
    { tipo: "apartado", id: "familias", titulo: "Famílias, sócios e zona" },
    {
      tipo: "parrafo",
      texto:
        "O que mais interessa a um comércio é que as pessoas do clube lhe entrem pela porta. Estas ideias foram pensadas para isso.",
    },
    {
      tipo: "lista",
      elementos: [
        "**Desconto para sócios e famílias:** a empresa faz um preço especial às pessoas do clube, e o clube divulga-o.",
        "**Vantagens do cartão de sócio:** vários comércios dão vantagens a quem mostrar o cartão do clube.",
        "**Vales nos jogos:** vales da empresa distribuídos ao público.",
        "**O clube na montra:** camisola autografada, troféus e o cartaz do próximo jogo na loja do patrocinador.",
        "**Ação solidária em conjunto:** uma recolha de alimentos, brinquedos ou material entre o clube e a empresa.",
        "**Um produto com o emblema do clube:** a pastelaria lança o bolo do clube, a geladaria um sabor com o nome da equipa.",
      ],
    },
    {
      tipo: "consejo",
      titulo: "O desconto para as famílias mede o resultado",
      texto:
        "Se a empresa dá um código ou um desconto só para as pessoas do clube, sabe quantos clientes lhe chegaram graças ao patrocínio. É o melhor argumento para renovar.",
    },
    { tipo: "apartado", id: "em-especie", titulo: "Apoio em espécie" },
    {
      tipo: "parrafo",
      texto:
        "Nem tudo tem de ser dinheiro. Muitas empresas preferem dar o que fazem, e isso poupa ao clube um gasto que teria de qualquer forma.",
    },
    {
      tipo: "lista",
      elementos: [
        "**Fisioterapia ou serviço médico:** tratamento de lesões ou exames médico-desportivos da época.",
        "**Autocarro ou carrinha para as deslocações:** uma empresa de transportes leva a equipa aos jogos fora.",
        "**Fotógrafo ou vídeo:** fotografias e resumos dos jogos em casa todas as semanas.",
        "**Gráfica e reclames:** cartazes, lonas, autocolantes e números das camisolas ao longo do ano.",
        "**Material desportivo:** bolas, cones, coletes e redes para a época.",
        "**Alimentação e alojamento:** sandes para as viagens ou alojamento para torneios fora.",
        "**Contabilidade:** tratar das contas e da papelada do clube.",
        "**Site, informática ou redes:** manter o site do clube ou dar uma ajuda com as publicações.",
      ],
    },
    { tipo: "apartado", id: "como-escolher", antetitulo: "Antes de as oferecer", titulo: "Como escolher e preparar as suas propostas" },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**Escolha entre cinco e dez:** as que conseguem mesmo cumprir com as pessoas e o tempo que o clube tem.",
        "**Misture tamanhos:** alguma pequena ou em espécie para começar, alguma média e uma grande para o patrocinador principal.",
        "**Escreva o que a empresa recebe:** onde aparece a marca, quantas vezes e durante quanto tempo.",
        "**Defina o preço:** de acordo com o clube, o escalão e o público. Veja [quanto cobrar por um patrocínio](/guias/quanto-cobrar-por-um-patrocinio-desportivo).",
        "**Prepare um [dossier](/guias/como-fazer-um-dossier-de-patrocinio-desportivo) para cada empresa** com as propostas que encaixam nela, não com as 50.",
      ],
    },
    {
      tipo: "error",
      titulo: "O erro típico: oferecer só «a camisola»",
      texto:
        "Se só tem um espaço para vender, só pode ter um patrocinador. Com várias propostas de tamanhos diferentes, cabem muitas empresas ao mesmo tempo, e cada uma paga pelo que realmente lhe interessa.",
    },
    {
      tipo: "parrafo",
      texto:
        "Para saber como encontrar as empresas e como falar com elas, veja o guia [como conseguir patrocínio para um clube desportivo](/guias/como-conseguir-patrocinio-para-um-clube-desportivo). E se a empresa preferir apoiar sem contrapartidas publicitárias, o [mecenato desportivo](/guias/mecenato-desportivo-donativos-clubes) pode ser outro caminho.",
    },
    {
      tipo: "llamada",
      titulo: "Mais de 100 ideias, já escritas com os dados do seu clube",
      texto:
        "Na ApoyaClub carrega num botão e recebe ideias de patrocínio adaptadas à sua modalidade. Escolhe as que encaixam, põe-lhes preço e publica-as na página do clube.",
    },
  ],
  preguntas: [
    {
      pregunta: "O que pode um clube desportivo oferecer a um patrocinador?",
      respuesta:
        "Espaços no equipamento, publicidade no pavilhão ou no campo, o intervalo dos jogos, publicações nas redes, a formação, torneios e eventos, vantagens para as famílias do clube e apoio em espécie. O importante é que cada proposta diga o que a empresa recebe.",
    },
    {
      pregunta: "Quantas propostas de patrocínio deve ter um clube?",
      respuesta:
        "Entre cinco e dez, de tamanhos diferentes: alguma pequena ou em espécie para começar, alguma média e uma grande para o patrocinador principal. Assim cabem várias empresas ao mesmo tempo.",
    },
    {
      pregunta: "O que é o patrocínio em espécie?",
      respuesta:
        "É quando a empresa dá o que faz em vez de dinheiro: o transporte, a fisioterapia, a gráfica, o material ou a comida de um torneio. Poupa ao clube um gasto que teria de qualquer forma, e a empresa aparece como parceira.",
    },
    {
      pregunta: "Quanto cobrar por cada ideia de patrocínio?",
      respuesta:
        "Não há uma tabela que sirva para todos: cada clube define os preços de acordo com o tamanho, o escalão e a quantas pessoas chega. No guia sobre quanto cobrar por um patrocínio há um método passo a passo.",
    },
  ],
  relacionadas: [
    "quanto-cobrar-por-um-patrocinio-desportivo",
    "como-fazer-um-dossier-de-patrocinio-desportivo",
    "como-conseguir-patrocinio-para-um-clube-desportivo",
  ],
};
