import type { Guia } from "@/lib/guias/tipos";

/**
 * Mecenato desportivo en Portugal (Rafael, 27/12/2026). Es el
 * equivalente portugués de la Lei de Incentivo de Brasil: las empresas
 * que donan a un club con los requisitos tienen ventajas en el IRC. Se
 * explica con la reforma de agosto de 2026 y se deja claro que mecenato
 * no es patrocinio (sin contrapartidas comerciales).
 *
 * Fuentes (abiertas el 27/12/2026):
 * - Decreto-Lei n.º 167/2026, de 17/08 (Portal das Finanças): nuevo art.
 *   61.º del EBF (donativos en especie; regalías hasta el 5 % no cuentan
 *   como contrapartida), art. 62.º n.º 12 (tope global del 1 % del
 *   volumen de ventas); los n.ºs 6 a 10 del art. 62.º (deporte) no
 *   cambian. En vigor desde el 18/08/2026.
 *   https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/diplomas_legislativos/Documents/decreto-lei-167-2026.pdf
 * - FPF, «Novidade Jurídica n.º 04» (28/09/2026), resumen del mecenato
 *   desportivo tras la reforma: entidades del art. 62.º n.º 6 d) y e),
 *   límite 6/1000, majoração 130 % (140 % plurianual), IRS art. 63.º
 *   (25 % a la colecta), obligaciones del art. 66.º (documento
 *   comprobativo, declaración anual hasta final de febrero, más de 200
 *   euros por medio rastreable), divulgar el nombre del mecenas sin
 *   publicidad de marcas.
 *   https://www.fpf.pt/DownloadDocument.ashx?id=34151
 * - Lei n.º 36/2021, de 14/06: lei-quadro do estatuto de utilidade
 *   pública.
 *   https://diariodarepublica.pt/dr/detalhe/lei/36-2021-165036155
 */
