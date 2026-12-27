import { DatosDelTitular } from "@/components/DatosDelTitular";
import { LegalPageShell } from "@/components/LegalPageShell";
import { Link } from "@/i18n/navigation";
import { LEGAL_VERSIONS_PAIS, formatearFechaLegal } from "@/lib/legal";
import { TITULAR } from "@/lib/titular";

/**
 * Textos legales para Brasil (/br), en portugués de Brasil (Rafael,
 * 27/12/2026). La base es la misma que en España, pero la ley brasileña
 * pide cosas propias:
 *
 * - LGPD (Lei 13.709/2018): se aplica aunque el titular esté en España,
 *   porque el servicio se ofrece a personas en Brasil (art. 3.º). Bases
 *   legales del art. 7.º, derechos del art. 18, transferencia
 *   internacional del art. 33, reclamación ante la ANPD.
 * - Encarregado: Resolução CD/ANPD n.º 2/2022, art. 11: el agente de
 *   pequeño porte no tiene que nombrarlo, pero sí ofrecer un canal de
 *   comunicación con el titular de los datos (el email de contacto).
 * - Fotos de menores: LGPD art. 14 (consentimiento específico y
 *   destacado de al menos uno de los padres o responsable legal).
 * - Marco Civil da Internet (Lei 12.965/2014): se aplica a empresas
 *   extranjeras que ofrecen el servicio al público brasileño (art. 11);
 *   art. 7.º (información clara, exclusión definitiva de los datos al
 *   terminar); art. 8.º, parágrafo único, II: es nula la cláusula de un
 *   contrato de adhesión que no ofrezca el foro brasileño, así que se
 *   ofrece.
 * - Cookies: Guia orientativo da ANPD «Cookies e proteção de dados
 *   pessoais» (2022): las que no son necesarias, con consentimiento y
 *   rechazar igual de fácil.
 * - Consumidores: CDC (Lei 8.078/1990) art. 49, arrepentimiento en 7
 *   días para contratos fuera del establecimiento; Decreto 7.962/2013,
 *   arts. 2.º y 5.º (identificación del proveedor y cómo ejercer el
 *   arrepentimiento).
 *
 * Pendiente de revisión jurídica, como los de España.
 */

const INTL = "pt-BR";
const V = LEGAL_VERSIONS_PAIS.br;

const enlace = (href: string, texto: string) => (
  <Link href={href} className="font-medium text-teal-700 hover:underline">
    {texto}
  </Link>
);

const correo = () => <a href={`mailto:${TITULAR.email}`}>{TITULAR.email}</a>;

