import type { Guia } from "@/lib/guias/tipos";

/**
 * Como fazer um mídia kit para clube esportivo (Rafael, 29/12/2026).
 *
 * En Brasil el «dossier de patrocinio» se busca sobre todo como «mídia
 * kit» o «projeto de patrocínio». No es traducción del de España: cotas
 * master / oficial / apoiador, el envío por WhatsApp y las fotos de
 * menores con la LGPD. Lleva su modelo en Word (public/descargas/, se
 * genera con trabajo/dossier/gen-br.js en el espacio de trabajo de
 * Claude).
 *
 * Fuentes (abiertas el 29/12/2026):
 * - NapoleonCat, usuarios de Instagram en Brasil, noviembre de 2026:
 *   148,4 millones, el 66,2 % de la población (audiencia publicitaria
 *   estimada por Meta).
 *   https://napoleoncat.com/stats/instagram-users-in-brazil/2024/12
 * - LGPD (Lei 13.709/2018), art. 14, § 1º: datos de niños, con el
 *   consentimiento específico y destacado de al menos uno de los padres
 *   o del responsable legal.
 *   https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm
 */
export const midiaKitClubeEsportivo: Guia = {
  slug: "como-fazer-midia-kit-para-clube-esportivo",
  categoria: "clubes",
  titulo: "Como fazer um mídia kit para clube esportivo (com modelo grátis)",
  tituloSeo: "Mídia kit para clube esportivo: modelo grátis em Word e exemplo",
  descripcion:
    "Modelo de mídia kit para clube esportivo em Word, grátis: o que colocar em cada página, como montar as cotas de patrocínio e um exemplo pronto.",
  entradilla:
    "O mídia kit é o que fica com a empresa depois da conversa: ela lê com calma e mostra para quem decide. Não precisa ser longo nem feito por um designer. Precisa responder a uma pergunta: o que a empresa ganha se apoiar o seu clube.",
  portada: "/guias/br/midia-kit.webp",
  portadaAlt: "Mídia kit para clube esportivo: capa, quem somos, números, cotas de patrocínio e contato",
  publicada: "2026-12-29",
  actualizada: "2026-12-29",
  resumen: [
    "O mídia kit (ou dossiê de patrocínio) é um documento curto que apresenta o clube a uma empresa e mostra o que ela recebe ao patrocinar.",
    "Cinco páginas bastam: capa, quem somos, os números reais do clube, as cotas de patrocínio e o contato.",
    "Monte cotas de valores diferentes, como master, oficial e apoiador, e mostre a cada empresa só as que combinam com o negócio dela.",
    "Mande em PDF pelo WhatsApp depois de conversar, nunca como primeira mensagem. O modelo em Word deste guia é grátis.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "o-que-e", antetitulo: "O básico", titulo: "O que é um mídia kit e para que serve" },
    {
      tipo: "parrafo",
      texto:
        "É o documento que apresenta o clube a uma empresa que pode patrocinar. Serve para três coisas: a empresa **entender em dois minutos quem vocês são**, **ver o que pode receber** e ter algo para **mostrar ao sócio ou a quem decide** quando você não está presente.",
    },
    {
      tipo: "parrafo",
      texto:
        "Por isso o mídia kit não é um ofício pedindo ajuda nem a história completa do clube. É uma **proposta**: fala menos do que o clube precisa e mais do que a empresa ganha.",
    },

    { tipo: "apartado", id: "pagina-a-pagina", antetitulo: "A estrutura", titulo: "O que colocar, página por página" },
    {
      tipo: "tabla",
      filas: [
        ["Página", "O que vai", "Para quê"],
        ["1. Capa", "Escudo, nome do clube, uma foto do time e «Proposta de patrocínio para [empresa]»", "Mostrar desde o início que foi feito para ela"],
        ["2. Quem somos", "O clube em poucas linhas: modalidade, anos de história, categorias, onde treinam e o que os torna especiais", "Dar contexto sem cansar"],
        ["3. Nossos números", "Equipes, atletas, famílias, jogos em casa, público e seguidores nas redes", "Mostrar quantas pessoas a marca alcança"],
        ["4. Cotas de patrocínio", "Duas ou três cotas que combinam com a empresa, com o que ela recebe em cada uma", "Ela escolher algo concreto"],
        ["5. Contato", "Nome, WhatsApp e e-mail de quem cuida do patrocínio, e o próximo passo", "Saber com quem falar"],
      ],
      nota: "Se o clube já tem patrocinadores, coloque as marcas deles na página 2 ou 3: dá confiança à empresa ver que outras já apoiam vocês.",
    },
    {
      tipo: "consejo",
      titulo: "Baixe o modelo em Word, grátis",
      texto:
        "[Baixar o modelo de mídia kit para clube esportivo (Word)](/descargas/modelo-midia-kit-clube-esportivo.docx). Tem as cinco páginas prontas para preencher, com quadros de ajuda em cada uma e uma tabela para os números que lembra de onde tirar cada dado. Quando estiver pronto, salve em PDF para enviar. Não precisa se cadastrar.",
    },

    { tipo: "apartado", id: "numeros", antetitulo: "Os números", titulo: "Quais números colocar e onde encontrar" },
    {
      tipo: "parrafo",
      texto:
        "A empresa quer saber quantas pessoas vão ver a marca dela. Não precisa de números grandes: precisa de **números verdadeiros**, que ela possa conferir se for a um jogo.",
    },
    {
      tipo: "tabla",
      filas: [
        ["Dado", "Onde encontrar"],
        ["Equipes e atletas", "As inscrições da temporada ou as fichas da federação"],
        ["Famílias", "Os contatos do grupo de WhatsApp das famílias"],
        ["Jogos em casa", "A tabela do campeonato"],
        ["Público por jogo", "Conte em dois ou três jogos e faça a média"],
        ["Seguidores", "O perfil do clube no Instagram, no dia em que fizer o mídia kit"],
      ],
    },
    {
      tipo: "consejo",
      titulo: "O Instagram conta muito no Brasil",
      texto:
        "Segundo a NapoleonCat, que usa os números de público da Meta, o Brasil tinha cerca de **148 milhões de usuários do Instagram** em novembro de 2026, 66 % da população. Se o clube posta com frequência, coloque os seguidores e quantas pessoas viram os posts dos jogos (aparece nas estatísticas do perfil profissional). É uma das contrapartidas que a empresa mais entende.",
    },

    { tipo: "apartado", id: "cotas", antetitulo: "As cotas", titulo: "Como montar as cotas de patrocínio" },
    {
      tipo: "parrafo",
      texto:
        "Cota é cada pacote de patrocínio, com o que inclui e o valor. Com três faixas cabem desde a maior empresa da cidade até a padaria da esquina:",
    },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "🥇", titulo: "Master", texto: "A marca na frente da camisa de todas as equipes, o nome no torneio do clube e posts ao longo da temporada." },
        { icono: "🥈", titulo: "Oficial", texto: "A marca na manga ou no short, uma faixa no ginásio ou no campo e menções nas redes." },
        { icono: "🥉", titulo: "Apoiador", texto: "Um desconto para as famílias do clube, divulgado nas redes e no grupo de WhatsApp, ou um apoio em produtos." },
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "Para saber quanto pedir em cada cota, use a [calculadora de patrocínio](/calculadora-patrocinio): ela parte de quanto custa a temporada do clube e divide o que falta entre master, oficiais e apoiadores. Para explicar o valor à empresa, veja [quanto cobrar de patrocínio](/guias/quanto-cobrar-de-patrocinio-esportivo).",
    },

    { tipo: "apartado", id: "exemplo", antetitulo: "Exemplo", titulo: "Um exemplo de mídia kit para um clube de vôlei" },
    {
      tipo: "parrafo",
      texto:
        "Este é o conteúdo de um mídia kit de um clube de vôlei inventado, preparado para uma academia do bairro. Troque os dados pelos do seu clube: o importante é a forma de contar.",
    },
    {
      tipo: "ejemplo",
      titulo: "Mídia kit do Vôlei Jardim América para a Academia Movimento",
      lineas: [
        "CAPA",
        "Vôlei Jardim América · Proposta de patrocínio para a Academia Movimento · Temporada 2027",
        "",
        "QUEM SOMOS",
        "Clube de vôlei do bairro Jardim América, com 6 equipes do sub-11 ao sub-17, masculino e feminino. Treinamos no ginásio da escola municipal, a cinco minutos da academia.",
        "",
        "NOSSOS NÚMEROS",
        "90 atletas · cerca de 150 famílias · jogos em casa quase todo sábado · 1.800 seguidores no Instagram.",
        "",
        "COTAS PARA A ACADEMIA MOVIMENTO",
        "Oficial · A marca na manga da camisa das 6 equipes e uma faixa no ginásio, a temporada toda.",
        "Apoiador · Uma avaliação física para os atletas no início da temporada, divulgada nas redes e no grupo das famílias.",
        "",
        "CONTATO",
        "Carla Souza, diretoria do clube · WhatsApp (00) 00000-0000 · patrocinio@voleijardimamerica.com.br",
        "Podemos conversar 10 minutos na quinta-feira?",
      ],
    },
    {
      tipo: "consejo",
      titulo: "Repare na cota de apoiador",
      texto:
        "As melhores propostas têm a ver com o negócio da empresa. Uma avaliação física leva clientes para a academia; para uma padaria combina mais o lanche do torneio, e para uma oficina, a faixa no campo.",
    },

    { tipo: "apartado", id: "enviar", antetitulo: "O envio", titulo: "Como enviar o mídia kit" },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**Primeiro converse.** Uma mensagem curta no WhatsApp ou uma visita: quem você é, de que clube e se pode mostrar uma proposta em 10 minutos.",
        "**Depois mande o PDF**, com o nome da empresa na capa. Um PDF de um desconhecido, sem conversa antes, costuma ficar sem resposta.",
        "**Combine o próximo passo:** uma data para conversar ou um convite para assistir a um jogo.",
        "**Se não responder em uma semana**, mande uma mensagem curta perguntando se conseguiu ver. Só uma vez.",
      ],
    },
    {
      tipo: "error",
      titulo: "Cuidado com as fotos de atletas menores",
      texto:
        "Para usar fotos em que dá para reconhecer crianças e adolescentes, peça antes a autorização dos pais ou responsáveis. A LGPD exige o consentimento específico de pelo menos um deles. Se não tiver, use fotos de longe, de costas ou dos atletas adultos.",
    },

    { tipo: "apartado", id: "erros", antetitulo: "Para terminar", titulo: "Os erros que fazem um mídia kit não funcionar" },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "📚", titulo: "Longo demais", texto: "Vinte páginas ninguém lê. Cinco, sim." },
        { icono: "🙏", titulo: "Pedir em vez de propor", texto: "«Precisamos de ajuda» não diz o que a empresa recebe." },
        { icono: "🔢", titulo: "Números inflados", texto: "Se a empresa for a um jogo e não bater, você perde a confiança." },
        { icono: "📎", titulo: "PDF sem conversa", texto: "Primeiro fale com a empresa; depois mande o arquivo." },
        { icono: "🧩", titulo: "Tudo para todos", texto: "Se não foi pensado para o negócio dela, a empresa não vê o seu lugar." },
      ],
    },
    { tipo: "apartado", id: "na-apoyaclub", antetitulo: "Mais fácil", titulo: "Ou monte o mídia kit na ApoyaClub" },
    {
      tipo: "parrafo",
      texto:
        "O modelo em Word serve para começar. Se preferir não montar tudo à mão, na [ApoyaClub](/para-clubes) o clube preenche os seus dados uma vez e o mídia kit é gerado com eles, quantas vezes precisar:",
    },
    {
      tipo: "lista",
      elementos: [
        "**Mais informação do clube:** quem são, a história, as equipes com a categoria e o nível, as categorias de base (só em totais), o público e as instalações, além dos patrocinadores atuais.",
        "**As cotas com foto e valor:** cada oportunidade de patrocínio com o que inclui, o preço e a sua foto. Para ter ideias, há mais de 100 já pensadas.",
        "**Um mídia kit para cada empresa:** escolha que partes e que cotas entram e em que ordem, sem mexer no resto.",
        "**Em PDF e em Word:** o PDF para enviar e o Word para retocar o que quiser.",
        "**Um link para o WhatsApp:** o mídia kit abre no celular da empresa sem ela precisar de conta, e o link pode ter data para expirar.",
        "**Um QR code:** na página do contato, leva a empresa direto para a página do clube, para o vídeo de apresentação ou para o link que você escolher.",
      ],
    },
    {
      tipo: "llamada",
      titulo: "O seu mídia kit, sem começar do zero",
      texto:
        "Crie a página do clube, cadastre as cotas de patrocínio e baixe um mídia kit diferente para cada empresa, com os dados do clube sempre atualizados.",
    },
  ],
  preguntas: [
    {
      pregunta: "Existe modelo de mídia kit para clube esportivo grátis?",
      respuesta:
        "Sim. Neste guia há um modelo em Word, grátis e sem cadastro, com as cinco páginas (capa, quem somos, números, cotas de patrocínio e contato) e quadros de ajuda. Preencha, adapte para cada empresa e salve em PDF para enviar.",
    },
    {
      pregunta: "Qual a diferença entre mídia kit e projeto de patrocínio?",
      respuesta:
        "Na prática, muitos clubes usam os dois nomes para a mesma coisa: o documento que apresenta o clube e as cotas a uma empresa. Já o projeto para a Lei de Incentivo ao Esporte é outra coisa, com regras e formulários próprios do Ministério do Esporte.",
    },
    {
      pregunta: "Quantas páginas deve ter um mídia kit?",
      respuesta:
        "Entre quatro e seis costuma bastar: capa, quem somos, números, as cotas para aquela empresa e o contato. O importante é ser entendido rápido, não ser longo.",
    },
    {
      pregunta: "Coloco o valor das cotas no mídia kit?",
      respuesta:
        "Depende do clube. Alguns colocam um valor de referência para cada cota e outros preferem combinar na conversa. Se colocar, que seja o que vocês realmente pedem; se não, deixe claro o que cada cota inclui.",
    },
    {
      pregunta: "Posso mandar o mídia kit pelo WhatsApp?",
      respuesta:
        "Sim, em PDF, depois de uma primeira conversa. Mandar o arquivo como primeira mensagem, sem apresentação, costuma ficar sem resposta.",
    },
  ],
  relacionadas: ["quanto-cobrar-de-patrocinio-esportivo", "como-conseguir-patrocinio-para-clube-esportivo", "lei-de-incentivo-ao-esporte-para-clubes"],
};