export const mecenatoDesportivo: Guia = {
  slug: "mecenato-desportivo-donativos-clubes",
  categoria: "clubes",
  titulo: "Mecenato desportivo: como o clube pode receber donativos com benefícios fiscais",
  tituloSeo: "Mecenato desportivo em Portugal: donativos para clubes",
  descripcion:
    "O mecenato desportivo depois da reforma de 2026: que clubes podem receber donativos com benefícios fiscais, quanto deduzem as empresas e o que o clube deve fazer.",
  entradilla:
    "Há empresas que querem apoiar o clube sem pôr a marca na camisola. Para elas existe o mecenato desportivo: um donativo sem contrapartidas comerciais que, se o clube cumprir os requisitos, conta a mais nos gastos da empresa. Aqui está como funciona depois da reforma de agosto de 2026 e o que o clube tem de preparar.",
  portada: "/guias/pt/mecenato-desportivo.webp",
  portadaAlt: "Mecenato desportivo: donativo sem contrapartidas, entidades elegíveis, majoração no IRC e obrigações do clube",
  publicada: "2026-12-27",
  actualizada: "2026-12-27",
  resumen: [
    "Mecenato é um donativo, em dinheiro ou em espécie, sem contrapartidas comerciais. Se a empresa quer publicidade da marca, é patrocínio, e não mecenato.",
    "Podem receber mecenato desportivo com benefícios fiscais, entre outras, as entidades com estatuto de utilidade pública desportiva e as associações de utilidade pública que promovem o desporto.",
    "Para a empresa, o donativo conta como gasto a 130% (140% com contrato plurianual), até 6/1000 do volume de negócios. Os particulares deduzem 25% no IRS.",
    "O clube tem de passar recibo, manter um registo dos mecenas e entregar a declaração anual às Finanças até ao fim de fevereiro.",
  ],
  cuerpo: [
    { tipo: "apartado", id: "o-que-e", antetitulo: "O básico", titulo: "O que é o mecenato desportivo" },
    {
      tipo: "parrafo",
      texto:
        "Para efeitos fiscais, um donativo é uma entrega em dinheiro ou em espécie **sem contrapartidas que configurem obrigações de carácter pecuniário ou comercial** (Estatuto dos Benefícios Fiscais, art. 61.º). Desde o [Decreto-Lei 167/2026](https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/diplomas_legislativos/Documents/decreto-lei-167-2026.pdf), em vigor desde 18 de agosto de 2026, também contam como donativo em espécie os bens, a cedência temporária de trabalhadores e os serviços da atividade normal da empresa.",
    },
    {
      tipo: "tabla",
      filas: [
        ["", "Patrocínio", "Mecenato"],
        ["O que a empresa recebe", "Publicidade da marca: camisola, lonas, redes", "Nenhuma contrapartida comercial"],
        ["Como fica nas contas da empresa", "Gasto normal de publicidade", "Gasto majorado, se o clube cumprir os requisitos"],
        ["O que o clube entrega", "Fatura e o que foi contratado", "Recibo do donativo e declaração anual às Finanças"],
      ],
      nota: "Pequenas regalias ao mecenas não contam como contrapartida se não passarem de 5% do valor doado no ano (art. 61.º, n.º 3, na redação de 2026).",
    },
    {
      tipo: "error",
      titulo: "Não misture os dois",
      texto:
        "Se o clube põe o logótipo da empresa na camisola em troca do dinheiro, isso é patrocínio. Segundo o resumo jurídico da Federação Portuguesa de Futebol, no mecenato pode divulgar-se o nome do mecenas, mas sem publicidade a marcas ou produtos. Na dúvida, fale com o contabilista certificado antes de assinar.",
    },

    { tipo: "apartado", id: "quem-pode", antetitulo: "Antes de começar", titulo: "Que clubes podem receber mecenato desportivo" },
    {
      tipo: "parrafo",
      texto:
        "Os benefícios fiscais do mecenato desportivo (EBF, art. 62.º, n.º 6) aplicam-se aos donativos ao Comité Olímpico de Portugal, à Confederação do Desporto de Portugal, às **pessoas coletivas com estatuto de utilidade pública desportiva** e às **associações promotoras do desporto ou de utilidade pública cujo objeto seja o fomento de atividades desportivas**, com exceção das secções que participem em competições profissionais.",
    },
    {
      tipo: "consejo",
      titulo: "O estatuto de utilidade pública",
      texto:
        "Para um clube, o caminho habitual é ter o estatuto de utilidade pública, regulado pela [Lei 36/2021](https://diariodarepublica.pt/dr/detalhe/lei/36-2021-165036155). Confirme com o contabilista e com a sua federação se o clube já cumpre os requisitos e se precisa de alguma declaração prévia antes de receber donativos.",
    },

    { tipo: "apartado", id: "quanto", antetitulo: "Para quem dá", titulo: "Quanto beneficiam as empresas e os particulares" },
    {
      tipo: "tabla",
      filas: [
        ["Quem dá", "Benefício", "Limite"],
        ["Empresa (IRC)", "O donativo conta como gasto a 130%; a 140% com contrato plurianual com objetivos", "6/1000 do volume de vendas ou serviços; todos os mecenatos juntos, até 1%"],
        ["Particular (IRS)", "Dedução à coleta de 25% do valor doado", "Os limites do art. 63.º do EBF"],
      ],
      nota: "Fontes: EBF, arts. 62.º e 63.º, com o Decreto-Lei 167/2026; resumo da FPF de setembro de 2026. Confirme sempre com o contabilista.",
    },
    {
      tipo: "consejo",
      titulo: "Explique-o à empresa em números",
      texto:
        "Para uma empresa, um donativo de 1.000 euros conta como 1.300 euros de gasto (ou 1.400 com contrato plurianual), dentro do limite. É um argumento simples para uma conversa com o gerente ou com o contabilista da empresa.",
    },

    { tipo: "apartado", id: "obrigacoes", antetitulo: "Depois", titulo: "O que o clube tem de fazer" },
    {
      tipo: "checklist",
      titulo: "Obrigações do clube que recebe donativos (EBF, art. 66.º)",
      elementos: [
        "Passar um documento comprovativo de cada donativo.",
        "Manter um registo atualizado dos mecenas.",
        "Entregar às Finanças a declaração anual dos donativos recebidos até ao fim de fevereiro.",
        "Receber por meio rastreável (transferência, por exemplo) os donativos em dinheiro de mais de 200 euros.",
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "O mecenato e o patrocínio podem conviver no mesmo clube: uma empresa patrocina a camisola e outra faz um donativo para a formação. O importante é que cada acordo esteja bem identificado. Para o patrocínio, veja [como conseguir patrocínio para um clube desportivo](/guias/como-conseguir-patrocinio-para-um-clube-desportivo).",
    },
    {
      tipo: "llamada",
      titulo: "Encontre as empresas que vão apoiar o seu clube",
      texto:
        "Na ApoyaClub cria a página do clube com o que pode oferecer, procura negócios perto do clube, prepara um dossier à medida de cada empresa e acompanha o que promete a cada patrocinador. E há mais ferramentas lá dentro.",
    },
  ],
  preguntas: [
    {
      pregunta: "O que é o mecenato desportivo?",
      respuesta:
        "É um donativo a uma entidade desportiva, em dinheiro ou em espécie, sem contrapartidas comerciais. Se a entidade cumprir os requisitos do Estatuto dos Benefícios Fiscais, a empresa que dá pode contar o donativo como gasto majorado no IRC, e os particulares podem deduzi-lo no IRS.",
    },
    {
      pregunta: "Quanto deduz uma empresa com o mecenato desportivo?",
      respuesta:
        "O donativo conta como gasto a 130% do valor, ou a 140% com contrato plurianual com objetivos, até 6/1000 do volume de vendas ou serviços. Desde a reforma de 2026, o conjunto dos donativos de mecenato da empresa não pode passar de 1% do volume de vendas.",
    },
    {
      pregunta: "Qualquer clube pode receber mecenato desportivo?",
      respuesta:
        "Não com benefícios fiscais. A lei refere, entre outras, as entidades com estatuto de utilidade pública desportiva e as associações de utilidade pública que fomentam o desporto, excluindo as secções em competições profissionais. Confirme com o contabilista se o seu clube cumpre os requisitos.",
    },
    {
      pregunta: "O clube pode pôr o logótipo do mecenas na camisola?",
      respuesta:
        "Isso seria publicidade, e portanto patrocínio, não mecenato. No mecenato pode divulgar-se o nome do mecenas sem publicidade a marcas ou produtos. Se a empresa quer a marca visível, façam um contrato de patrocínio.",
    },
    {
      pregunta: "O que mudou com o Decreto-Lei 167/2026?",
      respuesta:
        "Alargou o conceito de donativo em espécie (bens, cedência de trabalhadores e serviços da empresa), admitiu pequenas regalias até 5% do valor doado e fixou um limite global de 1% do volume de vendas para todos os mecenatos. Os números específicos do desporto mantêm-se.",
    },
  ],
  relacionadas: ["como-conseguir-patrocinio-para-um-clube-desportivo"],
};
