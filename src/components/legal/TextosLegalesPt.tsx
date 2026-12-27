import { DatosDelTitular } from "@/components/DatosDelTitular";
import { LegalPageShell } from "@/components/LegalPageShell";
import { Link } from "@/i18n/navigation";
import { LEGAL_VERSIONS_PAIS, formatearFechaLegal } from "@/lib/legal";
import { TITULAR } from "@/lib/titular";

/**
 * Textos legales para Portugal (/pt), en portugués de Portugal (Rafael,
 * 27/12/2026). Mismo contenido de fondo que los de España, ajustado a lo
 * que cambia para un usuario en Portugal:
 *
 * - El titular está establecido en España: por el principio del país de
 *   origen de la Diretiva 2000/31/CE (comercio electrónico), el servicio
 *   se rige por la ley española (LSSI-CE); se dice así en vez de citar el
 *   DL 7/2004 portugués.
 * - Protección de datos: el mismo RGPD; en Portugal lo completa la Lei
 *   58/2019. Quien vive en Portugal puede reclamar ante la CNPD (RGPD,
 *   art. 77) además de ante la AEPD.
 * - Cookies: Lei 41/2004, art. 5.º (consentimiento previo; las
 *   estrictamente necesarias no lo necesitan).
 * - Consumidores: conservan la protección de las normas imperativas de
 *   su país (Reglamento Roma I, art. 6) y su fuero (Bruselas I bis).
 * - La plataforma europea de resolución de litigios en línea (ODR) se
 *   cerró el 20/07/2025 (Reglamento (UE) 2024/3228): no se enlaza.
 *
 * Pendiente de revisión jurídica, como los de España.
 */

const INTL = "pt-PT";
const V = LEGAL_VERSIONS_PAIS.pt;

const enlace = (href: string, texto: string) => (
  <Link href={href} className="font-medium text-teal-700 hover:underline">
    {texto}
  </Link>
);

export function AvisoLegalPt() {
  return (
    <LegalPageShell titulo="Aviso legal" actualizado={formatearFechaLegal(V.legalNotice, INTL)} textoEnIdioma>
      <section>
        <h2>1. Titular do sítio web</h2>
        <DatosDelTitular idioma="pt" introduccion="O titular do ApoyaClub é:" />
        <p>
          O titular está estabelecido em Espanha. De acordo com a Diretiva 2000/31/CE, sobre o comércio eletrónico, o
          serviço rege-se pela lei espanhola, em especial pela Lei 34/2002, de Serviços da Sociedade da Informação e de
          Comércio Eletrónico (LSSI-CE).
        </p>
      </section>

      <section>
        <h2>2. Objeto</h2>
        <p>
          O ApoyaClub (doravante, &quot;a Plataforma&quot;) é um serviço online que põe em contacto clubes desportivos
          com empresas interessadas em patrociná-los ou colaborar com eles. A Plataforma disponibiliza as ferramentas
          (página do clube, catálogo de oportunidades, pesquisa, dossiê), mas não intervém na negociação, na celebração
          nem no pagamento do patrocínio entre o clube e a empresa, nem atua como agência ou intermediário de pagamentos.
        </p>
      </section>

      <section>
        <h2>3. Condições de utilização</h2>
        <p>
          O acesso e a utilização da Plataforma implicam a aceitação deste aviso legal, das{" "}
          {enlace("/condiciones-de-uso", "Condições de Utilização")} e da {enlace("/privacidad", "Política de Privacidade")}.
        </p>
      </section>

      <section>
        <h2>4. Propriedade intelectual e industrial</h2>
        <p>
          Os conteúdos próprios da Plataforma (design, código, marca ApoyaClub, textos e imagens que não sejam do clube
          ou da empresa) pertencem ao titular do sítio ou aos seus licenciantes. Os conteúdos que cada clube ou empresa
          publica sobre si (logótipo, fotografias, descrições) continuam a ser seus; ao publicá-los, autoriza a Plataforma
          a mostrá-los no contexto do serviço (a sua página pública, a pesquisa, o dossiê descarregável).
        </p>
      </section>

      <section>
        <h2>5. Exclusão de responsabilidade</h2>
        <p>
          A Plataforma põe em contacto clubes e empresas, e aí termina o seu papel. Não participa na negociação, não fixa
          as condições do patrocínio, não cobra qualquer comissão sobre ele e não responde pelo cumprimento do acordo
          entre as partes, nem pelo dinheiro, bens ou serviços que troquem.
        </p>
        <p>
          A informação publicada na ficha de um clube ou de uma empresa é introduzida por essa mesma parte, que responde
          pela sua veracidade e por ter o direito de a publicar, incluindo as imagens. A Plataforma não a verifica uma a
          uma, mas pode retirar ou corrigir qualquer conteúdo falso, ilícito ou contrário a estas condições.
        </p>
        <p>
          O serviço é prestado tal como está e procura-se mantê-lo disponível, mas não se garante que funcione sem
          interrupções nem erros. Pode haver paragens por manutenção, por falhas dos fornecedores técnicos ou por causas
          alheias.
        </p>
        <p>
          A Plataforma pode ter ligações para sítios de terceiros (o site de um clube, o de uma empresa, ferramentas
          recomendadas). Esses sítios são alheios e a Plataforma não responde pelo seu conteúdo.
        </p>
      </section>

      <section>
        <h2>6. Lei aplicável e foro</h2>
        <p>
          Este aviso rege-se pela lei espanhola. Se o utilizador for consumidor com residência em Portugal, mantém a
          proteção das normas imperativas da lei portuguesa e pode recorrer aos tribunais do seu domicílio, nos termos do
          direito da União Europeia; este aviso não pode retirar-lhe esses direitos.
        </p>
      </section>
    </LegalPageShell>
  );
}