export function AvisoLegalBr() {
  return (
    <LegalPageShell titulo="Aviso legal" actualizado={formatearFechaLegal(V.legalNotice, INTL)} textoEnIdioma>
      <section>
        <h2>1. Titular do site</h2>
        <DatosDelTitular idioma="br" introduccion="O titular do ApoyaClub é:" />
        <p>
          O titular está estabelecido na Espanha e oferece o serviço ao público no Brasil. Por isso, além da lei espanhola,
          respeita a legislação brasileira aplicável, em especial o Marco Civil da Internet (Lei nº 12.965/2014), a Lei
          Geral de Proteção de Dados Pessoais (LGPD, Lei nº 13.709/2018) e o Código de Defesa do Consumidor (Lei nº
          8.078/1990).
        </p>
      </section>

      <section>
        <h2>2. Objeto</h2>
        <p>
          O ApoyaClub (doravante, &quot;a Plataforma&quot;) é um serviço online que conecta clubes esportivos com empresas
          interessadas em patrociná-los ou colaborar com eles. A Plataforma oferece as ferramentas (página do clube,
          catálogo de oportunidades, busca, dossiê), mas não participa da negociação, da assinatura nem do pagamento do
          patrocínio entre o clube e a empresa, nem atua como agência ou intermediário de pagamentos.
        </p>
      </section>

      <section>
        <h2>3. Condições de uso</h2>
        <p>
          O acesso e o uso da Plataforma implicam a aceitação deste aviso legal, dos{" "}
          {enlace("/condiciones-de-uso", "Termos de Uso")} e da {enlace("/privacidad", "Política de Privacidade")}.
        </p>
      </section>

      <section>
        <h2>4. Propriedade intelectual</h2>
        <p>
          Os conteúdos próprios da Plataforma (design, código, marca ApoyaClub, textos e imagens que não sejam do clube ou
          da empresa) pertencem ao titular do site ou aos seus licenciantes. Os conteúdos que cada clube ou empresa
          publica sobre si (logotipo, fotos, descrições) continuam sendo seus; ao publicá-los, autoriza a Plataforma a
          exibi-los no contexto do serviço (sua página pública, a busca, o dossiê para download).
        </p>
      </section>

      <section>
        <h2>5. Responsabilidade</h2>
        <p>
          A Plataforma conecta clubes e empresas, e aí termina o seu papel. Não participa da negociação, não define as
          condições do patrocínio, não cobra nenhuma comissão sobre ele e não responde pelo cumprimento do acordo entre as
          partes, nem pelo dinheiro, bens ou serviços que troquem.
        </p>
        <p>
          A informação publicada na ficha de um clube ou de uma empresa é inserida por essa mesma parte, que responde pela
          sua veracidade e por ter o direito de publicá-la, incluindo as imagens. A Plataforma não a verifica uma a uma,
          mas pode retirar ou corrigir qualquer conteúdo falso, ilícito ou contrário a estes termos.
        </p>
        <p>
          O serviço é prestado como está e procuramos mantê-lo disponível, mas não garantimos que funcione sem
          interrupções nem erros. Pode haver paradas por manutenção, por falhas dos fornecedores técnicos ou por causas
          alheias.
        </p>
        <p>
          A Plataforma pode ter links para sites de terceiros (o site de um clube, o de uma empresa, ferramentas
          recomendadas). Esses sites são alheios e a Plataforma não responde pelo seu conteúdo.
        </p>
        <p>Nada neste aviso limita os direitos que o Código de Defesa do Consumidor garante a quem é consumidor.</p>
      </section>

      <section>
        <h2>6. Lei aplicável e foro</h2>
        <p>
          Para os serviços prestados no Brasil, aplica-se a legislação brasileira nos termos do Marco Civil da Internet.
          Quem usa a Plataforma a partir do Brasil pode recorrer ao foro brasileiro e, se for consumidor, ao foro do seu
          domicílio.
        </p>
      </section>
    </LegalPageShell>
  );
}

