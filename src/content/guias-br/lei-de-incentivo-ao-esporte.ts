import type { Guia } from "@/lib/guias/tipos";

/**
 * Lei de Incentivo ao Esporte para clubes (Rafael, 27/12/2026).
 *
 * Es la búsqueda de financiación más grande del deporte en Brasil. Se
 * explica la ley nueva (permanente desde noviembre de 2025) y se deja
 * claro lo que muchos no saben: tener el proyecto aprobado no trae el
 * dinero, hay que encontrar a las empresas, y la mayoría de los
 * comercios pequeños (Simples Nacional, MEI) no pueden deducir. Ahí
 * entra el patrocinio directo y ApoyaClub.
 *
 * Fuentes (abiertas el 27/12/2026):
 * - Lei Complementar nº 222, de 26/11/2025: art. 4º (proponente,
 *   patrocínio y doação), art. 5º y 3º §2º (vinculados), art. 6º (níveis;
 *   §2º prohibido pagar a atletas profesionales), art. 9º (PJ do lucro
 *   real 3%, 4% inclusión social; PF 7%), art. 11 (conta no Banco do
 *   Brasil o Caixa), art. 15 y 24 (estados y municipios), art. 19
 *   (prestação de contas), art. 23 (PJ 2% hasta 2027).
 *   https://planalto.gov.br/ccivil_03/leis/lcp/Lcp222.htm
 * - Decreto nº 12.861, de 27/02/2026 (reglamento).
 *   https://planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/D12861.htm
 * - Agência Senado, 27/11/2025: la ley se vuelve permanente.
 *   https://www12.senado.leg.br/noticias/materias/2025/11/27/lei-de-incentivo-ao-esporte-se-torna-politica-permanente
 * - Portal Reforma Tributária, con datos de la Receita Federal: MEI y Simples
 *   Nacional reúnen más del 90 % de las empresas; unas 230.000 en lucro real.
 *   https://www.reformatributaria.com/brasil/286-das-empresas-estao-no-simples-so-230-mil-estao-no-lucro-real/
 * - Ministério do Esporte: registro en el SLI y fases del proyecto;
 *   manual del proponente (aprobar el proyecto no garantiza recibir
 *   dinero; la elección es de los patrocinadores; hasta 6 proyectos por
 *   año); Portaria 424 consolidada (presentación del 1 de febrero al 15
 *   de septiembre).
 *   https://www.gov.br/pt-br/servicos/obter-financiamento-de-projeto-esportivo-atraves-da-lei-de-incentivo-ao-esporte
 *   https://www.gov.br/esporte/pt-br/acoes-e-programas/lei-de-incentivo-ao-esporte/fases-do-projeto-2
 *   https://www.gov.br/esporte/pt-br/acoes-e-programas/lei-de-incentivo-ao-esporte/arquivos/manual_lei_incentivo_esporte.pdf
 *   https://www.gov.br/esporte/pt-br/acoes-e-programas/lei-de-incentivo-ao-esporte/legislacao-lei-de-incentivo-ao-esporte_/portarias-1/portarian424consolidadaabril2025.pdf
 */