export function PrivacidadPt() {
  return (
    <LegalPageShell titulo="Política de Privacidade" actualizado={formatearFechaLegal(V.privacy, INTL)} textoEnIdioma>
      <section>
        <h2>1. Responsável pelo tratamento</h2>
        <DatosDelTitular
          idioma="pt"
          introduccion="O responsável pelo tratamento dos dados pessoais recolhidos através do ApoyaClub é:"
        />
        <p>
          O tratamento rege-se pelo Regulamento (UE) 2016/679 (Regulamento Geral sobre a Proteção de Dados, RGPD) e, para
          os utilizadores em Portugal, também pela Lei n.º 58/2019, de 8 de agosto, que assegura a sua execução.
        </p>
      </section>

      <section>
        <h2>2. Que dados são recolhidos</h2>
        <p>Consoante o tipo de conta:</p>
        <ul>
          <li>Conta (clube e empresa): email e palavra-passe (cifrada).</li>
          <li>
            Perfil do clube: nome, localidade, distrito, código postal, instalações, site, redes sociais, descrição,
            logótipo e fotografias, nome e telefone de contacto (só são mostrados publicamente se o clube o autorizar),
            nível desportivo, história, números de audiência e, sobre a formação, apenas totais agregados (número de
            equipas, jogadores e famílias — nunca nomes nem fotografias individuais de menores através desse
            formulário).
          </li>
          <li>Perfil da empresa: nome, setor, localidade, site, orçamento indicativo e objetivos de patrocínio.</li>
          <li>
            Oportunidades de patrocínio publicadas pelo clube e pedidos de contacto que uma empresa envia a um clube
            (incluem a mensagem escrita pela empresa).
          </li>
          <li>
            Dados de pagamento: ao subscrever, o clube paga através da Stripe. O ApoyaClub não guarda o número do cartão; a
            Stripe atua como subcontratante para a cobrança.
          </li>
          <li>Registo de consentimentos: o que cada utilizador aceitou e quando.</li>
        </ul>
      </section>

      <section>
        <h2>3. Finalidades e fundamento jurídico</h2>
        <p>
          Os dados servem para criar e gerir a conta, mostrar a página pública do clube e o seu catálogo de oportunidades
          às empresas, permitir a pesquisa e o contacto entre clube e empresa, gerir a subscrição paga do clube, gerar o
          dossiê em PDF que o próprio clube pede e cumprir obrigações legais (faturação, resposta ao exercício de
          direitos). O fundamento é a execução do contrato de utilização da Plataforma (RGPD, art. 6.º, n.º 1, alínea
          b)) e, para as comunicações entre clube e empresa, o interesse legítimo de facilitar o contacto que ambas as
          partes procuraram (alínea f)).
        </p>
        <p>
          O ApoyaClub também usa o email da conta e o nome e telefone de contacto que o clube indica no perfil para
          comunicar com o clube sobre a sua conta, a subscrição e a utilização da Plataforma (avisos, ajuda e
          acompanhamento), por email, telefone ou WhatsApp, com base na execução do contrato e no interesse legítimo de
          apoiar o clube. Estes dados não são usados para publicidade de terceiros, e o clube pode pedir a qualquer
          momento que não o contactem por telefone ou WhatsApp, escrevendo para o endereço indicado no ponto 1.
        </p>
        <p>
          Quem pede, a partir da pesquisa e sem criar conta, que o avisemos quando houver clubes numa zona dá-nos o seu
          email e o que procurava (país, região e modalidade). Usa-se apenas para enviar esses avisos e para a equipa do
          ApoyaClub saber em que zonas há empresas interessadas. O fundamento é o consentimento, que pode retirar a
          qualquer momento com a ligação de cancelamento de cada email.
        </p>
      </section>

      <section>
        <h2>4. Com quem são partilhados os dados</h2>
        <p>
          O ApoyaClub recorre a subcontratantes que só tratam os dados segundo as suas instruções e para prestar o
          serviço: Supabase (base de dados, autenticação e armazenamento de imagens), Stripe (pagamentos e subscrições),
          Resend (envio de emails) e Vercel (alojamento). Os dados do catálogo público de um clube (identidade,
          oportunidades) são visíveis para as empresas, porque essa visibilidade é o propósito do serviço. O ApoyaClub
          não vende dados a terceiros.
        </p>
        <p>
          Em alguns países o ApoyaClub trabalha com um representante, que acompanha os clubes desse país. Só pode ver os
          dados dos clubes do seu país (os mesmos que vê a equipa do ApoyaClub, incluindo o email e o telefone de
          contacto) e apenas para os acompanhar em nome do ApoyaClub.
        </p>
      </section>

      <section>
        <h2>5. Transferências internacionais</h2>
        <p>
          A base de dados, as contas de utilizador e as imagens estão alojadas em servidores na Irlanda (Supabase, região
          da União Europeia), e o envio de emails faz-se também a partir da região europeia do fornecedor (Resend).
        </p>
        <p>
          Alguns fornecedores têm sede fora do Espaço Económico Europeu ou podem tratar dados fora dele — em particular o
          alojamento da aplicação (Vercel), a cobrança da subscrição (Stripe) e o registo de erros técnicos (Sentry). Esses
          tratamentos baseiam-se nas garantias que esses fornecedores oferecem para transferências internacionais, como as
          cláusulas contratuais-tipo aprovadas pela Comissão Europeia ou as decisões de adequação em vigor.
        </p>
        <p>
          Se quiser saber que fornecedor trata que dado e onde, escreva para{" "}
          <a href={`mailto:${TITULAR.email}`}>{TITULAR.email}</a>.
        </p>
      </section>

      <section>
        <h2>6. Menores e dados da formação</h2>
        <p>
          O ApoyaClub destina-se a pessoas adultas responsáveis pelo clube ou pela empresa, e não a ser usada diretamente
          por menores. Os dados sobre a formação de um clube são sempre recolhidos de forma agregada (totais de equipas,
          jogadores e famílias), nunca como nomes, fotografias ou fichas individuais de menores. Antes de carregar
          qualquer fotografia, a Plataforma pede ao clube que confirme que não inclui menores identificáveis sem o
          consentimento dos pais ou representantes legais; se o clube tiver esse consentimento (por exemplo, para uma
          fotografia de equipa autorizada pelas famílias), é responsável por guardar a prova.
        </p>
      </section>

      <section>
        <h2>7. Prazo de conservação</h2>
        <p>
          Os dados são conservados enquanto a conta estiver ativa. Se a conta for eliminada (ver ponto 9), são apagados
          de forma definitiva, salvo os que a lei obrigue a conservar por mais tempo.
        </p>
        <p>
          Há duas exceções. A primeira são os dados de faturação das subscrições cobradas, que a lei fiscal e comercial
          obriga a guardar durante o prazo que fixa. A segunda é o registo de consentimentos — que versão destas
          condições cada utilizador aceitou e quando —, que é a única forma de provar que o consentimento existiu.
        </p>
        <p>Os pedidos de contacto que uma empresa envia a um clube fazem parte dos dados do clube e são apagados com a conta.</p>
      </section>

      <section>
        <h2>8. Os seus direitos</h2>
        <p>
          Pode exercer os direitos de acesso, retificação, apagamento, oposição, limitação do tratamento e
          portabilidade. Para o acesso e a portabilidade, pode descarregar todos os seus dados a qualquer momento no seu
          painel (&quot;Privacidade e dados&quot; → &quot;Descarregar os meus dados&quot;); para o apagamento, pode
          eliminar a conta e todos os dados no mesmo sítio. Para os restantes direitos, ou para qualquer dúvida, escreva
          para <a href={`mailto:${TITULAR.email}`}>{TITULAR.email}</a>.
        </p>
        <p>
          Se considerar que os seus direitos não foram respeitados, pode apresentar reclamação à Comissão Nacional de
          Proteção de Dados (CNPD, www.cnpd.pt), autoridade de controlo do país onde reside, ou à Agencia Española de
          Protección de Datos (www.aepd.es), do país onde o responsável está estabelecido.
        </p>
      </section>

      <section>
        <h2>9. Exportar e eliminar a conta</h2>
        <p>
          No seu painel pode, a qualquer momento e sem contactar ninguém, descarregar uma cópia de todos os seus dados
          num ficheiro e eliminar a conta de forma definitiva (o que também cancela qualquer subscrição ativa e apaga as
          suas imagens).
        </p>
      </section>

      <section>
        <h2>10. Segurança</h2>
        <p>
          As palavras-passe são guardadas cifradas e nunca em texto simples. O acesso aos dados de cada conta está
          restringido por permissões na base de dados (só o próprio clube ou empresa pode ler e escrever os seus dados
          privados), e as comunicações com a Plataforma viajam cifradas (HTTPS).
        </p>
      </section>

      <section>
        <h2>11. Cookies</h2>
        <p>
          O ApoyaClub usa cookies técnicos necessários e, se os aceitar, cookies adicionais. Pode ver o detalhe na{" "}
          {enlace("/cookies", "Política de Cookies")}.
        </p>
      </section>

      <section>
        <h2>12. Alterações a esta política</h2>
        <p>
          Se esta política mudar de forma relevante, será avisado na Plataforma e a data de &quot;última atualização&quot;
          desta página será atualizada.
        </p>
      </section>
    </LegalPageShell>
  );
}

