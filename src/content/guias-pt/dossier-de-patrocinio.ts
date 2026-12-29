import type { Guia } from "@/lib/guias/tipos";

/**
 * Como fazer um dossier de patrocínio desportivo (Rafael, 29/12/2026).
 *
 * En portugués de Portugal, para el mercado portugués: niveles
 * principal / oficial / colaborador, época, pavilhão, contacto por
 * teléfono y correo, y las fotos de menores con el derecho a la imagen
 * del Código Civil. Lleva su modelo en Word (public/descargas/, se
 * genera con trabajo/dossier/gen-pt.js en el espacio de trabajo de
 * Claude).
 *
 * Fuentes (abiertas el 29/12/2026):
 * - NapoleonCat, usuarios de Instagram en Portugal, noviembre de 2026:
 *   6,9 millones, el 68,7 % de la población (audiencia publicitaria
 *   estimada por Meta).
 *   https://napoleoncat.com/stats/instagram-users-in-portugal/
 * - Código Civil, art. 79.º, n.º 1: el retrato de una persona no puede
 *   exponerse, reproducirse ni comercializarse sin su consentimiento.
 *   https://www.infopedia.pt/$direito-a-imagem
 */
export const dossierDePatrocinioPt: Guia = {
  slug: "como-fazer-um-dossier-de-patrocinio-desportivo",
  categoria: "clubes",
  titulo: "Como fazer um dossier de patrocínio desportivo (com modelo grátis)",
  tituloSeo: "Dossier de patrocínio desportivo: modelo grátis em Word e exemplo",
  descripcion:
    "Modelo de dossier de patrocínio desportivo em Word, grátis: o que pôr em cada página, como montar os níveis de patrocínio e um exemplo pronto.",
  entradilla:
    "O dossier de patrocínio é o que fica com a empresa depois da conversa: lê-o com calma e mostra-o a quem decide. Não precisa de ser longo nem de ser feito por um designer. Precisa de responder a uma pergunta: o que ganha a empresa se apoiar o seu clube.",
  portada: "/guias/pt/dossier-de-patrocinio.webp",
  portadaAlt: "Dossier de patrocínio desportivo: capa, quem somos, números, propostas de patrocínio e contacto",
  publicada: "2026-12-29",
  actualizada: "2026-12-29",
  resumen: [
    "O dossier de patrocínio é um documento curto que apresenta o clube a uma empresa e mostra o que ela recebe ao patrocinar.",
    "Cinco páginas chegam: capa, quem somos, os números verdadeiros do clube, as propostas de patrocínio e o contacto.",
    "Monte vários níveis de valor, como principal, oficial e colaborador, e mostre a cada empresa só os que encaixam no negócio dela.",
    "Envie-o em PDF depois de falar com a empresa, nunca como primeiro contacto. O modelo em Word deste guia é grátis.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "o-que-e", antetitulo: "O essencial", titulo: "O que é um dossier de patrocínio e para que serve" },
    {
      tipo: "parrafo",
      texto:
        "É o documento que apresenta o clube a uma empresa que o pode patrocinar. Serve para três coisas: a empresa **perceber em dois minutos quem são**, **ver o que pode receber** e ter algo para **mostrar ao sócio ou a quem decide** quando já não está lá.",
    },
    {
      tipo: "parrafo",
      texto:
        "Por isso o dossier não é uma carta a pedir ajuda nem o relatório de atividades do clube. É uma **proposta**: fala menos do que o clube precisa e mais do que a empresa ganha.",
    },

    { tipo: "apartado", id: "pagina-a-pagina", antetitulo: "A estrutura", titulo: "O que pôr, página a página" },
    {
      tipo: "tabla",
      filas: [
        ["Página", "O que leva", "Para quê"],
        ["1. Capa", "Emblema, nome do clube, uma fotografia da equipa e «Proposta de patrocínio para [empresa]»", "Mostrar desde o início que foi feito para ela"],
        ["2. Quem somos", "O clube em poucas linhas: modalidade, anos de história, escalões, onde jogam e o que os distingue", "Dar contexto sem cansar"],
        ["3. Os nossos números", "Equipas, atletas, famílias, jogos em casa, público e seguidores nas redes", "Mostrar a quantas pessoas chega a marca"],
        ["4. As propostas", "Duas ou três propostas que encaixam na empresa, com o que recebe em cada uma", "Escolher algo concreto"],
        ["5. Contacto", "Nome, telemóvel e email de quem trata do patrocínio, e o passo seguinte", "Saber com quem falar"],
      ],
      nota: "Se o clube já tem patrocinadores, ponha os logótipos na página 2 ou 3: dá confiança à empresa ver que outras já vos apoiam.",
    },
    {
      tipo: "consejo",
      titulo: "Descarregue o modelo em Word, grátis",
      texto:
        "[Descarregar o modelo de dossier de patrocínio desportivo (Word)](/descargas/modelo-dossier-patrocinio-desportivo.docx). Tem as cinco páginas prontas a preencher, com caixas de ajuda em cada uma e uma tabela para os números que lembra de onde tirar cada dado. Quando estiver pronto, guarde-o em PDF para enviar. Não precisa de se registar.",
    },

    { tipo: "apartado", id: "numeros", antetitulo: "Os números", titulo: "Que números pôr e onde os encontrar" },
    {
      tipo: "parrafo",
      texto:
        "A empresa quer saber quantas pessoas vão ver a marca. Não precisa de números grandes: precisa de **números verdadeiros**, que ela possa confirmar se for a um jogo.",
    },
    {
      tipo: "tabla",
      filas: [
        ["Dado", "Onde o encontrar"],
        ["Equipas e atletas", "As inscrições na federação ou na associação desta época"],
        ["Famílias", "Os contactos dos sócios ou do grupo das famílias"],
        ["Jogos em casa", "O calendário da competição"],
        ["Público por jogo", "Conte em dois ou três jogos e faça a média"],
        ["Seguidores", "O perfil do clube no Instagram e no Facebook, no dia em que fizer o dossier"],
      ],
    },
    {
      tipo: "consejo",
      titulo: "As redes sociais contam",
      texto:
        "Segundo a NapoleonCat, que usa os números de público da Meta, havia cerca de **6,9 milhões de utilizadores do Instagram em Portugal** em novembro de 2026, perto de 69 % da população. Se o clube publica com regularidade, ponha os seguidores e quantas pessoas viram as publicações dos jogos (aparece nas estatísticas da conta profissional). É uma das contrapartidas que a empresa mais facilmente percebe.",
    },

    { tipo: "apartado", id: "niveis", antetitulo: "As propostas", titulo: "Como montar os níveis de patrocínio" },
    {
      tipo: "parrafo",
      texto:
        "Com três níveis de valor cabem desde a maior empresa da terra até à pastelaria da esquina:",
    },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "🥇", titulo: "Principal", texto: "A marca na frente da camisola de todas as equipas, o nome no torneio do clube e publicações ao longo da época." },
        { icono: "🥈", titulo: "Oficial", texto: "A marca na manga ou nos calções, uma lona no pavilhão ou no campo e menções nas redes." },
        { icono: "🥉", titulo: "Colaborador", texto: "Um desconto para os sócios e as famílias do clube, divulgado nas redes, ou um apoio em espécie." },
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "Para saber quanto pedir em cada nível, use a [calculadora de patrocínio](/calculadora-patrocinio): parte de quanto custa a época do clube e divide o que falta entre o principal, os oficiais e os colaboradores. Para explicar o preço à empresa, veja [quanto cobrar por um patrocínio](/guias/quanto-cobrar-por-um-patrocinio-desportivo). Se a empresa preferir apoiar sem publicidade, explique-lhe o [mecenato desportivo](/guias/mecenato-desportivo-donativos-clubes).",
    },

    { tipo: "apartado", id: "exemplo", antetitulo: "Exemplo", titulo: "Um exemplo de dossier para um clube de andebol" },
    {
      tipo: "parrafo",
      texto:
        "Este é o conteúdo de um dossier de um clube de andebol inventado, preparado para um ginásio da zona. Troque os dados pelos do seu clube: o importante é a forma de contar.",
    },
    {
      tipo: "ejemplo",
      titulo: "Dossier do Andebol Clube da Ribeira para o Ginásio Movimento",
      lineas: [
        "CAPA",
        "Andebol Clube da Ribeira · Proposta de patrocínio para o Ginásio Movimento · Época 2026-2027",
        "",
        "QUEM SOMOS",
        "Clube de andebol da Ribeira, com 7 equipas dos minis aos juniores, masculinas e femininas. Jogamos no pavilhão municipal, a cinco minutos do ginásio.",
        "",
        "OS NOSSOS NÚMEROS",
        "110 atletas · cerca de 180 famílias · jogos em casa quase todos os sábados · 1.400 seguidores no Instagram.",
        "",
        "O QUE LHE PROPOMOS",
        "Oficial · A marca na manga da camisola das 7 equipas e uma lona no pavilhão, durante toda a época.",
        "Colaborador · Uma avaliação física para os atletas no início da época, divulgada nas redes e junto das famílias.",
        "",
        "CONTACTO",
        "Ana Ferreira, direção do clube · 900 000 000 · patrocinio@acribeira.pt",
        "Podemos falar dez minutos na quinta-feira?",
      ],
    },
    {
      tipo: "consejo",
      titulo: "Repare na proposta de colaborador",
      texto:
        "As melhores propostas têm a ver com o negócio da empresa. Uma avaliação física leva clientes ao ginásio; a uma pastelaria encaixa melhor o lanche do torneio, e a uma oficina, a lona do campo.",
    },

    { tipo: "apartado", id: "enviar", antetitulo: "O envio", titulo: "Como enviar o dossier" },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**Primeiro fale com a empresa.** Uma visita, um telefonema ou uma mensagem curta: quem é, de que clube e se pode mostrar uma proposta em dez minutos.",
        "**Depois envie o PDF**, com o nome da empresa na capa. Um PDF de um desconhecido, sem conversa antes, costuma ficar sem resposta.",
        "**Combine o passo seguinte:** uma data para falarem ou um convite para ver um jogo.",
        "**Se não responder numa semana**, envie uma mensagem curta a perguntar se teve oportunidade de ver. Só uma vez.",
      ],
    },
    {
      tipo: "error",
      titulo: "Cuidado com as fotografias de atletas menores",
      texto:
        "O Código Civil diz que o retrato de uma pessoa não pode ser exposto nem reproduzido sem o seu consentimento. Para usar fotografias em que se reconhecem crianças e jovens, peça antes autorização aos pais ou encarregados de educação. Se não a tiver, use fotografias de longe, de costas ou dos atletas seniores.",
    },

    { tipo: "apartado", id: "erros", antetitulo: "Para terminar", titulo: "Os erros que fazem um dossier não resultar" },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "📚", titulo: "Demasiado longo", texto: "Vinte páginas ninguém lê. Cinco, sim." },
        { icono: "🙏", titulo: "Pedir em vez de propor", texto: "«Precisamos de ajuda» não diz o que a empresa recebe." },
        { icono: "🔢", titulo: "Números inflacionados", texto: "Se a empresa for a um jogo e não bater certo, perde a confiança." },
        { icono: "📎", titulo: "PDF sem conversa", texto: "Primeiro fale com a empresa; depois envie o ficheiro." },
        { icono: "🧩", titulo: "Tudo para todos", texto: "Se não foi pensado para o negócio dela, a empresa não encontra o seu lugar." },
      ],
    },
    { tipo: "apartado", id: "na-apoyaclub", antetitulo: "Mais fácil", titulo: "Ou monte o dossier na ApoyaClub" },
    {
      tipo: "parrafo",
      texto:
        "O modelo em Word serve para começar. Se preferir não montar tudo à mão, na [ApoyaClub](/para-clubes) o clube preenche os seus dados uma vez e o dossier é gerado com eles, sempre que precisar:",
    },
    {
      tipo: "lista",
      elementos: [
        "**Mais informação do clube:** quem são, a história, as equipas com o escalão e o nível, a formação (só em totais), o público e as instalações, além dos patrocinadores atuais.",
        "**As propostas com fotografia e preço:** cada oportunidade de patrocínio com o que inclui, o preço e a sua fotografia. Para ter ideias, há mais de 100 já pensadas.",
        "**Um dossier para cada empresa:** escolha que partes e que propostas entram e por que ordem, sem mexer no resto.",
        "**Em PDF e em Word:** o PDF para enviar e o Word para retocar o que quiser.",
        "**Uma ligação para enviar:** o dossier abre no telemóvel da empresa sem ela precisar de conta, e a ligação pode ter data para expirar.",
        "**Um código QR:** na página do contacto, leva a empresa diretamente à página do clube, ao vídeo de apresentação ou à ligação que escolher.",
      ],
    },
    {
      tipo: "llamada",
      titulo: "O seu dossier, sem começar do zero",
      texto:
        "Crie a página do clube, registe as propostas de patrocínio e descarregue um dossier diferente para cada empresa, com os dados do clube sempre atualizados.",
    },
  ],
  preguntas: [
    {
      pregunta: "Há algum modelo de dossier de patrocínio desportivo grátis?",
      respuesta:
        "Sim. Neste guia há um modelo em Word, grátis e sem registo, com as cinco páginas (capa, quem somos, números, propostas e contacto) e caixas de ajuda. Preencha-o, adapte-o a cada empresa e guarde-o em PDF para enviar.",
    },
    {
      pregunta: "Escreve-se dossier ou dossiê?",
      respuesta:
        "As duas formas estão certas em português. Em Portugal usa-se muito «dossier»; no Brasil diz-se também «mídia kit». Todas querem dizer o mesmo: o documento que apresenta o clube e as propostas a uma empresa.",
    },
    {
      pregunta: "Quantas páginas deve ter um dossier de patrocínio?",
      respuesta:
        "Entre quatro e seis costuma chegar: capa, quem somos, números, as propostas para aquela empresa e o contacto. O importante é perceber-se depressa, não ser longo.",
    },
    {
      pregunta: "Ponho os preços no dossier?",
      respuesta:
        "Depende do clube. Há clubes que põem um valor de referência para cada proposta e outros que preferem combiná-lo na conversa. Se puser, que seja o que realmente pedem; se não, deixe claro o que inclui cada proposta.",
    },
    {
      pregunta: "Melhor em PDF ou em Word?",
      respuesta:
        "Para enviar, em PDF: vê-se igual em qualquer telemóvel ou computador e ninguém o altera sem querer. O Word é para si, para o adaptar a cada empresa antes de o converter em PDF.",
    },
  ],
  relacionadas: ["quanto-cobrar-por-um-patrocinio-desportivo", "como-conseguir-patrocinio-para-um-clube-desportivo", "mecenato-desportivo-donativos-clubes"],
};