export const leiDeIncentivoAoEsporte: Guia = {
  slug: "lei-de-incentivo-ao-esporte-para-clubes",
  categoria: "clubes",
  titulo: "Lei de Incentivo ao Esporte: como o clube pode captar recursos",
  tituloSeo: "Lei de Incentivo ao Esporte para clubes: como captar recursos",
  descripcion:
    "Como funciona a Lei de Incentivo ao Esporte depois da lei de 2025: quem pode apresentar projeto, quanto as empresas deduzem, o passo a passo e como captar.",
  entradilla:
    "A Lei de Incentivo ao Esporte permite que empresas e pessoas destinem parte do Imposto de Renda ao projeto do seu clube. Desde 2025 ela é permanente. Mas ter o projeto aprovado é só a metade: depois é preciso encontrar quem patrocine. Aqui está como funciona e como se preparar.",
  portada: "/guias/br/lei-de-incentivo-ao-esporte.webp",
  portadaAlt: "Lei de Incentivo ao Esporte: projeto aprovado, captação com empresas e pessoas, conta vinculada e prestação de contas",
  publicada: "2026-12-27",
  actualizada: "2026-12-27",
  resumen: [
    "A Lei de Incentivo ao Esporte virou política permanente com a Lei Complementar 222, de novembro de 2025, regulamentada pelo Decreto 12.861 de 2026.",
    "Pode apresentar projeto a entidade sem fins econômicos de natureza esportiva. O projeto é cadastrado no sistema do Ministério do Esporte e precisa ser aprovado antes de captar.",
    "Empresas do lucro real deduzem até 2% do imposto devido até 2027 (3% a partir de 2028) e pessoas físicas, até 7%. Empresas do Simples Nacional e MEI não deduzem.",
    "Ter o projeto aprovado não garante o dinheiro: o clube ainda precisa convencer patrocinadores. E os recursos não podem pagar salário de atleta profissional.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "o-que-e", antetitulo: "O básico", titulo: "O que é a Lei de Incentivo ao Esporte" },
    {
      tipo: "parrafo",
      texto:
        "É um mecanismo federal que permite a empresas e pessoas físicas **destinar parte do Imposto de Renda devido a projetos esportivos aprovados pelo Ministério do Esporte**. Em vez de pagar esse valor ao governo, o contribuinte o aplica no projeto do clube e depois deduz.",
    },
    {
      tipo: "parrafo",
      texto:
        "Durante anos a lei precisava ser renovada. Isso mudou com a [Lei Complementar 222, de 26 de novembro de 2025](https://planalto.gov.br/ccivil_03/leis/lcp/Lcp222.htm), que tornou o incentivo [permanente](https://www12.senado.leg.br/noticias/materias/2025/11/27/lei-de-incentivo-ao-esporte-se-torna-politica-permanente) e foi regulamentada pelo [Decreto 12.861, de fevereiro de 2026](https://planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/D12861.htm).",
    },
    {
      tipo: "tarjetas",
      elementos: [
        { icono: "🤝", titulo: "Patrocínio", texto: "A empresa apoia o projeto com finalidade promocional: a marca dela aparece." },
        { icono: "🎁", titulo: "Doação", texto: "O apoio é feito sem publicidade da marca de quem doa." },
        { icono: "🏟️", titulo: "Projeto", texto: "Formação esportiva, excelência esportiva ou esporte para toda a vida." },
      ],
    },

    { tipo: "apartado", id: "quem-pode", antetitulo: "Antes de começar", titulo: "Quem pode apresentar projeto" },
    {
      tipo: "parrafo",
      texto:
        "O proponente é a pessoa jurídica **sem fins econômicos e de natureza esportiva** (como a associação que mantém o clube), além de instituições de ensino e entes públicos (LC 222, art. 4º). O projeto precisa atender a pelo menos um nível da prática esportiva: formação esportiva, excelência esportiva ou esporte para toda a vida (art. 6º).",
    },
    {
      tipo: "error",
      titulo: "O que o dinheiro não pode pagar",
      texto:
        "A lei **proíbe usar os recursos para pagar a remuneração de atletas profissionais**, em qualquer modalidade (LC 222, art. 6º, §2º). O projeto paga coisas como professores, material, uniformes, transporte, arbitragem e inscrições, conforme o que for aprovado.",
    },
    {
      tipo: "parrafo",
      texto:
        "Também não vale patrocínio de quem é **vinculado** ao clube: empresas em que um dirigente é sócio ou administrador (ou foi, nos 12 meses anteriores), parentes até o terceiro grau e empresas do mesmo grupo (art. 5º).",
    },

    { tipo: "apartado", id: "quanto", antetitulo: "Para quem patrocina", titulo: "Quanto as empresas e as pessoas podem deduzir" },
    {
      tipo: "tabla",
      filas: [
        ["Quem apoia", "Limite de dedução", "Observação"],
        ["Empresa do lucro real", "2% do imposto devido até 2027; 3% a partir de 2028", "4% em projetos de inclusão social em comunidades vulneráveis"],
        ["Pessoa física", "7% do imposto devido", "Na declaração completa, somado a outros incentivos"],
        ["Empresa do Simples Nacional ou MEI", "Não deduz", "A dedução da lei é só para empresas do lucro real"],
      ],
      nota: "Fonte: Lei Complementar 222/2025, arts. 9º e 23. Os valores não reduzem o lucro real nem a base da CSLL.",
    },
    {
      tipo: "consejo",
      titulo: "O detalhe que muda a estratégia",
      texto:
        "A padaria, a academia e a loja do bairro quase sempre são do Simples Nacional ou MEI: para elas, a Lei de Incentivo não dá desconto no imposto. Com esses negócios, o caminho é o **patrocínio direto**, em troca de visibilidade. Explicamos como em [como conseguir patrocínio para clube esportivo](/guias/como-conseguir-patrocinio-para-clube-esportivo).",
    },

    { tipo: "apartado", id: "passo-a-passo", antetitulo: "Passo a passo", titulo: "Como apresentar o projeto" },
    {
      tipo: "lista",
      numerada: true,
      elementos: [
        "**Cadastre a entidade** no [Sistema de Leis de Incentivo (SLI)](https://www.gov.br/pt-br/servicos/obter-financiamento-de-projeto-esportivo-atraves-da-lei-de-incentivo-ao-esporte) do Ministério do Esporte, com os dados da pessoa jurídica e do responsável legal.",
        "**Cadastre o projeto** no sistema: título, objeto, período de execução, metas, orçamento e onde será feito.",
        "**Envie a documentação** no prazo. Pela portaria do Ministério, a apresentação é feita de 1º de fevereiro a 15 de setembro de cada ano; confira as regras do ano no site do Ministério.",
        "**Aguarde a análise** do Ministério e a aprovação da Comissão Técnica da Lei de Incentivo ao Esporte.",
        "**Abra a conta do projeto** no Banco do Brasil ou na Caixa, em nome do clube: só os valores depositados nela podem ser deduzidos (LC 222, art. 11).",
        "**Capte e execute:** com o projeto aprovado, busque patrocinadores e doadores, execute o que foi aprovado e preste contas ao Ministério (art. 19).",
      ],
    },
    {
      tipo: "consejo",
      titulo: "Comece pequeno",
      texto:
        "Cada entidade pode registrar até 6 projetos por ano, segundo o manual do Ministério. Para o primeiro, escolha algo concreto e fácil de medir, como uma escolinha de base com número de alunos e horários definidos. É mais fácil de aprovar, de captar e de prestar contas.",
    },

    { tipo: "apartado", id: "captar", antetitulo: "A parte difícil", titulo: "Projeto aprovado não é dinheiro na conta" },
    {
      tipo: "parrafo",
      texto:
        "O próprio [manual do Ministério](https://www.gov.br/esporte/pt-br/acoes-e-programas/lei-de-incentivo-ao-esporte/arquivos/manual_lei_incentivo_esporte.pdf) avisa: **ter o projeto aprovado não significa receber os recursos automaticamente**, e a escolha do projeto é decisão de quem patrocina ou doa. Por isso, o trabalho de encontrar patrocinadores começa antes da aprovação.",
    },
    {
      tipo: "checklist",
      titulo: "Para captar com a Lei de Incentivo",
      elementos: [
        "Liste as empresas maiores da sua região, que são as que costumam ser do lucro real. Na dúvida, pergunte à própria empresa.",
        "Mostre o que a empresa recebe: a marca no uniforme e nas redes, relatórios do projeto e o impacto na comunidade.",
        "Explique que o valor sai do imposto que ela já pagaria, dentro do limite da lei.",
        "Fale também com pessoas físicas que fazem a declaração completa: médicos, advogados, empresários da região.",
        "Envie fotos e números durante o projeto: é o que faz a empresa voltar no ano seguinte.",
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "Alguns estados e municípios também têm leis próprias de incentivo ao esporte, com desconto no ICMS ou no ISS (LC 222, art. 15). Vale perguntar na secretaria de esportes da sua cidade e do seu estado.",
    },
    {
      tipo: "llamada",
      titulo: "Encontre as empresas que vão apoiar o seu clube",
      texto:
        "Na ApoyaClub você cria a página do clube com o que pode oferecer a uma empresa, busca negócios perto do clube, prepara um dossiê sob medida para cada um e acompanha o que promete a cada patrocinador. Serve para a Lei de Incentivo e para o patrocínio direto. E tem mais ferramentas lá dentro.",
    },
  ],
  preguntas: [
    {
      pregunta: "A Lei de Incentivo ao Esporte ainda vale?",
      respuesta:
        "Sim. Desde a Lei Complementar 222, de 26 de novembro de 2025, ela é permanente. Foi regulamentada pelo Decreto 12.861, de 27 de fevereiro de 2026.",
    },
    {
      pregunta: "Quanto uma empresa pode deduzir pela Lei de Incentivo ao Esporte?",
      respuesta:
        "A empresa tributada pelo lucro real pode deduzir até 2% do imposto devido até 2027 e 3% a partir de 2028; em projetos de inclusão social em comunidades vulneráveis, até 4%. A pessoa física pode deduzir até 7% do imposto devido.",
    },
    {
      pregunta: "Empresa do Simples Nacional pode usar a Lei de Incentivo ao Esporte?",
      respuesta:
        "Não para deduzir: a lei prevê a dedução só para empresas tributadas pelo lucro real. Uma empresa do Simples ou um MEI pode patrocinar o clube diretamente, em troca de visibilidade, mas sem desconto no imposto pela lei.",
    },
    {
      pregunta: "O clube pode usar os recursos para pagar jogadores?",
      respuesta:
        "Não para remunerar atletas profissionais: a LC 222 proíbe isso em qualquer modalidade. Os recursos vão para o que foi aprovado no projeto, como professores, material, uniformes, transporte e inscrições.",
    },
    {
      pregunta: "Quando posso apresentar um projeto?",
      respuesta:
        "Pela portaria do Ministério do Esporte, a documentação é apresentada de 1º de fevereiro a 15 de setembro de cada ano, pelo Sistema de Leis de Incentivo. Confira as regras do ano no site do Ministério antes de enviar.",
    },
  ],
  relacionadas: ["como-conseguir-patrocinio-para-clube-esportivo"],
};