export function CookiesPt() {
  return (
    <LegalPageShell titulo="Política de Cookies" actualizado={formatearFechaLegal(V.cookies, INTL)} textoEnIdioma>
      <section>
        <h2>1. O que são cookies</h2>
        <p>
          Os cookies são pequenos ficheiros que um sítio web guarda no seu navegador para se lembrar de informação entre
          visitas, como o facto de ter iniciado sessão ou a escolha que fizer num aviso como este. Em Portugal, a sua
          utilização é regulada pelo artigo 5.º da Lei n.º 41/2004, de 18 de agosto: os cookies que não são estritamente
          necessários só podem ser guardados com o seu consentimento prévio.
        </p>
      </section>

      <section>
        <h2>2. Cookies técnicos (sempre ativos)</h2>
        <p>São estritamente necessários para a Plataforma funcionar e não precisam do seu consentimento. No ApoyaClub são:</p>
        <ul>
          <li>Cookies de sessão do Supabase Auth: mantêm a sua sessão iniciada como clube ou empresa enquanto navega no painel.</li>
          <li>Cookie de preferência de cookies: guarda se aceitou ou recusou os cookies não técnicos, para não voltar a perguntar em cada visita.</li>
          <li>
            Cookie do menu do painel (<code>menu-panel</code>): só é guardado se recolher o menu lateral do painel, para que
            continue recolhido ao mudar de página. Dura um ano e é apagado ao voltar a abri-lo.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Cookies não técnicos</h2>
        <p>
          Atualmente o ApoyaClub não instala cookies de análise, publicidade nem redes sociais. Se no futuro forem
          incorporados, serão descritos aqui (finalidade, fornecedor e duração) e só serão ativados se os aceitar
          expressamente no aviso de cookies.
        </p>
      </section>

      <section>
        <h2>4. Como gerir a sua escolha</h2>
        <p>
          Pode aceitar ou recusar os cookies não técnicos no aviso que aparece na primeira visita, com a mesma facilidade
          nos dois casos. Também pode apagar os cookies já guardados nas definições do seu navegador a qualquer momento.
        </p>
      </section>
    </LegalPageShell>
  );
}