export function PrivacidadBr() {
  return (
    <LegalPageShell titulo="Política de Privacidade" actualizado={formatearFechaLegal(V.privacy, INTL)} textoEnIdioma>
      <section>
        <h2>1. Controlador e canal de atendimento</h2>
        <DatosDelTitular
          idioma="br"
          introduccion="O controlador dos dados pessoais coletados por meio do ApoyaClub é:"
        />
        <p>
          O tratamento de dados de pessoas no Brasil segue a Lei Geral de Proteção de Dados Pessoais (LGPD, Lei nº
          13.709/2018), que se aplica mesmo que o controlador esteja na Espanha, porque o serviço é oferecido a pessoas no
          Brasil.
        </p>
        <p>
          O ApoyaClub é um agente de tratamento de pequeno porte e, como permite a Resolução CD/ANPD nº 2/2022, não
          nomeou um encarregado. Para qualquer pedido ou dúvida sobre os seus dados, o canal de atendimento é {correo()}.
        </p>
      </section>

      <section>
        <h2>2. Quais dados coletamos</h2>
        <p>Depende do tipo de conta:</p>
        <ul>
          <li>Conta (clube e empresa): email e senha (criptografada).</li>
          <li>
            Perfil do clube: nome, cidade, estado, CEP, instalações, site, redes sociais, descrição, logotipo e fotos, nome
            e telefone de contato (só são exibidos publicamente se o clube autorizar), nível esportivo, história, números
            de audiência e, sobre as categorias de base, apenas totais agregados (número de equipes, atletas e famílias —
            nunca nomes nem fotos individuais de menores por esse formulário).
          </li>
          <li>Perfil da empresa: nome, setor, cidade, site, orçamento indicativo e objetivos de patrocínio.</li>
          <li>
            Oportunidades de patrocínio publicadas pelo clube e pedidos de contato que uma empresa envia a um clube
            (incluem a mensagem escrita pela empresa).
          </li>
          <li>
            Dados de pagamento: ao assinar, o clube paga pela Stripe, com Pix ou cartão. O ApoyaClub não guarda o número do
            cartão; a Stripe atua como operadora para a cobrança.
          </li>
          <li>Registro de consentimentos: o que cada usuário aceitou e quando.</li>
        </ul>
      </section>

      <section>
        <h2>3. Para que usamos os dados e com qual base legal</h2>
        <p>
          Os dados servem para criar e gerenciar a conta, exibir a página pública do clube e o seu catálogo de
          oportunidades às empresas, permitir a busca e o contato entre clube e empresa, gerenciar a assinatura paga do
          clube, gerar o dossiê em PDF que o próprio clube pede e cumprir obrigações legais (faturamento, resposta aos
          pedidos dos titulares). As bases legais são a execução do contrato de uso da Plataforma (LGPD, art. 7º, V), o
          cumprimento de obrigação legal (art. 7º, II) e, para as comunicações entre clube e empresa, o legítimo
          interesse de facilitar o contato que ambas as partes buscaram (art. 7º, IX).
        </p>
        <p>
          O ApoyaClub também usa o email da conta e o nome e telefone de contato que o clube informa no perfil para falar
          com o clube sobre a sua conta, a assinatura e o uso da Plataforma (avisos, ajuda e acompanhamento), por email,
          telefone ou WhatsApp, com base na execução do contrato e no legítimo interesse de apoiar o clube. Esses dados
          não são usados para publicidade de terceiros, e o clube pode pedir a qualquer momento que não seja contatado
          por telefone ou WhatsApp, escrevendo para o canal de atendimento.
        </p>
        <p>
          Quem pede, a partir da busca e sem criar conta, que o avisemos quando houver clubes numa região nos informa o
          seu email e o que procurava (país, região e modalidade). Usamos isso apenas para enviar esses avisos e para a
          equipe do ApoyaClub saber em que regiões há empresas interessadas. A base legal é o consentimento (art. 7º, I),
          que pode ser revogado a qualquer momento pelo link de cancelamento de cada email.
        </p>
      </section>

      <section>
        <h2>4. Com quem compartilhamos os dados</h2>
        <p>
          O ApoyaClub trabalha com operadores que só tratam os dados conforme as suas instruções e para prestar o serviço:
          Supabase (banco de dados, autenticação e armazenamento de imagens), Stripe (pagamentos e assinaturas), Resend
          (envio de emails) e Vercel (hospedagem). Os dados do catálogo público de um clube (identidade, oportunidades)
          ficam visíveis para as empresas, porque essa visibilidade é o propósito do serviço. O ApoyaClub não vende dados
          a terceiros.
        </p>
        <p>
          No Brasil, o ApoyaClub trabalha com um representante, que acompanha os clubes do país. Ele só pode ver os dados
          dos clubes do Brasil (os mesmos que vê a equipe do ApoyaClub, incluindo o email e o telefone de contato) e apenas
          para acompanhá-los em nome do ApoyaClub.
        </p>
      </section>

      <section>
        <h2>5. Transferência internacional de dados</h2>
        <p>
          Os dados são armazenados fora do Brasil: o banco de dados, as contas de usuário e as imagens ficam em servidores
          na Irlanda (Supabase, região da União Europeia), e o envio de emails também é feito a partir da região europeia
          do fornecedor (Resend). Alguns fornecedores — a hospedagem da aplicação (Vercel), a cobrança da assinatura
          (Stripe) e o registro de erros técnicos (Sentry) — podem tratar dados nos Estados Unidos ou em outros países.
        </p>
        <p>
          Essas transferências são feitas nos termos do art. 33 da LGPD, com base nas garantias contratuais que esses
          fornecedores oferecem para transferências internacionais, e são necessárias para prestar o serviço que você
          contratou. Se quiser saber qual fornecedor trata qual dado e onde, escreva para {correo()}.
        </p>
      </section>

      <section>
        <h2>6. Menores e dados das categorias de base</h2>
        <p>
          O ApoyaClub é feito para pessoas adultas responsáveis pelo clube ou pela empresa, não para ser usado
          diretamente por menores. Os dados sobre as categorias de base de um clube são sempre coletados de forma
          agregada (totais de equipes, atletas e famílias), nunca como nomes, fotos ou fichas individuais de crianças ou
          adolescentes.
        </p>
        <p>
          Antes de enviar qualquer foto, a Plataforma pede ao clube que confirme que ela não mostra menores
          identificáveis sem o consentimento específico e em destaque de pelo menos um dos pais ou do responsável legal,
          como exige o art. 14 da LGPD. Se o clube tiver esse consentimento (por exemplo, para uma foto de equipe
          autorizada pelas famílias), é responsável por guardar a prova.
        </p>
      </section>

      <section>
        <h2>7. Por quanto tempo guardamos os dados</h2>
        <p>
          Os dados são guardados enquanto a conta estiver ativa. Se a conta for excluída (veja o ponto 9), são apagados
          de forma definitiva, como prevê o Marco Civil da Internet, salvo os que a lei obrigue a guardar por mais tempo.
        </p>
        <p>
          Há duas exceções. A primeira são os dados de faturamento das assinaturas cobradas, que a lei fiscal obriga a
          guardar pelo prazo que define. A segunda é o registro de consentimentos — qual versão destes termos cada usuário
          aceitou e quando —, que é a única forma de provar que o consentimento existiu.
        </p>
        <p>Os pedidos de contato que uma empresa envia a um clube fazem parte dos dados do clube e são apagados com a conta.</p>
      </section>

      <section>
        <h2>8. Os seus direitos</h2>
        <p>Pelo art. 18 da LGPD, você pode pedir a qualquer momento:</p>
        <ul>
          <li>a confirmação de que tratamos os seus dados e o acesso a eles;</li>
          <li>a correção de dados incompletos, inexatos ou desatualizados;</li>
          <li>a anonimização, o bloqueio ou a eliminação de dados desnecessários, excessivos ou tratados em desconformidade com a lei;</li>
          <li>a portabilidade dos dados;</li>
          <li>a eliminação dos dados tratados com o seu consentimento;</li>
          <li>informação sobre com quem compartilhamos os dados;</li>
          <li>informação sobre a possibilidade de não dar o consentimento e as consequências disso;</li>
          <li>a revogação do consentimento;</li>
          <li>a oposição a um tratamento feito com outra base legal, se não cumprir a lei.</li>
        </ul>
        <p>
          Para o acesso e a portabilidade, pode baixar todos os seus dados no seu painel (&quot;Privacidade e dados&quot;
          → &quot;Baixar meus dados&quot;); para a eliminação, pode excluir a conta no mesmo lugar. Para os demais
          direitos, escreva para {correo()}. Se considerar que os seus direitos não foram respeitados, pode apresentar
          uma petição à Autoridade Nacional de Proteção de Dados (ANPD, www.gov.br/anpd).
        </p>
      </section>

      <section>
        <h2>9. Baixar os dados e excluir a conta</h2>
        <p>
          No seu painel você pode, a qualquer momento e sem falar com ninguém, baixar uma cópia de todos os seus dados em
          um arquivo e excluir a conta de forma definitiva (o que também cancela qualquer assinatura ativa e apaga as suas
          imagens).
        </p>
      </section>

      <section>
        <h2>10. Segurança</h2>
        <p>
          As senhas são guardadas criptografadas, nunca em texto simples. O acesso aos dados de cada conta é restrito por
          permissões no banco de dados (só o próprio clube ou empresa pode ler e escrever os seus dados privados), e as
          comunicações com a Plataforma trafegam criptografadas (HTTPS). Se houver um incidente de segurança que possa
          causar risco ou dano relevante, avisaremos a ANPD e as pessoas afetadas, como prevê a LGPD.
        </p>
      </section>

      <section>
        <h2>11. Cookies</h2>
        <p>
          O ApoyaClub usa cookies técnicos necessários e, se você aceitar, cookies adicionais. Veja os detalhes na{" "}
          {enlace("/cookies", "Política de Cookies")}.
        </p>
      </section>

      <section>
        <h2>12. Mudanças nesta política</h2>
        <p>
          Se esta política mudar de forma relevante, você será avisado na Plataforma e a data de &quot;última
          atualização&quot; desta página será atualizada.
        </p>
      </section>
    </LegalPageShell>
  );
}

