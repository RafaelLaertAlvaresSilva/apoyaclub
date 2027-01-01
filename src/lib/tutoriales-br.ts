/**
 * «Como se usa» em português do Brasil (trata por «você», como o painel em BR).
 *
 * Mesmos passos que os de espanhol (`tutoriales.ts`), com capturas do
 * painel neste idioma, feitas por Claude no clube de teste de Rafael
 * (1/1/2027) e guardadas em `public/tutoriales/br/`. Os textos entre
 * «» copiam os do painel em BR.
 */
import type { Tutorial } from "./tutoriales";

export const TUTORIALES_BR: Record<string, Tutorial> = {
  pagina: {
    intro:
      "Sua página é a primeira coisa que uma empresa vê do seu clube: a capa, o escudo, as equipes e a história, tudo em um endereço que você pode compartilhar. Ela é preenchida por partes, e cada parte é salva separadamente.",
    pasos: [
      {
        titulo: "Abra «Perfil do clube»",
        texto:
          "No menu do painel, dentro de «Meu clube», clique em «Perfil do clube» (no computador o menu fica à esquerda; no celular, abra pelo botão «Menu do painel», lá em cima). Aparecem as seis partes: Identidade, Nível esportivo, Equipes, Instalações, História e Ação social. Você pode preencher na ordem que quiser.",
        imagen: "br/pagina-1.webp",
        ancho: 1408,
        alto: 720,
        alt: "O painel do clube com «Perfil do clube» e suas seis partes marcados no menu da esquerda.",
      },
      {
        titulo: "Coloque a capa e o escudo",
        texto:
          "Em «Identidade», envie a imagem de capa com «Mudar capa» e o escudo com «Mudar logotipo». Com a barra «Que parte da foto se vê» você escolhe que parte da capa aparece no alto da sua página.",
        imagen: "br/pagina-2.webp",
        ancho: 1408,
        alto: 840,
        alt: "A parte «Identidade» com a imagem de capa do clube marcada.",
      },
      {
        titulo: "Conte em que categoria vocês jogam",
        texto:
          "Em «Nível esportivo», escreva a categoria máxima da equipe masculina e da feminina, com uma foto de cada uma e uma frase sobre a foto. Mais abaixo, em «Competições», você pode contar em que campeonatos vocês jogam.",
        imagen: "br/pagina-3.webp",
        ancho: 1408,
        alto: 840,
        alt: "A parte «Nível esportivo» com a categoria máxima e a foto de cada equipe principal marcadas.",
      },
      {
        titulo: "Adicione suas equipes",
        texto:
          "Em «Equipes» aparece cada equipe do clube com a categoria, quantos atletas tem e os resultados. Com «Editar dados» você muda o que precisar e com «Mudar foto» coloca a foto da equipe.",
        imagen: "br/pagina-4.webp",
        ancho: 1408,
        alto: 660,
        alt: "A lista de equipes do clube com a primeira marcada.",
        consejo:
          "Quem envia as fotos é você: é preciso ter a autorização de quem aparece nelas e, se houver menores, dos pais ou responsáveis.",
      },
      {
        titulo: "Veja como uma empresa vê a página",
        texto:
          "Quando quiser ver o resultado, clique em «Ver a sua página pública», no mesmo menu do painel. Sua página abre do jeito que uma empresa vê.",
        imagen: "br/pagina-5.webp",
        ancho: 1408,
        alto: 914,
        alt: "O botão «Ver a sua página pública» marcado no menu do painel.",
      },
      {
        titulo: "Revise e compartilhe",
        texto:
          "No alto aparecem o escudo, o nome e os números do clube: esporte, categoria máxima, atletas, equipes de base e onde fica. Se algo não estiver certo, volte à parte correspondente do perfil e mude. Com «Compartilhar link» você pega o endereço da sua página para mandar a uma empresa.",
        imagen: "br/pagina-6.webp",
        ancho: 1360,
        alto: 836,
        alt: "A página pública do clube com o escudo, o nome e os números do clube marcados.",
      },
    ],
  },
  oportunidades: {
    intro:
      "Uma oportunidade é o que você oferece a uma empresa em troca do patrocínio, com o preço: um reel, um treino aberto, uma faixa no ginásio… É o que a empresa olha e escolhe na sua página.",
    pasos: [
      {
        titulo: "Entre em «Oportunidades»",
        texto:
          "No menu do painel, dentro de «Procurar patrocinadores», clique em «Oportunidades». Para criar uma, clique em «+ Nova oportunidade».",
        imagen: "br/oportunidades-1.webp",
        ancho: 1408,
        alto: 914,
        alt: "A página «Oportunidades de patrocínio» com o quadro «Gerar minhas oportunidades» e o botão «+ Nova oportunidade» marcados.",
        consejo:
          "Se não souber o que oferecer, clique em «Gerar minhas oportunidades»: o painel sugere várias com os dados do seu perfil e você só precisa revisar e publicar.",
      },
      {
        titulo: "Escolha uma ideia",
        texto:
          "No passo 1 as ideias estão organizadas por temas: equipes, redes sociais, eventos, categorias de base, loja do clube… Clique no tema que interessar para ver as ideias. Se preferir escrever do zero, vá direto para o passo 2.",
        imagen: "br/oportunidades-2.webp",
        ancho: 1408,
        alto: 800,
        alt: "O passo 1 de «Nova oportunidade» com os temas de ideias marcados.",
      },
      {
        titulo: "Clique em «Usar esta ideia»",
        texto:
          "Cada ideia explica o que é, o que a empresa recebe e quanto tempo dura. Quando encontrar uma que combine com o seu clube, clique em «Usar esta ideia» e o formulário abaixo fica quase todo preenchido.",
        imagen: "br/oportunidades-3.webp",
        ancho: 1408,
        alto: 954,
        alt: "Várias ideias de patrocínio com a primeira marcada, com o botão «Usar esta ideia».",
      },
      {
        titulo: "Revise o essencial e coloque o preço",
        texto:
          "No passo 2, marque se você oferece patrocínio ou se precisa de um serviço ou produto (um fisioterapeuta, um ônibus, material…) e revise o nome e o tipo. No passo 3, escreva o valor e quanto tempo dura.",
        imagen: "br/oportunidades-4.webp",
        ancho: 1408,
        alto: 850,
        alt: "Os passos «O essencial» e «Preço e duração» com «O que é isto?» e o valor marcados.",
        consejo:
          "O preço é você quem define. Se não souber quanto pedir, no alto da página tem a «Calculadora de patrocínio».",
      },
      {
        titulo: "Adicione uma foto e publique",
        texto:
          "No passo 4 você pode adicionar até três fotos: ver onde vai ficar a faixa ou o logo convence mais do que qualquer descrição. O passo 5 é opcional. Quando os campos com * estiverem preenchidos, clique em «Publicar oportunidade».",
        imagen: "br/oportunidades-5.webp",
        ancho: 1408,
        alto: 954,
        alt: "Os passos «Fotos» e «Para convencer mais» com os botões «Adicionar uma foto» e «Publicar oportunidade» marcados.",
      },
      {
        titulo: "Mantenha tudo em dia",
        texto:
          "Suas oportunidades aparecem na lista. Quando estiver negociando uma com uma empresa, marque como «Reservada», e como «Fechada» quando não estiver mais disponível. Com «Editar» você muda o que quiser, e em «Mais» pode duplicar ou arquivar.",
        imagen: "br/oportunidades-6.webp",
        ancho: 1408,
        alto: 660,
        alt: "Uma oportunidade da lista com os botões «Disponível», «Reservada», «Fechada», «Visualizar», «Editar» e «Mais» marcados.",
      },
      {
        titulo: "Veja como a empresa vê",
        texto:
          "Clique em «Visualizar» para ver a oportunidade do jeito que aparece para uma empresa: a foto, o preço e o que ela recebe. Confira se está tudo claro e sem erros de digitação.",
        imagen: "br/oportunidades-7.webp",
        ancho: 880,
        alto: 874,
        alt: "A oportunidade «Entrenamiento abierto patrocinado» vista como uma empresa vê, com o preço e o que a empresa recebe marcados.",
      },
    ],
  },
  dossier: {
    intro:
      "O dossiê é o documento que você manda para uma empresa: seu clube em um PDF, com seus números, seus patrocinadores e as oportunidades que você escolher. Ele é montado sozinho com os dados do seu painel; você decide o que aparece e em que ordem.",
    pasos: [
      {
        titulo: "Escolha as seções e a ordem",
        texto:
          "No menu do painel, dentro de «Procurar patrocinadores», clique em «Dossiê». Em «Seções e ordem», marque as seções que quiser (identidade, história, equipes, categorias de base…) e suba ou desça com as setas. O que você não marcar não aparece.",
        imagen: "br/dossier-1.webp",
        ancho: 1408,
        alto: 914,
        alt: "A página «Dossiê comercial em PDF» com a lista «Seções e ordem» marcada.",
      },
      {
        titulo: "Decida como aparecem seus patrocinadores",
        texto:
          "Em «Patrocinadores no dossiê» você escolhe que categorias aparecem (principal, oficiais…) e como: com o logo ou só com o nome, e separados por categoria ou todos juntos. Mostrar quem já apoia vocês passa confiança para a empresa nova.",
        imagen: "br/dossier-2.webp",
        ancho: 1408,
        alto: 670,
        alt: "A seção «Patrocinadores no dossiê» marcada, com as categorias e as opções «Com o logo» e «Separados por categoria». Os nomes dos patrocinadores estão desfocados.",
        consejo:
          "Os patrocinadores e a categoria de cada um são alterados em «Patrocinadores», no menu do painel.",
      },
      {
        titulo: "Marque as oportunidades que vai oferecer",
        texto:
          "Em «Oportunidades a incluir» aparecem todas as suas oportunidades com o preço, e também o que vocês precisam em troca de visibilidade. Deixe marcadas as que combinam com a empresa para quem você vai mandar.",
        imagen: "br/dossier-3.webp",
        ancho: 1408,
        alto: 660,
        alt: "A lista «Oportunidades a incluir» marcada, com cada oportunidade e seu preço.",
      },
      {
        titulo: "Fotos e código QR",
        texto:
          "Em «Fotos» você escolhe se aparecem as fotos das oportunidades e as das equipes principais. Em «Código QR» você escolhe para onde o QR do dossiê leva: para a sua página no ApoyaClub, para o seu vídeo de apresentação ou para outro link.",
        imagen: "br/dossier-4.webp",
        ancho: 1408,
        alto: 920,
        alt: "As seções «Fotos» e «Código QR» marcadas.",
      },
      {
        titulo: "Baixe ou compartilhe com um link",
        texto:
          "Clique em «Baixar PDF» para baixar com o que estiver marcado naquele momento, sem precisar salvar antes. O PDF é o que você manda para a empresa; o Word é para você, caso queira mudar textos. Se preferir mandar um link, marque «Ativar link público» e clique em «Salvar seleção»: aparece o endereço com o botão «Copiar link».",
        imagen: "br/dossier-5.webp",
        ancho: 1408,
        alto: 724,
        alt: "Os botões «Baixar PDF» e «Baixar Word» e a seção «Compartilhar com um link público» marcados.",
        consejo:
          "Antes de mandar, baixe e confira o dossiê inteiro. Com «Expiração» você pode fazer o link parar de funcionar em uma data.",
      },
      {
        titulo: "Assim fica o seu dossiê",
        texto:
          "A primeira página traz sua capa e seu escudo, os números do clube (público, atletas, famílias, sócios) e a partir de quanto dá para colaborar. Depois vêm as seções que você marcou, na sua ordem. Os números saem do que você preencheu no painel: quanto mais completo, melhor o dossiê.",
        imagen: "br/dossier-6.webp",
        ancho: 761,
        alto: 720,
        alt: "A primeira página do dossiê em PDF do clube, com a capa, o escudo, os números do clube e o valor a partir do qual dá para colaborar.",
      },
    ],
  },
  buscarEmpresas: {
    intro:
      "Mostra os negócios que existem perto do seu clube, por tipo (cafeterias, academias, imobiliárias…), com o telefone e a quantos quilômetros ficam. Assim você sabe a quem oferecer o patrocínio sem procurar um por um.",
    pasos: [
      {
        titulo: "Escolha que negócios buscar",
        texto:
          "No menu do painel, dentro de «Procurar patrocinadores», clique em «Buscar empresas». Marque até quatro tipos de negócio e escolha a distância (5, 15, 30 ou 50 km), ou escreva outra cidade. Depois clique em «Buscar perto do meu clube».",
        imagen: "br/buscar-empresas-1.webp",
        ancho: 1408,
        alto: 700,
        alt: "A página «Buscar negócios perto do seu clube» com três tipos de negócio, a distância e o botão de buscar marcados.",
        consejo:
          "Você tem 12 buscas por mês e cada tipo conta como uma. Se não souber por onde começar, «Mistura recomendada» marca vários tipos de uma vez.",
      },
      {
        titulo: "Veja os negócios que aparecem",
        texto:
          "Eles aparecem agrupados por tipo. De cada negócio você vê o nome, a nota no Google, a quantos quilômetros fica, o endereço e o telefone, e com «Ver no Google Maps» vê no mapa. Embaixo de cada tipo, «Ver mais» mostra o resto.",
        imagen: "br/buscar-empresas-2.webp",
        ancho: 1408,
        alto: 800,
        alt: "Os resultados de imobiliárias perto do clube, com um cartão de negócio marcado. Os dados dos negócios estão desfocados.",
      },
      {
        titulo: "Salve os que interessam",
        texto:
          "Clique em «+ Salvar em A quem escrever» nos negócios a quem você quer oferecer o patrocínio: o botão muda para «Salvo» e o negócio vai para a sua lista de «A quem escrever», onde você faz o acompanhamento. Se ele já estava na sua lista, o painel avisa.",
        imagen: "br/buscar-empresas-3.webp",
        ancho: 1408,
        alto: 920,
        alt: "Um negócio já salvo, com o botão «Salvo», e o quadro «Como fazer o primeiro contato» marcados. Os dados dos negócios estão desfocados.",
        consejo:
          "Para o primeiro contato, é melhor uma ligação curta ou passar no local do que um e-mail sem aviso: diga quem você é, de que clube, e pergunte se pode mostrar o dossiê em dois minutos.",
      },
    ],
  },
  ideas: {
    intro:
      "Mais de 100 ideias de patrocínio já escritas, organizadas por temas: o que é cada uma, o que a empresa recebe e quanto tempo dura. Servem para você não começar do zero e para descobrir espaços que seu clube pode vender e em que ainda não tinha pensado.",
    pasos: [
      {
        titulo: "Abra «+ Nova oportunidade»",
        texto:
          "As ideias ficam dentro de «Oportunidades», no menu do painel. Clique em «+ Nova oportunidade» e o formulário abre com as ideias no alto.",
        imagen: "br/ideas-1.webp",
        ancho: 1408,
        alto: 914,
        alt: "A página «Oportunidades de patrocínio» com o botão «+ Nova oportunidade» marcado.",
      },
      {
        titulo: "Escolha um tema",
        texto:
          "No passo 1 as ideias estão agrupadas por temas: equipes, uniformes, instalações, redes sociais, categorias de base, eventos, famílias e sócios… Clique em um tema e as ideias aparecem embaixo.",
        imagen: "br/ideas-2.webp",
        ancho: 1408,
        alto: 800,
        alt: "Os temas de ideias do passo 1 marcados.",
      },
      {
        titulo: "Leia a ideia e use",
        texto:
          "Cada ideia diz o que é, o que a empresa recebe e quanto tempo dura. Por exemplo, em «Uniformes» cada espaço da roupa é vendido separadamente: o peito, as costas, a manga, o shorts… Quando encontrar uma que combine, clique em «Usar esta ideia».",
        imagen: "br/ideas-3.webp",
        ancho: 1408,
        alto: 954,
        alt: "As ideias do tema «Uniformes», com a ideia «Peito da camisa de jogo» e seu botão «Usar esta ideia» marcados.",
      },
      {
        titulo: "Deixe a ideia com a cara do seu clube",
        texto:
          "O formulário abaixo fica quase todo preenchido com a ideia. Antes de publicar, acrescente algo de vocês: quantas pessoas vão aos seus jogos, quantas equipes vocês têm, quantos seguidores. Se todos os clubes publicarem o mesmo texto, a empresa não vai saber por que escolher vocês.",
        imagen: "br/ideas-4.webp",
        ancho: 1408,
        alto: 800,
        alt: "O aviso «Acrescente algo seu antes de publicar» e o nome da oportunidade já preenchido, marcados.",
        consejo:
          "O resto (preço, fotos, publicar) é igual a qualquer oportunidade: está no tutorial de «Oportunidades de patrocínio».",
      },
    ],
  },
  objetivos: {
    intro:
      "Sua lista de empresas a quem oferecer o patrocínio: com quem falar, quando ligar de novo e em que pé está cada uma. Assim você não esquece nenhuma e sabe sempre com quem precisa insistir.",
    pasos: [
      {
        titulo: "Veja como está a sua lista",
        texto:
          "No menu do painel, dentro de «Procurar patrocinadores», clique em «A quem escrever». No alto fica o resumo: para quantas você precisa ligar hoje, quantas estão a contatar, contatadas, interessadas, com acordo fechado ou que disseram que não. Para cadastrar uma empresa nova, clique em «+ Adicionar empresa».",
        imagen: "br/objetivos-1.webp",
        ancho: 1408,
        alto: 914,
        alt: "A página «A quem escrever» com o quadro para buscar negócios perto, o resumo da lista e o botão «+ Adicionar empresa» marcados. As empresas da lista estão desfocadas.",
        consejo:
          "Se não souber para quem ligar, «Buscar negócios perto» mostra negócios da sua região com o telefone, e você salva aqui com um clique.",
      },
      {
        titulo: "Cadastre a empresa",
        texto:
          "Escreva o nome da empresa e, se quiser, o que ela faz, de onde vem (família do clube, comércio da região, contato pessoal…), com quem falar, o telefone ou e-mail, quando ligar de novo e uma nota. Depois clique em «Cadastrar».",
        imagen: "br/objetivos-2.webp",
        ancho: 1408,
        alto: 954,
        alt: "O formulário «Cadastrar uma empresa» preenchido com uma empresa inventada, Ferragens Martins, marcado.",
      },
      {
        titulo: "Faça o acompanhamento",
        texto:
          "Cada empresa aparece na sua lista com os dados dela. Quando falar com ela, marque como «Contatada», «Interessada», «Acordo fechado» ou «Disse que não», e coloque em «Ligar de novo em» a data em que precisa insistir. Com «Escrever para ela» você tem o e-mail pronto e, se tiver telefone, «Enviar por WhatsApp».",
        imagen: "br/objetivos-3.webp",
        ancho: 1408,
        alto: 954,
        alt: "Uma empresa da lista com os botões de status e a data para ligar de novo, e o botão «Baixar em Excel», marcados. As outras empresas estão desfocadas.",
        consejo:
          "Com «Baixar em Excel» você leva a lista inteira para uma planilha.",
      },
    ],
  },
  correos: {
    intro:
      "E-mails prontos para cada situação, com os dados do seu clube e da empresa: para uma empresa que já conhece vocês, para uma que não conhece, para pedir um serviço em vez de dinheiro, para tentar de novo, para renovar ou para quando dizem não.",
    pasos: [
      {
        titulo: "Clique em «Escrever para ela»",
        texto:
          "Os e-mails ficam em «A quem escrever». Na empresa para quem você quer escrever, clique em «Escrever para ela» e o e-mail abre embaixo.",
        imagen: "br/correos-1.webp",
        ancho: 1408,
        alto: 954,
        alt: "Uma empresa da lista «A quem escrever» com o botão «Escrever para ela» marcado. As outras empresas estão desfocadas.",
      },
      {
        titulo: "Escolha a situação e o assunto",
        texto:
          "Em «Que situação é», escolha a certa: uma empresa que já conhece vocês, uma que não conhece, pedir um serviço em vez de dinheiro, tentar de novo, responder a quem perguntou, renovar com quem já apoia vocês ou quando dizem não. O e-mail muda sozinho. Depois escolha um dos assuntos.",
        imagen: "br/correos-2.webp",
        ancho: 1408,
        alto: 840,
        alt: "A seção «Escrever para Ferragens Martins» com «Que situação é» e os assuntos marcados.",
      },
      {
        titulo: "Revise e envie",
        texto:
          "O e-mail já traz o nome da pessoa, os números do clube e o link para a sua página. Ajuste do seu jeito e preencha o que estiver entre colchetes. Depois clique em «Copiar o e-mail» para colar onde quiser, ou em «Abrir no meu e-mail» para enviar do seu e-mail.",
        imagen: "br/correos-3.webp",
        ancho: 1408,
        alto: 690,
        alt: "O e-mail pronto com os botões «Copiar o e-mail» e «Abrir no meu e-mail» marcados.",
        consejo:
          "Se aparecer um aviso amarelo, ele mostra o que falta para o e-mail ficar melhor, como o link para o seu dossiê.",
      },
    ],
  },
  tareas: {
    intro:
      "Aqui você registra tudo o que prometeu a cada patrocinador (posts, o logo na camisa, uma visita dos atletas…) com a data, e vai marcando quando estiver feito. Assim você não esquece nada e, no final, pode mostrar tudo o que foi cumprido.",
    pasos: [
      {
        titulo: "Clique em «Registrar algo novo»",
        texto:
          "No menu do painel, dentro de «Acompanhamento», clique em «Tarefas». Para registrar o que prometeu a um patrocinador, clique em «Registrar algo novo».",
        imagen: "br/tareas-1.webp",
        ancho: 1408,
        alto: 914,
        alt: "A página «Tarefas com os seus patrocinadores» com «Registrar algo novo» marcado. Os nomes dos patrocinadores estão desfocados.",
      },
      {
        titulo: "Escolha a empresa e o que ela vai receber",
        texto:
          "Em «Empresa», escolha o patrocinador. Em «O habitual, num clique» estão as coisas mais comuns (publicação no Instagram, story, vídeo, visita dos jogadores, logotipo na camisa, painel no ginásio…): clique em uma e o texto se escreve sozinho.",
        imagen: "br/tareas-2.webp",
        ancho: 1408,
        alto: 480,
        alt: "A lista «Empresa» e os atalhos de «O habitual, num clique» marcados. O nome do patrocinador está desfocado.",
      },
      {
        titulo: "Coloque a data e adicione",
        texto:
          "Em «O que há para fazer», revise o texto e coloque a data-limite (e a partir de quando, se quiser). Em «Notas» você pode anotar detalhes, como quem marcar. Se prometeu várias coisas, clique em «+ Adicionar outro item». No final, clique em «Adicionar à lista».",
        imagen: "br/tareas-3.webp",
        ancho: 1408,
        alto: 742,
        alt: "A seção «O que há para fazer» com a tarefa «Logotipo na camisa», as datas, as notas e o botão «Adicionar à lista» marcados.",
      },
      {
        titulo: "Marque quando estiver feito",
        texto:
          "Em «Tudo o que você prometeu» aparecem as tarefas de cada patrocinador. Com os filtros você vê as pendentes, as atrasadas, as feitas ou todas. Quando cumprir, clique em «Marcar como feito»; se for algo que se repete, «Repetir no próximo mês» registra de novo.",
        imagen: "br/tareas-4.webp",
        ancho: 1408,
        alto: 914,
        alt: "A lista «Tudo o que você prometeu» com os filtros e uma tarefa com os botões «Marcar como feito», «Cancelar», «Editar» e «Repetir no próximo mês» marcados. Os nomes dos patrocinadores estão desfocados.",
        consejo:
          "Com «Relatório PDF» ou «Word», ao lado de cada patrocinador, você prepara um relatório com tudo o que foi cumprido, para enviar você mesmo.",
      },
    ],
  },
  publico: {
    intro:
      "Registre quantas pessoas vão a cada jogo em casa. Com isso, o painel calcula a média de público do seu clube, que é um dos números que mais importam para uma empresa: quantas pessoas vão ver a marca dela.",
    pasos: [
      {
        titulo: "Veja a sua temporada",
        texto:
          "No menu do painel, clique em «Público». No alto você vê o total de pessoas, a média em casa e o melhor jogo da temporada e, embaixo, a média de cada equipe. Se a média dos seus jogos não bater com a do seu perfil, clique em «Usar esta média no meu perfil».",
        imagen: "br/publico-1.webp",
        ancho: 1408,
        alto: 760,
        alt: "O resumo da temporada com o total, a média em casa, o melhor jogo e a média de cada equipe, marcado.",
      },
      {
        titulo: "Registre cada jogo",
        texto:
          "Em «Registrar um jogo», clique em «+ Adicionar jogo» e coloque a data, o adversário, se foi em casa ou fora, quantas pessoas estavam e a equipe. A competição e as notas são opcionais. Depois clique em «Salvar jogo».",
        imagen: "br/publico-2.webp",
        ancho: 1408,
        alto: 650,
        alt: "O formulário «Registrar um jogo» marcado.",
        consejo:
          "Não precisa de um número exato: uma estimativa honesta do público serve, e é o que torna sua média defensável.",
      },
      {
        titulo: "Revise a lista",
        texto:
          "Embaixo aparecem todos os jogos que você registrou nesta temporada, com o público de cada um. Se errou algum, apague e registre de novo.",
        imagen: "br/publico-3.webp",
        ancho: 1408,
        alto: 940,
        alt: "A lista de jogos registrados da temporada, marcada.",
      },
    ],
  },
  alcance: {
    intro:
      "Seus números em um só lugar: equipes, atletas, famílias, sócios, público e seguidores nas redes. São os números que aparecem na sua página e no seu dossiê, e os que uma empresa olha para saber a quantas pessoas a marca dela chega.",
    pasos: [
      {
        titulo: "Coloque os números do clube",
        texto:
          "No menu do painel, clique em «Alcance». Em «O clube», escreva quantas equipes vocês têm e quantos atletas, famílias e sócios.",
        imagen: "br/alcance-1.webp",
        ancho: 1408,
        alto: 914,
        alt: "Os números do clube (equipes, atletas, famílias e sócios) marcados.",
      },
      {
        titulo: "O público sai sozinho",
        texto:
          "O público médio em casa não é digitado aqui: ele sai dos jogos que você registra em «Público». Com «Registrar jogos» você vai direto.",
        imagen: "br/alcance-2.webp",
        ancho: 1408,
        alto: 914,
        alt: "O público médio em casa e o link «Registrar jogos» marcados.",
      },
      {
        titulo: "Adicione suas redes e salve",
        texto:
          "Em «Nas redes», coloque os seguidores de cada rede (Instagram, Facebook, TikTok, X, YouTube) e clique em «Salvar». Com «Ver como aparecem no seu dossiê» você vê como ficam.",
        imagen: "br/alcance-3.webp",
        ancho: 1408,
        alto: 914,
        alt: "Os seguidores nas redes, o botão «Salvar» e o link para o dossiê marcados.",
        consejo:
          "Coloque números reais: a empresa pode conferir olhando as suas redes.",
      },
    ],
  },
  enlazar: {
    intro:
      "Para que as empresas que já seguem vocês cheguem à sua página: o endereço para mandar, um texto para a bio do Instagram e um selo para o site do clube.",
    pasos: [
      {
        titulo: "Copie o endereço da sua página",
        texto:
          "No menu do painel, clique em «Divulgue sua página». Em «O link» está o endereço da sua página: com «Copiar» você manda por WhatsApp, coloca em um e-mail ou na assinatura do clube.",
        imagen: "br/enlazar-1.webp",
        ancho: 1408,
        alto: 760,
        alt: "A seção «O link» com o endereço da página e o botão «Copiar», marcada.",
      },
      {
        titulo: "Coloque na bio do Instagram",
        texto:
          "Em «Instagram» você tem um texto pronto com o endereço. Clique em «Copiar» e cole na bio do perfil do clube ou como link na bio.",
        imagen: "br/enlazar-2.webp",
        ancho: 1408,
        alto: 760,
        alt: "A seção «Instagram» com o texto para a bio e o botão «Copiar», marcada.",
      },
      {
        titulo: "Coloque o selo no site do clube",
        texto:
          "Em «Site do clube» você tem o selo «Apoie-nos no ApoyaClub» e como ele fica. Clique em «Copiar código» e cole na página inicial ou na página de patrocinadores do site de vocês. Se outra pessoa cuida do site, mande o código para ela.",
        imagen: "br/enlazar-3.webp",
        ancho: 1408,
        alto: 740,
        alt: "O selo «Apoie-nos no ApoyaClub», o código e o botão «Copiar código» marcados.",
        consejo:
          "Enquanto sua página estiver oculta ou em teste, quem abrir o link não vai vê-la: deixe-a visível em «Visibilidade e privacidade» antes de compartilhar.",
      },
    ],
  },
  solicitudes: {
    intro:
      "Aqui chegam as mensagens que as empresas mandam pela sua página ou por uma oportunidade. Quando chega uma nova, o menu avisa com um número em vermelho.",
    pasos: [
      {
        titulo: "Leia o pedido",
        texto:
          "No menu do painel, clique em «Pedidos». Cada um mostra quem escreveu, sobre qual oportunidade, a pessoa de contato, o e-mail e a mensagem.",
        imagen: "br/solicitudes-1.webp",
        ancho: 1408,
        alto: 540,
        alt: "Um pedido de contato com o nome, a oportunidade, o e-mail e a mensagem, marcado.",
      },
      {
        titulo: "Marque conforme avança",
        texto:
          "Embaixo de cada pedido você pode marcar em que pé está: novo, visto, em conversa, fechado ou descartado. Assim você sabe sempre quais estão pendentes.",
        imagen: "br/solicitudes-2.webp",
        ancho: 1408,
        alto: 540,
        alt: "Os status do pedido (Novo, Visto, Em conversa, Fechado e Descartado) marcados.",
      },
      {
        titulo: "Responda",
        texto:
          "Clique em «Responder» para escrever para o e-mail da empresa. Quanto antes você responder, melhor: uma empresa que escreve está interessada agora.",
        imagen: "br/solicitudes-3.webp",
        ancho: 1408,
        alto: 540,
        alt: "O botão «Responder» marcado.",
      },
    ],
  },
  patrocinadores: {
    intro:
      "A lista das empresas que já apoiam vocês, com a categoria e o logo de cada uma. Elas aparecem na sua página e no seu dossiê, e mostram para a empresa nova que outras já confiam em vocês.",
    pasos: [
      {
        titulo: "Veja seus patrocinadores",
        texto:
          "No menu do painel, dentro de «Acompanhamento», clique em «Patrocinadores». Eles aparecem agrupados por categoria (principal, oficial, colaborador…). Com as setas você muda a ordem, e com «Editar» ou «Excluir» altera ou tira cada um.",
        imagen: "br/patrocinadores-1.webp",
        ancho: 1408,
        alto: 730,
        alt: "A lista «Patrocinadores atuais» com as categorias, marcada. Os nomes estão desfocados.",
      },
      {
        titulo: "Convide para a rede de empresas",
        texto:
          "Em «Convide seus patrocinadores para a rede de empresas» você tem uma mensagem pronta. Clique em «Copiar mensagem» ou «Abrir no WhatsApp» e mande você mesmo: na rede elas se encontram e oferecem vantagens entre si, e é grátis para elas.",
        imagen: "br/patrocinadores-2.webp",
        ancho: 1408,
        alto: 380,
        alt: "O quadro «Convide seus patrocinadores para a rede de empresas» com os botões, marcado.",
      },
      {
        titulo: "Adicione um novo",
        texto:
          "Mais abaixo, escreva o nome, o site e, se quiser, o e-mail da empresa.",
        imagen: "br/patrocinadores-3.webp",
        ancho: 1408,
        alto: 810,
        alt: "O nome, o site, o e-mail da empresa e o aviso do e-mail de agradecimento, marcados.",
        consejo:
          "Se você colocar o e-mail, ao salvar é enviado em nome do seu clube um agradecimento com o link para a sua página. Se ainda não falou com eles, marque «Não enviar o e-mail a esta empresa».",
      },
      {
        titulo: "Categoria, contribuição e logo",
        texto:
          "Escolha a categoria e desde que ano ela patrocina vocês, conte em uma linha com o que ela contribui e envie o logo. Ao salvar, ela aparece na sua página e no seu dossiê.",
        imagen: "br/patrocinadores-4.webp",
        ancho: 1408,
        alto: 750,
        alt: "A categoria, o ano, «Com o que contribui» e o botão «Enviar logotipo», marcados.",
      },
    ],
  },
  contrato: {
    intro:
      "Um modelo de contrato de patrocínio preenchido com os seus dados, em Word ou em PDF, para você não começar do zero quando fechar um acordo. É orientativo: antes de enviar, revise com um advogado ou um contador.",
    pasos: [
      {
        titulo: "Escolha o que a empresa oferece",
        texto:
          "Entre em «Patrocinadores» e clique em «Preparar contrato». Leia o aviso do alto e escolha se a empresa oferece dinheiro ou um serviço ou material (uniformes, o ônibus, fisioterapia, alimentação…): o contrato muda conforme a escolha.",
        imagen: "br/contrato-1.webp",
        ancho: 1408,
        alto: 660,
        alt: "O aviso de que é um modelo orientativo e a escolha «O que a empresa oferece?», marcados.",
      },
      {
        titulo: "Preencha as cinco seções",
        texto:
          "Os dados do seu clube já vêm preenchidos. Complete os da empresa, o valor e a forma de pagamento, o que o clube oferece em troca (uma coisa por linha) e a vigência. O que você não preencher aparece como «[a preencher]».",
        imagen: "br/contrato-2.webp",
        ancho: 1408,
        alto: 680,
        alt: "A seção «O dinheiro» com o valor, os tributos e a forma de pagamento, marcada.",
      },
      {
        titulo: "Baixe o contrato",
        texto:
          "Marque a caixa confirmando que vai revisar com um advogado ou um contador e clique em «Baixar em Word» ou «Baixar em PDF».",
        imagen: "br/contrato-3.webp",
        ancho: 1408,
        alto: 680,
        alt: "A caixa de confirmação e os botões «Baixar em Word» e «Baixar em PDF» marcados.",
        consejo:
          "Melhor o Word: é o que vocês podem alterar com o advogado ou o contador.",
      },
    ],
  },
  renovaciones: {
    intro:
      "Para não perder o momento de renovar: registre quando termina cada acordo e quando escrever, e o painel prepara a mensagem para conversar sobre isso.",
    pasos: [
      {
        titulo: "Coloque as datas",
        texto:
          "No menu do painel, dentro de «Acompanhamento», clique em «Renovações». Aparecem os seus patrocinadores. Em cada um, coloque quando acaba o acordo e quando escrever: melhor antes de acabar, com tempo para conversar.",
        imagen: "br/renovaciones-1.webp",
        ancho: 1408,
        alto: 760,
        alt: "As datas «Quando escrever» e «Quando acaba o acordo» de um patrocinador, marcadas. Os nomes estão desfocados.",
      },
      {
        titulo: "Registre o que foi combinado",
        texto:
          "Em «O que acordaram», escreva o que a empresa dá e o que vocês dão em troca (por exemplo, o valor, o logo na camisa e os posts). Clique em «Salvar».",
        imagen: "br/renovaciones-2.webp",
        ancho: 1408,
        alto: 760,
        alt: "«O que acordaram» e os botões «Salvar» e «O que escrever para ela», marcados. Os nomes estão desfocados.",
      },
      {
        titulo: "Escreva para renovar",
        texto:
          "Clique em «O que escrever para ela» e aparece uma mensagem pronta, com os anos que a empresa está com vocês. É um ponto de partida: ajuste do seu jeito antes de enviar.",
        imagen: "br/renovaciones-3.webp",
        ancho: 1408,
        alto: 954,
        alt: "A mensagem para propor a renovação, marcada. O nome do patrocinador está desfocado.",
      },
    ],
  },
  accionSocial: {
    intro:
      "O que o seu clube faz fora de campo: visitas a escolas ou associações, campanhas, doações… Aparece na sua página e, para muitas empresas, importa tanto quanto os resultados.",
    pasos: [
      {
        titulo: "Abra «Ação social»",
        texto:
          "No menu do painel, abra «Perfil do clube» e clique em «Ação social». No alto, em «Comunidade», aparecem as ações que você já tem, com «Editar», «Enviar foto» e «Remover».",
        imagen: "br/accionSocial-1.webp",
        ancho: 1408,
        alto: 800,
        alt: "Uma ação social já registrada, marcada.",
      },
      {
        titulo: "Adicione uma ação",
        texto:
          "Escreva o título da ação e, se quiser, uma descrição e uma foto. Depois clique em «Adicionar ação». Você pode adicionar várias.",
        imagen: "br/accionSocial-2.webp",
        ancho: 1408,
        alto: 800,
        alt: "O formulário para adicionar uma ação social, marcado.",
        consejo:
          "Quem envia as fotos é você: é preciso ter a autorização de quem aparece nelas e, se houver menores, dos pais ou responsáveis.",
      },
      {
        titulo: "Salve as ações",
        texto:
          "No final, clique em «Salvar comunidade» para que apareça na sua página.",
        imagen: "br/accionSocial-3.webp",
        ancho: 1408,
        alto: 800,
        alt: "O botão «Salvar comunidade» marcado.",
      },
    ],
  },
  informe: {
    intro:
      "Um relatório em PDF ou Word com tudo o que vocês cumpriram com cada patrocinador. Mandar no meio ou no fim da temporada é o que faz ele renovar.",
    pasos: [
      {
        titulo: "Quando chega a hora, o painel avisa",
        texto:
          "O relatório fica em «Tarefas». No meio da temporada aparece no alto um aviso com os seus patrocinadores: clique em «Gerar relatório de progresso (PDF)» ou «Word».",
        imagen: "br/informe-1.webp",
        ancho: 1408,
        alto: 500,
        alt: "O aviso «Você está no meio da temporada» com os botões do relatório, marcado. Os nomes estão desfocados.",
      },
      {
        titulo: "Ou gere quando quiser",
        texto:
          "Em «Tudo o que você prometeu», ao lado de cada patrocinador, você tem «Relatório PDF» e «Word» para gerar a qualquer momento.",
        imagen: "br/informe-2.webp",
        ancho: 1408,
        alto: 914,
        alt: "Os botões «Relatório PDF» e «Word» de um patrocinador, marcados. Os nomes estão desfocados.",
      },
      {
        titulo: "Marque o que for cumprindo",
        texto:
          "O relatório conta o que você marcou como feito, então clique em «Marcar como feito» em cada tarefa quando cumprir. Depois baixe o relatório e mande você mesmo, por e-mail ou WhatsApp, com duas linhas suas.",
        imagen: "br/informe-3.webp",
        ancho: 1408,
        alto: 914,
        alt: "O botão «Marcar como feito» de uma tarefa, marcado. Os nomes estão desfocados.",
      },
    ],
  },
  calculadora: {
    intro:
      "Diz quanto pedir a cada patrocinador a partir dos seus números: o que custa a temporada menos o que já entra. Aqui tem um exemplo completo e o que fazer depois com o resultado.",
    pasos: [
      {
        titulo: "Coloque quanto custa a temporada",
        texto:
          "No exemplo, um clube com 12.000 reais de gastos: 1.500 de inscrições, 3.000 de uniformes, 4.000 de transporte, 2.000 de arbitragem e 1.500 de aluguel. Deixe em branco o que vocês não tiverem.",
        imagen: "br/calculadora-1.webp",
        ancho: 1264,
        alto: 874,
        alt: "A seção «Quanto custa a temporada» com os gastos do exemplo, marcada.",
        consejo:
          "Se não souber os números exatos, parta das contas da temporada passada. Melhor um número redondo e real do que um bonito.",
      },
      {
        titulo: "Desconte o que já entra",
        texto:
          "Com 5.000 reais de mensalidades e 2.000 de apoio da prefeitura, faltam 5.000. A calculadora divide assim: um master de 2.000 reais, três oficiais de 600 e seis apoiadores de 210. A soma passa um pouco de 5.000 porque arredonda para cima, para os valores ficarem fáceis de falar.",
        imagen: "br/calculadora-2.webp",
        ancho: 1264,
        alto: 874,
        alt: "O que já entra e o resultado com o que se pede a cada nível de patrocinador, marcados.",
      },
      {
        titulo: "Ajuste a divisão à sua região",
        texto:
          "Em «Como vocês querem dividir» você muda quantos patrocinadores quer de cada tipo e quanto cada nível coloca. Se na sua região há poucas empresas grandes, diminua a parte do master e aumente a dos apoiadores. Com a barra do alto você escolhe se tudo o que falta vem do patrocínio ou só uma parte.",
        imagen: "br/calculadora-3.webp",
        ancho: 1264,
        alto: 874,
        alt: "A seção «Como vocês querem dividir» com a barra e o patrocinador master, marcada.",
        consejo:
          "Depois, transforme cada nível em uma oportunidade em «Oportunidades»: uma para o master, outra para os oficiais com «É dividida entre várias empresas?» em 3 e outra para os apoiadores com 6. Assim cada empresa vê o que se pede a ela e o que recebe.",
      },
    ],
  },
};