export function CondicionesPt() {
  return (
    <LegalPageShell titulo="Condições de Utilização" actualizado={formatearFechaLegal(V.terms, INTL)} textoEnIdioma>
      <section>
        <h2>1. O que é o ApoyaClub</h2>
        <p>
          O ApoyaClub é uma plataforma que liga clubes desportivos a empresas que querem patrociná-los ou colaborar com
          eles. O clube publica a sua página, o seu catálogo de oportunidades de patrocínio e, se quiser, um dossiê
          descarregável; a empresa pesquisa e filtra essas oportunidades e contacta diretamente o clube que lhe interessa.
        </p>
      </section>

      <section>
        <h2>2. A Plataforma não intervém no acordo</h2>
        <p>
          O ApoyaClub disponibiliza as ferramentas (página, catálogo, pesquisa, dossiê, mensagens de contacto), mas não
          participa na negociação nem na celebração do patrocínio, não gere nem cobra qualquer pagamento entre o clube e a
          empresa e não atua como agência ou intermediário. O acordo comercial, as suas condições e o seu cumprimento são
          da exclusiva responsabilidade do clube e da empresa. A Plataforma não cobra qualquer comissão sobre esses
          acordos.
        </p>
      </section>

      <section>
        <h2>3. Conta de clube: preço e subscrição</h2>
        <p>
          O registo do clube inclui um período experimental gratuito (de 30 dias, ou mais longo nas campanhas que forem
          anunciadas). Depois, o clube escolhe um dos planos da página de preços, gerido por subscrição recorrente
          através da Stripe. Em Portugal e em Espanha: Mensal, 29,90 €/mês; Época, 249 €/ano; ou Fundador, 199 €/ano com o
          preço congelado enquanto se mantiver ativo (lugares limitados), com IVA incluído. O clube pode cancelar a
          subscrição a qualquer momento no seu painel; o acesso às funções pagas mantém-se até ao fim do período já
          pago. Se a subscrição não estiver ativa, o clube conserva os seus dados, mas a sua página pública e as suas
          oportunidades deixam de estar visíveis para as empresas.
        </p>
      </section>

      <section>
        <h2>4. Conta de empresa</h2>
        <p>O acesso para empresas é e será gratuito.</p>
      </section>

      <section>
        <h2>5. Veracidade dos dados e conteúdos publicados</h2>
        <p>
          Cada clube e cada empresa são responsáveis pela veracidade, exatidão e legalidade dos dados e conteúdos que
          publicam no seu perfil (identidade, números, fotografias, catálogo de oportunidades, mensagens de contacto). O
          ApoyaClub não verifica ativamente esses conteúdos, mas pode retirá-los se souber que infringem a lei, estas
          condições ou direitos de terceiros.
        </p>
      </section>

      <section>
        <h2>6. Dados de menores</h2>
        <p>
          Os clubes com formação podem gerir dados relacionados com menores. Ao usar a Plataforma, o clube compromete-se a
          cumprir as indicações que aparecem no seu painel (dados da formação só agregados, e consentimento antes de
          carregar qualquer fotografia em que se possa identificar um menor) e a ter o consentimento necessário dos pais
          ou representantes legais quando for preciso. Mais informação na {enlace("/privacidad", "Política de Privacidade")}.
        </p>
      </section>

      <section>
        <h2>7. Utilização indevida da Plataforma</h2>
        <p>Ao usar o ApoyaClub compromete-se a não fazer nada do seguinte:</p>
        <ul>
          <li>Fazer-se passar por um clube, uma empresa ou uma pessoa que não é, ou criar a ficha de um clube sem estar autorizado por ele.</li>
          <li>Publicar informação falsa ou enganosa sobre o clube, as suas equipas, a sua audiência ou o que oferece a um patrocinador.</li>
          <li>
            Carregar imagens, vídeos, emblemas ou marcas sobre os quais não tenha direitos, ou em que apareçam pessoas — em
            especial menores — sem o seu consentimento ou o dos pais ou representantes legais.
          </li>
          <li>
            Usar os dados de contacto da Plataforma para algo diferente de falar da colaboração concreta que os motivou. Em
            particular, não podem ser usados para enviar publicidade não solicitada, incluídos em listas de correio,
            cedidos ou vendidos a terceiros.
          </li>
          <li>Extrair de forma massiva e automatizada o conteúdo da Plataforma, com robôs, scripts ou qualquer outro meio.</li>
          <li>Tentar aceder a contas, dados ou áreas que não lhe pertencem, ou alterar o funcionamento do serviço.</li>
          <li>Publicar conteúdo ilícito, ofensivo ou discriminatório.</li>
        </ul>
        <p>
          O incumprimento pode levar à retirada do conteúdo, à suspensão da conta ou ao seu cancelamento, consoante a
          gravidade. Se tiver causado danos a outro utilizador ou a terceiros, responde quem o cometeu.
        </p>
      </section>

      <section>
        <h2>8. Cancelamento e eliminação da conta</h2>
        <p>
          O clube ou a empresa podem eliminar a conta a qualquer momento no painel, em &quot;Privacidade e dados&quot;. A
          eliminação cancela qualquer subscrição ativa e apaga de forma definitiva os dados e imagens da conta, salvo o
          que a lei obrigue a conservar.
        </p>
      </section>

      <section>
        <h2>9. Alteração destas condições</h2>
        <p>
          Estas condições podem mudar, por exemplo se mudarem as funções da Plataforma ou a lei aplicável. Cada versão
          tem a sua data de última atualização no topo desta página.
        </p>
        <p>
          Se a alteração afetar de forma relevante os seus direitos ou o que paga, será avisado por email com
          antecedência suficiente antes de entrar em vigor, e poderá cancelar sem penalização se não concordar. As
          alterações menores — corrigir uma redação, acrescentar um esclarecimento — são publicadas diretamente nesta
          página.
        </p>
      </section>

      <section>
        <h2>10. Lei aplicável e foro</h2>
        <p>
          Estas condições regem-se pela lei espanhola, onde o titular está estabelecido. Se o utilizador for consumidor
          com residência em Portugal, mantém a proteção das normas imperativas da lei portuguesa e pode recorrer aos
          tribunais do seu domicílio, nos termos do direito da União Europeia; estas condições não podem retirar-lhe esses
          direitos.
        </p>
      </section>
    </LegalPageShell>
  );
}