export function CookiesBr() {
  return (
    <LegalPageShell titulo="Política de Cookies" actualizado={formatearFechaLegal(V.cookies, INTL)} textoEnIdioma>
      <section>
        <h2>1. O que são cookies</h2>
        <p>
          Cookies são pequenos arquivos que um site guarda no seu navegador para lembrar informações entre visitas, como o
          fato de você ter feito login ou a escolha que fizer em um aviso como este. Esta política segue o Guia
          orientativo da ANPD &quot;Cookies e proteção de dados pessoais&quot;.
        </p>
      </section>

      <section>
        <h2>2. Cookies necessários (sempre ativos)</h2>
        <p>
          São estritamente necessários para a Plataforma funcionar e, por isso, não dependem do seu consentimento. No
          ApoyaClub são:
        </p>
        <ul>
          <li>Cookies de sessão do Supabase Auth: mantêm o seu login como clube ou empresa enquanto você navega no painel.</li>
          <li>Cookie de preferência de cookies: guarda se você aceitou ou recusou os cookies não necessários, para não perguntar de novo a cada visita.</li>
          <li>
            Cookie do menu do painel (<code>menu-panel</code>): só é guardado se você recolher o menu lateral do painel,
            para que ele continue recolhido ao mudar de página. Dura um ano e é apagado quando você o abre de novo.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Cookies não necessários</h2>
        <p>
          Hoje o ApoyaClub não instala cookies de análise, publicidade nem redes sociais. Se forem incorporados no futuro,
          serão descritos aqui (finalidade, fornecedor e duração) e só serão ativados se você os aceitar expressamente no
          aviso de cookies, sem opções pré-marcadas.
        </p>
      </section>

      <section>
        <h2>4. Como gerenciar a sua escolha</h2>
        <p>
          Você pode aceitar ou recusar os cookies não necessários no aviso que aparece na primeira visita, com a mesma
          facilidade nos dois casos. Também pode apagar os cookies já guardados nas configurações do seu navegador a
          qualquer momento.
        </p>
      </section>
    </LegalPageShell>
  );
}

export function CondicionesBr() {
  return (
    <LegalPageShell titulo="Termos de Uso" actualizado={formatearFechaLegal(V.terms, INTL)} textoEnIdioma>
      <section>
        <h2>1. O que é o ApoyaClub</h2>
        <p>
          O ApoyaClub é uma plataforma que conecta clubes esportivos com empresas que querem patrociná-los ou colaborar
          com eles. O clube publica a sua página, o seu catálogo de oportunidades de patrocínio e, se quiser, um dossiê
          para download; a empresa busca e filtra essas oportunidades e entra em contato diretamente com o clube que lhe
          interessa.
        </p>
      </section>

      <section>
        <h2>2. A Plataforma não participa do acordo</h2>
        <p>
          O ApoyaClub oferece as ferramentas (página, catálogo, busca, dossiê, mensagens de contato), mas não participa da
          negociação nem da assinatura do patrocínio, não gerencia nem cobra nenhum pagamento entre o clube e a empresa e
          não atua como agência ou intermediário. O acordo comercial, as suas condições e o seu cumprimento são de
          responsabilidade exclusiva do clube e da empresa. A Plataforma não cobra nenhuma comissão sobre esses acordos.
        </p>
      </section>

      <section>
        <h2>3. Conta de clube: preço e assinatura</h2>
        <p>
          O cadastro do clube inclui um período de teste gratuito (de 30 dias, ou mais longo nas campanhas que forem
          anunciadas). Depois, o clube escolhe um dos planos da página de preços, cobrado como assinatura recorrente pela
          Stripe, com Pix ou cartão brasileiro. No Brasil: Mensal, R$ 89/mês; Temporada, R$ 790/ano; ou Fundador, R$
          590/ano com o preço congelado enquanto continuar ativo (vagas limitadas). Os planos do Brasil são só para
          clubes do Brasil e são pagos com Pix ou com cartão emitido no Brasil; se forem pagos por outro meio, a
          assinatura é cancelada e o valor cobrado é devolvido.
        </p>
        <p>
          O clube pode cancelar a assinatura a qualquer momento no seu painel; o acesso às funções pagas continua até o
          fim do período já pago. Se a assinatura não estiver ativa, o clube mantém os seus dados, mas a sua página
          pública e as suas oportunidades deixam de ficar visíveis para as empresas.
        </p>
      </section>

      <section>
        <h2>4. Direito de arrependimento</h2>
        <p>
          Se o clube contratar como consumidor, pode desistir da contratação em até 7 dias a partir da primeira cobrança,
          como prevê o art. 49 do Código de Defesa do Consumidor, e terá o valor pago devolvido integralmente. Para isso,
          basta escrever para {correo()} pelo mesmo email da conta, dentro desse prazo. Confirmaremos o recebimento do
          pedido e faremos o estorno pelo mesmo meio de pagamento.
        </p>
      </section>

      <section>
        <h2>5. Conta de empresa</h2>
        <p>O acesso para empresas é e será gratuito.</p>
      </section>

      <section>
        <h2>6. Veracidade dos dados e conteúdos publicados</h2>
        <p>
          Cada clube e cada empresa são responsáveis pela veracidade, exatidão e legalidade dos dados e conteúdos que
          publicam no seu perfil (identidade, números, fotos, catálogo de oportunidades, mensagens de contato). O
          ApoyaClub não verifica ativamente esses conteúdos, mas pode retirá-los se souber que violam a lei, estes termos
          ou direitos de terceiros.
        </p>
      </section>

      <section>
        <h2>7. Dados de crianças e adolescentes</h2>
        <p>
          Os clubes com categorias de base podem lidar com dados de menores. Ao usar a Plataforma, o clube se compromete a
          seguir as indicações que aparecem no seu painel (dados das categorias de base só agregados, e consentimento
          antes de enviar qualquer foto em que se possa identificar um menor) e a ter o consentimento de pelo menos um dos
          pais ou do responsável legal quando for necessário, como exige a LGPD. Mais informações na{" "}
          {enlace("/privacidad", "Política de Privacidade")}.
        </p>
      </section>

      <section>
        <h2>8. Uso indevido da Plataforma</h2>
        <p>Ao usar o ApoyaClub, você se compromete a não fazer nada do seguinte:</p>
        <ul>
          <li>Se passar por um clube, uma empresa ou uma pessoa que não é, ou criar a ficha de um clube sem a autorização dele.</li>
          <li>Publicar informação falsa ou enganosa sobre o clube, as suas equipes, a sua audiência ou o que oferece a um patrocinador.</li>
          <li>
            Enviar imagens, vídeos, escudos ou marcas sobre os quais não tenha direitos, ou em que apareçam pessoas — em
            especial menores — sem o consentimento delas ou dos pais ou responsáveis legais.
          </li>
          <li>
            Usar os dados de contato da Plataforma para algo diferente de falar da colaboração concreta que os motivou. Em
            especial, não podem ser usados para enviar publicidade não solicitada, incluídos em listas de email, cedidos
            ou vendidos a terceiros.
          </li>
          <li>Extrair de forma massiva e automatizada o conteúdo da Plataforma, com robôs, scripts ou qualquer outro meio.</li>
          <li>Tentar acessar contas, dados ou áreas que não são suas, ou alterar o funcionamento do serviço.</li>
          <li>Publicar conteúdo ilícito, ofensivo ou discriminatório.</li>
        </ul>
        <p>
          O descumprimento pode levar à retirada do conteúdo, à suspensão da conta ou ao seu cancelamento, conforme a
          gravidade. Se causar danos a outro usuário ou a terceiros, quem os causou responde por eles.
        </p>
      </section>

      <section>
        <h2>9. Cancelamento e exclusão da conta</h2>
        <p>
          O clube ou a empresa podem excluir a conta a qualquer momento no painel, em &quot;Privacidade e dados&quot;. A
          exclusão cancela qualquer assinatura ativa e apaga de forma definitiva os dados e imagens da conta, salvo o que
          a lei obrigue a guardar.
        </p>
      </section>

      <section>
        <h2>10. Mudanças nestes termos</h2>
        <p>
          Estes termos podem mudar, por exemplo se mudarem as funções da Plataforma ou a lei aplicável. Cada versão tem a
          sua data de última atualização no topo desta página.
        </p>
        <p>
          Se a mudança afetar de forma relevante os seus direitos ou o que você paga, avisaremos por email com
          antecedência suficiente antes de entrar em vigor, e você poderá cancelar sem multa se não concordar. As mudanças
          menores — corrigir uma redação, acrescentar um esclarecimento — são publicadas diretamente nesta página.
        </p>
      </section>

      <section>
        <h2>11. Lei aplicável e foro</h2>
        <p>
          Para os serviços prestados no Brasil, aplica-se a legislação brasileira, incluindo o Marco Civil da Internet, a
          LGPD e o Código de Defesa do Consumidor. Você pode recorrer ao foro brasileiro e, se for consumidor, ao foro do
          seu domicílio.
        </p>
      </section>
    </LegalPageShell>
  );
}
