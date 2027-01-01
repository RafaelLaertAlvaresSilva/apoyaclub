/**
 * «Como se usa» em português de Portugal (trata por «tu», como o painel em PT).
 *
 * Mesmos passos que os de espanhol (`tutoriales.ts`), com capturas do
 * painel neste idioma, feitas por Claude no clube de teste de Rafael
 * (1/1/2027) e guardadas em `public/tutoriales/pt/`. Os textos entre
 * «» copiam os do painel em PT.
 */
import type { Tutorial } from "./tutoriales";

export const TUTORIALES_PT: Record<string, Tutorial> = {
  pagina: {
    intro:
      "A tua página é a primeira coisa que uma empresa vê do teu clube: a capa, o emblema, as equipas e a história, tudo num endereço que podes partilhar. Preenche-se por partes, e cada parte guarda-se em separado.",
    pasos: [
      {
        titulo: "Abre «Perfil do clube»",
        texto:
          "No menu do painel, dentro de «O meu clube», carrega em «Perfil do clube» (no computador o menu está à esquerda; no telemóvel, abre-o com o botão «Menu do painel», em cima). Aparecem as suas seis partes: Identidade, Nível desportivo, Equipas, Instalações, História e Ação social. Podes preenchê-las pela ordem que quiseres.",
        imagen: "pt/pagina-1.webp",
        ancho: 1408,
        alto: 720,
        alt: "O painel do clube com «Perfil do clube» e as suas seis partes marcados no menu da esquerda.",
      },
      {
        titulo: "Põe a capa e o emblema",
        texto:
          "Em «Identidade» carrega a imagem de capa com «Mudar capa» e o emblema com «Mudar logótipo». Com a barra «Que parte da foto se vê» escolhes que parte da capa aparece no topo da tua página.",
        imagen: "pt/pagina-2.webp",
        ancho: 1408,
        alto: 840,
        alt: "A parte «Identidade» com a imagem de capa do clube marcada.",
      },
      {
        titulo: "Diz em que escalão jogam",
        texto:
          "Em «Nível desportivo» escreve o escalão máximo da equipa masculina e da feminina, com uma foto de cada uma e uma frase sobre a foto. Mais abaixo, em «Competições», podes contar em que ligas jogam.",
        imagen: "pt/pagina-3.webp",
        ancho: 1408,
        alto: 840,
        alt: "A parte «Nível desportivo» com o escalão máximo e a foto de cada equipa principal marcados.",
      },
      {
        titulo: "Acrescenta as tuas equipas",
        texto:
          "Em «Equipas» aparece cada equipa do clube com o seu escalão, quantos jogadores tem e os seus resultados. Com «Editar dados» mudas o que for preciso e com «Mudar foto» pões a foto da equipa.",
        imagen: "pt/pagina-4.webp",
        ancho: 1408,
        alto: 660,
        alt: "A lista de equipas do clube com a primeira marcada.",
        consejo:
          "As fotos carregas tu: precisas da autorização de quem aparece nelas e, se houver menores, da dos pais ou tutores.",
      },
      {
        titulo: "Vê como a vê uma empresa",
        texto:
          "Quando quiseres ver o resultado, carrega em «Ver a tua página pública», no mesmo menu do painel. Abre-se a tua página tal como a vê uma empresa.",
        imagen: "pt/pagina-5.webp",
        ancho: 1408,
        alto: 914,
        alt: "O botão «Ver a tua página pública» marcado no menu do painel.",
      },
      {
        titulo: "Revê-a e partilha-a",
        texto:
          "Em cima aparecem o emblema, o nome e os números do clube: desporto, escalão máximo, jogadores, equipas de formação e onde fica. Se alguma coisa não estiver bem, volta à sua parte do perfil e muda-a. Com «Partilhar ligação» tens o endereço da tua página para enviar a uma empresa.",
        imagen: "pt/pagina-6.webp",
        ancho: 1360,
        alto: 836,
        alt: "A página pública do clube com o emblema, o nome e os números do clube marcados.",
      },
    ],
  },
  oportunidades: {
    intro:
      "Uma oportunidade é o que ofereces a uma empresa em troca do seu patrocínio, com o seu preço: um reel, um treino aberto, uma lona no pavilhão… É o que a empresa vê e escolhe na tua página.",
    pasos: [
      {
        titulo: "Entra em «Oportunidades»",
        texto:
          "No menu do painel, dentro de «Procurar patrocinadores», carrega em «Oportunidades». Para criar uma, carrega em «+ Nova oportunidade».",
        imagen: "pt/oportunidades-1.webp",
        ancho: 1408,
        alto: 914,
        alt: "A página «Oportunidades de patrocínio» com o quadro «Gerar as minhas oportunidades» e o botão «+ Nova oportunidade» marcados.",
        consejo:
          "Se não sabes o que oferecer, carrega em «Gerar as minhas oportunidades»: propõe-te várias com os dados da tua ficha e só tens de as rever e publicar.",
      },
      {
        titulo: "Escolhe uma ideia",
        texto:
          "No passo 1 tens as ideias ordenadas por temas: equipas, redes sociais, eventos, formação, loja do clube… Carrega no tema que te interessa para veres as suas ideias. Se preferires escrevê-la tu do zero, passa diretamente ao passo 2.",
        imagen: "pt/oportunidades-2.webp",
        ancho: 1408,
        alto: 800,
        alt: "O passo 1 de «Nova oportunidade» com os temas de ideias marcados.",
      },
      {
        titulo: "Carrega em «Usar esta ideia»",
        texto:
          "Cada ideia explica o que é, o que recebe a empresa e quanto tempo dura. Quando vires uma que encaixe no teu clube, carrega em «Usar esta ideia» e o formulário de baixo fica quase todo preenchido.",
        imagen: "pt/oportunidades-3.webp",
        ancho: 1408,
        alto: 954,
        alt: "Várias ideias de patrocínio com a primeira marcada, com o seu botão «Usar esta ideia».",
      },
      {
        titulo: "Revê o essencial e põe o preço",
        texto:
          "No passo 2 indica se ofereces patrocínio ou se precisas de um serviço ou produto (um fisioterapeuta, um autocarro, material…) e revê o nome e o tipo. No passo 3 escreve o valor em euros e quanto tempo dura.",
        imagen: "pt/oportunidades-4.webp",
        ancho: 1408,
        alto: 850,
        alt: "Os passos «O essencial» e «Preço e duração» com «O que é isto?» e o valor marcados.",
        consejo:
          "O preço defines tu. Se não sabes quanto pedir, no topo da página tens a «Calculadora de patrocínio».",
      },
      {
        titulo: "Acrescenta uma foto e publica",
        texto:
          "No passo 4 podes acrescentar até três fotos: ver onde vai ficar a sua lona ou o seu logótipo convence mais do que qualquer descrição. O passo 5 é opcional. Quando os campos com * estiverem preenchidos, carrega em «Publicar oportunidade».",
        imagen: "pt/oportunidades-5.webp",
        ancho: 1408,
        alto: 954,
        alt: "Os passos «Fotografias» e «Para convencer mais» com os botões «Adicionar uma foto» e «Publicar oportunidade» marcados.",
      },
      {
        titulo: "Mantém-na em dia",
        texto:
          "As tuas oportunidades aparecem na lista. Quando estiveres a falar dela com uma empresa, marca-a como «Reservada», e como «Fechada» quando já não estiver disponível. Com «Editar» mudas o que quiseres, e em «Mais» podes duplicá-la ou arquivá-la.",
        imagen: "pt/oportunidades-6.webp",
        ancho: 1408,
        alto: 660,
        alt: "Uma oportunidade da lista com os botões «Disponível», «Reservada», «Fechada», «Visualizar», «Editar» e «Mais» marcados.",
      },
      {
        titulo: "Vê como a vê uma empresa",
        texto:
          "Carrega em «Visualizar» para veres a oportunidade tal como aparece a uma empresa: a foto, o preço e o que recebe. Confirma que se percebe bem e que não tem gralhas.",
        imagen: "pt/oportunidades-7.webp",
        ancho: 880,
        alto: 874,
        alt: "A oportunidade «Entrenamiento abierto patrocinado» vista como a vê uma empresa, com o preço e o que a empresa recebe marcados.",
      },
    ],
  },
  dossier: {
    intro:
      "O dossiê é o documento que envias a uma empresa: o teu clube num PDF, com os vossos números, os vossos patrocinadores e as oportunidades que escolheres. Faz-se sozinho com os dados do teu painel; tu decides o que aparece e por que ordem.",
    pasos: [
      {
        titulo: "Escolhe que secções aparecem e por que ordem",
        texto:
          "No menu do painel, dentro de «Procurar patrocinadores», carrega em «Dossiê». Em «Secções e ordem» marca as secções que queres (identidade, história, equipas, formação…) e sobe-as ou desce-as com as setas. O que não marcares não aparece.",
        imagen: "pt/dossier-1.webp",
        ancho: 1408,
        alto: 914,
        alt: "A página «Dossiê comercial em PDF» com a lista «Secções e ordem» marcada.",
      },
      {
        titulo: "Decide como aparecem os teus patrocinadores",
        texto:
          "Em «Patrocinadores no dossiê» escolhes que categorias aparecem (principal, oficiais…) e como: com o logótipo ou só com o nome, e separados por categoria ou todos juntos. Mostrar quem já vos apoia dá confiança à empresa nova.",
        imagen: "pt/dossier-2.webp",
        ancho: 1408,
        alto: 670,
        alt: "A secção «Patrocinadores no dossiê» marcada, com as categorias e as opções «Com o logótipo» e «Separados por categoria». Os nomes dos patrocinadores estão desfocados.",
        consejo:
          "Os patrocinadores e a sua categoria mudam-se em «Patrocinadores», no menu do painel.",
      },
      {
        titulo: "Marca as oportunidades que lhe ofereces",
        texto:
          "Em «Oportunidades a incluir» aparecem todas as tuas oportunidades com o seu preço, e também o que precisam em troca de visibilidade. Deixa marcadas as que encaixam na empresa a quem o vais enviar.",
        imagen: "pt/dossier-3.webp",
        ancho: 1408,
        alto: 660,
        alt: "A lista «Oportunidades a incluir» marcada, com cada oportunidade e o seu preço.",
      },
      {
        titulo: "Fotos e código QR",
        texto:
          "Em «Fotos» escolhes se aparecem as fotos das oportunidades e as das equipas principais. Em «Código QR» escolhes para onde leva o QR do dossiê: para a tua página no ApoyaClub, para o teu vídeo de apresentação ou para outra ligação.",
        imagen: "pt/dossier-4.webp",
        ancho: 1408,
        alto: 920,
        alt: "As secções «Fotos» e «Código QR» marcadas.",
      },
      {
        titulo: "Descarrega-o ou partilha-o com uma ligação",
        texto:
          "Carrega em «Descarregar PDF» para o teres com o que estiver marcado nesse momento, sem guardar antes. O PDF é o que se envia à empresa; o Word é para ti, se quiseres mudar textos. Se preferires enviar uma ligação, marca «Ativar ligação pública» e carrega em «Guardar seleção»: aparece o endereço com o botão «Copiar ligação».",
        imagen: "pt/dossier-5.webp",
        ancho: 1408,
        alto: 724,
        alt: "Os botões «Descarregar PDF» e «Descarregar Word» e a secção «Partilhar com uma ligação pública» marcados.",
        consejo:
          "Antes de o enviares, descarrega-o e vê-o todo. Com «Expiração» podes fazer com que a ligação deixe de funcionar numa data.",
      },
      {
        titulo: "Assim fica o teu dossiê",
        texto:
          "A primeira página leva a tua capa e o teu emblema, os números do clube (público, jogadores, famílias, sócios) e a partir de quanto se pode colaborar. A seguir vêm as secções que marcaste, pela tua ordem. Os números saem do que tiveres preenchido no painel: quanto mais completo, melhor o dossiê.",
        imagen: "pt/dossier-6.webp",
        ancho: 761,
        alto: 720,
        alt: "A primeira página do dossiê em PDF do clube, com a capa, o emblema, os números do clube e o valor a partir do qual se pode colaborar.",
      },
    ],
  },
  buscarEmpresas: {
    intro:
      "Mostra-te os negócios que há perto do teu clube, por tipo (cafés, ginásios, imobiliárias…), com o telefone e a quantos quilómetros estão. Assim sabes a quem oferecer o patrocínio sem procurar um a um.",
    pasos: [
      {
        titulo: "Escolhe que negócios procurar",
        texto:
          "No menu do painel, dentro de «Procurar patrocinadores», carrega em «Procurar empresas». Marca até quatro tipos de negócio e escolhe até que distância (5, 15, 30 ou 50 km), ou escreve outra localidade. Depois carrega em «Procurar perto do meu clube».",
        imagen: "pt/buscar-empresas-1.webp",
        ancho: 1408,
        alto: 650,
        alt: "A página «Procurar negócios perto do teu clube» com três tipos de negócio, a distância e o botão de procurar marcados.",
        consejo:
          "Tens 12 pesquisas por mês e cada tipo conta como uma. Se não sabes por onde começar, «Mistura recomendada» marca-te vários tipos de uma vez.",
      },
      {
        titulo: "Vê os negócios que aparecem",
        texto:
          "Aparecem agrupados por tipo. De cada negócio vês o nome, a avaliação no Google, a quantos quilómetros está, a morada e o telefone, e com «Ver no Google Maps» vê-lo no mapa. Por baixo de cada tipo, «Ver mais» mostra os restantes.",
        imagen: "pt/buscar-empresas-2.webp",
        ancho: 1408,
        alto: 800,
        alt: "Os resultados de imobiliárias perto do clube, com um cartão de negócio marcado. Os dados dos negócios estão desfocados.",
      },
      {
        titulo: "Guarda os que te interessam",
        texto:
          "Carrega em «+ Guardar em A quem escrever» nos negócios a quem queres oferecer o patrocínio: o botão passa a «Guardado» e o negócio vai para a tua lista de «A quem escrever», onde fazes o acompanhamento. Se já estava na tua lista, avisa-te.",
        imagen: "pt/buscar-empresas-3.webp",
        ancho: 1408,
        alto: 920,
        alt: "Um negócio já guardado, com o botão «Guardado», e o quadro «Como fazer o primeiro contacto» marcados. Os dados dos negócios estão desfocados.",
        consejo:
          "Para o primeiro contacto, é melhor uma chamada curta ou passares pela loja do que um e-mail sem aviso: diz quem és, de que clube, e pergunta se te deixam mostrar o dossiê em dois minutos.",
      },
    ],
  },
  ideas: {
    intro:
      "Mais de 100 ideias de patrocínio já escritas, ordenadas por temas: o que é cada uma, o que recebe a empresa e quanto tempo dura. Servem para não começares do zero e para descobrires espaços que o teu clube pode vender e em que não tinhas pensado.",
    pasos: [
      {
        titulo: "Abre «+ Nova oportunidade»",
        texto:
          "As ideias estão dentro de «Oportunidades», no menu do painel. Carrega em «+ Nova oportunidade» e abre-se o formulário com as ideias em cima.",
        imagen: "pt/ideas-1.webp",
        ancho: 1408,
        alto: 914,
        alt: "A página «Oportunidades de patrocínio» com o botão «+ Nova oportunidade» marcado.",
      },
      {
        titulo: "Escolhe um tema",
        texto:
          "No passo 1 as ideias estão agrupadas por temas: equipas, equipamentos, instalações, redes sociais, formação, eventos, famílias e sócios… Carrega num tema e por baixo aparecem as suas ideias.",
        imagen: "pt/ideas-2.webp",
        ancho: 1408,
        alto: 800,
        alt: "Os temas de ideias do passo 1 marcados.",
      },
      {
        titulo: "Lê a ideia e usa-a",
        texto:
          "Cada ideia diz o que é, o que recebe a empresa e quanto tempo dura. Por exemplo, em «Equipamentos» cada espaço da roupa vende-se em separado: o peito, as costas, a manga, os calções… Quando vires uma que encaixe, carrega em «Usar esta ideia».",
        imagen: "pt/ideas-3.webp",
        ancho: 1408,
        alto: 954,
        alt: "As ideias do tema «Equipamentos», com a ideia «Peito da camisola de jogo» e o seu botão «Usar esta ideia» marcados.",
      },
      {
        titulo: "Torna-a tua antes de a publicar",
        texto:
          "O formulário de baixo fica quase todo preenchido com a ideia. Antes de a publicares, acrescenta algo vosso: quantas pessoas vão aos vossos jogos, quantas equipas são, quantos seguidores têm. Se todos os clubes publicarem o mesmo texto, a empresa não vai saber porque vos deve escolher.",
        imagen: "pt/ideas-4.webp",
        ancho: 1408,
        alto: 800,
        alt: "O aviso «Acrescenta algo teu antes de a publicar» e o nome da oportunidade já preenchido, marcados.",
        consejo:
          "O resto (preço, fotos, publicar) faz-se como em qualquer oportunidade: tens tudo no tutorial de «Oportunidades de patrocínio».",
      },
    ],
  },
  objetivos: {
    intro:
      "A tua lista de empresas a quem oferecer o patrocínio: com quem falar, quando voltar a ligar e em que ponto está cada uma. Assim não te esqueces de nenhuma e sabes sempre a quem tens de insistir.",
    pasos: [
      {
        titulo: "Vê como está a tua lista",
        texto:
          "No menu do painel, dentro de «Procurar patrocinadores», carrega em «A quem escrever». Em cima tens o resumo: a quantas tens de ligar hoje, quantas estão por contactar, contactadas, interessadas, com acordo fechado ou que disseram que não. Para registar uma empresa nova, carrega em «+ Adicionar empresa».",
        imagen: "pt/objetivos-1.webp",
        ancho: 1408,
        alto: 914,
        alt: "A página «A quem escrever» com o quadro para procurar negócios perto, o resumo da lista e o botão «+ Adicionar empresa» marcados. As empresas da lista estão desfocadas.",
        consejo:
          "Se não sabes a quem ligar, «Procurar negócios perto» mostra-te negócios da tua zona com o telefone, e guardas aqui com um clique.",
      },
      {
        titulo: "Regista a empresa",
        texto:
          "Escreve o nome da empresa e, se quiseres, a que se dedica, de onde vem (família do clube, comércio da zona, contacto pessoal…), com quem falar, o telefone ou e-mail, quando voltar a ligar e uma nota. Depois carrega em «Registar».",
        imagen: "pt/objetivos-2.webp",
        ancho: 1408,
        alto: 954,
        alt: "O formulário «Registar uma empresa» preenchido com uma empresa inventada, Ferragens Martins, marcado.",
      },
      {
        titulo: "Faz o acompanhamento",
        texto:
          "Cada empresa aparece na tua lista com os seus dados. Quando falares com ela, marca-a como «Contactada», «Interessada», «Acordo fechado» ou «Disse que não», e põe em «Voltar a ligar a» a data em que tens de insistir. Com «Escrever-lhe» tens o e-mail já escrito e, se tiver telefone, «Enviar por WhatsApp».",
        imagen: "pt/objetivos-3.webp",
        ancho: 1408,
        alto: 954,
        alt: "Uma empresa da lista com os seus botões de estado e a data para voltar a ligar, e o botão «Descarregar em Excel», marcados. As outras empresas estão desfocadas.",
        consejo:
          "Com «Descarregar em Excel» levas a lista toda para uma folha de cálculo.",
      },
    ],
  },
  correos: {
    intro:
      "E-mails já escritos para cada situação, com os dados do teu clube e da empresa: para uma empresa que já vos conhece, para uma que não, para pedir um serviço em vez de dinheiro, para voltar a tentar, para renovar ou para quando vos dizem que não.",
    pasos: [
      {
        titulo: "Carrega em «Escrever-lhe»",
        texto:
          "Os e-mails estão em «A quem escrever». Na empresa a quem queres escrever, carrega em «Escrever-lhe» e o e-mail abre-se por baixo.",
        imagen: "pt/correos-1.webp",
        ancho: 1408,
        alto: 954,
        alt: "Uma empresa da lista «A quem escrever» com o botão «Escrever-lhe» marcado. As outras empresas estão desfocadas.",
      },
      {
        titulo: "Escolhe a situação e o assunto",
        texto:
          "Em «Que situação é» escolhe a que se aplica: uma empresa que já vos conhece, uma que não vos conhece, pedir um serviço em vez de dinheiro, voltar a tentar, responder a quem perguntou, renovar com quem já vos apoia ou quando vos dizem que não. O e-mail muda sozinho. Depois escolhe um dos assuntos.",
        imagen: "pt/correos-2.webp",
        ancho: 1408,
        alto: 840,
        alt: "A secção «Escrever a Ferragens Martins» com «Que situação é» e os assuntos marcados.",
      },
      {
        titulo: "Revê-o e envia-o",
        texto:
          "O e-mail já leva o nome da pessoa, os vossos números e a ligação para a tua página. Muda-o à tua maneira e preenche o que estiver entre parênteses retos. Depois carrega em «Copiar o e-mail» para o colares onde quiseres, ou em «Abrir no meu e-mail» para o enviares do teu e-mail.",
        imagen: "pt/correos-3.webp",
        ancho: 1408,
        alto: 690,
        alt: "O e-mail já escrito com os botões «Copiar o e-mail» e «Abrir no meu e-mail» marcados.",
        consejo:
          "Se te aparecer um aviso amarelo, diz-te o que falta ao e-mail para ficar melhor, como a ligação para o teu dossiê.",
      },
    ],
  },
  tareas: {
    intro:
      "Aqui registas tudo o que prometeste a cada patrocinador (publicações, o logótipo na camisola, uma visita dos jogadores…) com a sua data, e vais marcando quando está feito. Assim não te esqueces de nada e, no fim, podes mostrar-lhe tudo o que cumpriram.",
    pasos: [
      {
        titulo: "Carrega em «Registar algo novo»",
        texto:
          "No menu do painel, dentro de «Acompanhamento», carrega em «Tarefas». Para registar o que prometeste a um patrocinador, carrega em «Registar algo novo».",
        imagen: "pt/tareas-1.webp",
        ancho: 1408,
        alto: 914,
        alt: "A página «Tarefas com os teus patrocinadores» com «Registar algo novo» marcado. Os nomes dos patrocinadores estão desfocados.",
      },
      {
        titulo: "Escolhe a empresa e o que lhe cabe",
        texto:
          "Em «Empresa» escolhe o patrocinador. Em «O habitual, num clique» tens o mais comum (publicação no Instagram, story, vídeo, visita dos jogadores, logótipo na camisola, painel no pavilhão…): carrega num e escreve-se sozinho.",
        imagen: "pt/tareas-2.webp",
        ancho: 1408,
        alto: 480,
        alt: "A lista «Empresa» e os atalhos de «O habitual, num clique» marcados. O nome do patrocinador está desfocado.",
      },
      {
        titulo: "Põe a data e acrescenta-o",
        texto:
          "Em «O que há para fazer» revê o texto e põe a data-limite (e a partir de quando, se quiseres). Em «Notas» podes registar detalhes, como quem identificar. Se lhe prometeste várias coisas, carrega em «+ Adicionar outro item». No fim, carrega em «Adicionar à lista».",
        imagen: "pt/tareas-3.webp",
        ancho: 1408,
        alto: 750,
        alt: "A secção «O que há para fazer» com a tarefa «Logótipo na camisola», as datas, as notas e o botão «Adicionar à lista» marcados.",
      },
      {
        titulo: "Marca-o quando estiver feito",
        texto:
          "Em «Tudo o que prometeste» aparecem as tarefas de cada patrocinador. Com os filtros vês as pendentes, as atrasadas, as feitas ou todas. Quando cumprires, carrega em «Marcar como feito»; se for algo que se repete, «Repetir no próximo mês» regista-o outra vez.",
        imagen: "pt/tareas-4.webp",
        ancho: 1408,
        alto: 914,
        alt: "A lista «Tudo o que prometeste» com os filtros e uma tarefa com os botões «Marcar como feito», «Cancelar», «Editar» e «Repetir no próximo mês» marcados. Os nomes dos patrocinadores estão desfocados.",
        consejo:
          "Com «Relatório PDF» ou «Word», ao lado de cada patrocinador, preparas-lhe um relatório com tudo o que cumpriram, para lhe enviares tu.",
      },
    ],
  },
  publico: {
    intro:
      "Regista quantas pessoas vão a cada jogo em casa. Com isso, o painel calcula a média de público do teu clube, que é um dos números que mais importa a uma empresa: quantas pessoas vão ver a sua marca.",
    pasos: [
      {
        titulo: "Vê a tua época",
        texto:
          "No menu do painel, carrega em «Público». Em cima vês o total de pessoas, a média em casa e o melhor jogo da época e, por baixo, a média de cada equipa. Se a média dos teus jogos não coincidir com a da tua ficha, carrega em «Usar esta média na minha ficha».",
        imagen: "pt/publico-1.webp",
        ancho: 1408,
        alto: 760,
        alt: "O resumo da época com o total, a média em casa, o melhor jogo e a média de cada equipa, marcado.",
      },
      {
        titulo: "Regista cada jogo",
        texto:
          "Em «Registar um jogo» carrega em «+ Adicionar jogo» e põe a data, o adversário, se se jogou em casa ou fora, quantas pessoas estiveram e a equipa. A competição e as notas são opcionais. Depois carrega em «Guardar jogo».",
        imagen: "pt/publico-2.webp",
        ancho: 1408,
        alto: 650,
        alt: "O formulário «Registar um jogo» marcado.",
        consejo:
          "Não é preciso um número exato: uma estimativa honesta da lotação serve, e é o que torna a tua média defensável.",
      },
      {
        titulo: "Revê a lista",
        texto:
          "Por baixo aparecem todos os jogos que registaste esta época, com as pessoas que estiveram em cada um. Se te enganaste em algum, apaga-o e regista-o outra vez.",
        imagen: "pt/publico-3.webp",
        ancho: 1408,
        alto: 940,
        alt: "A lista de jogos registados da época, marcada.",
      },
    ],
  },
  alcance: {
    intro:
      "Os vossos números num só sítio: equipas, jogadores, famílias, sócios, público e seguidores nas redes. São os números que aparecem na tua página e no teu dossiê, e os que uma empresa vê para saber a quantas pessoas chega a sua marca.",
    pasos: [
      {
        titulo: "Põe os números do clube",
        texto:
          "No menu do painel, carrega em «Alcance». Em «O clube» escreve quantas equipas são e quantos jogadores, famílias e sócios têm.",
        imagen: "pt/alcance-1.webp",
        ancho: 1408,
        alto: 914,
        alt: "Os números do clube (equipas, jogadores, famílias e sócios) marcados.",
      },
      {
        titulo: "O público sai sozinho",
        texto:
          "O público médio em casa não se escreve aqui: sai dos jogos que registas em «Público». Com «Registar jogos» vais diretamente.",
        imagen: "pt/alcance-2.webp",
        ancho: 1408,
        alto: 914,
        alt: "O público médio em casa e a ligação «Registar jogos» marcados.",
      },
      {
        titulo: "Acrescenta as tuas redes e guarda",
        texto:
          "Em «Nas redes» põe os seguidores de cada rede (Instagram, Facebook, TikTok, X, YouTube) e carrega em «Guardar». Com «Ver como aparecem no seu dossier» vês como ficam.",
        imagen: "pt/alcance-3.webp",
        ancho: 1408,
        alto: 914,
        alt: "Os seguidores nas redes, o botão «Guardar» e a ligação para o dossiê marcados.",
        consejo:
          "Põe números reais: a empresa pode confirmá-los a ver as vossas redes.",
      },
    ],
  },
  enlazar: {
    intro:
      "Para que as empresas que já vos seguem cheguem à tua página: o endereço para a enviares, um texto para a bio do Instagram e um selo para o site do clube.",
    pasos: [
      {
        titulo: "Copia o endereço da tua página",
        texto:
          "No menu do painel, carrega em «Liga a tua página». Em «A ligação» tens o endereço da tua página: com «Copiar» envias por WhatsApp, pões num e-mail ou na assinatura do clube.",
        imagen: "pt/enlazar-1.webp",
        ancho: 1408,
        alto: 760,
        alt: "A secção «A ligação» com o endereço da página e o botão «Copiar», marcada.",
      },
      {
        titulo: "Põe-na na bio do Instagram",
        texto:
          "Em «Instagram» tens um texto já escrito com o endereço. Carrega em «Copiar» e cola-o na bio do perfil do clube ou como ligação na bio.",
        imagen: "pt/enlazar-2.webp",
        ancho: 1408,
        alto: 760,
        alt: "A secção «Instagram» com o texto para a bio e o botão «Copiar», marcada.",
      },
      {
        titulo: "Põe o selo no site do clube",
        texto:
          "Em «Site do clube» tens o selo «Apoie-nos no ApoyaClub» e como fica. Carrega em «Copiar código» e cola-o na página inicial ou na página de patrocinadores do vosso site. Se for outra pessoa a tratar do site, envia-lhe o código.",
        imagen: "pt/enlazar-3.webp",
        ancho: 1408,
        alto: 740,
        alt: "O selo «Apoie-nos no ApoyaClub», o seu código e o botão «Copiar código» marcados.",
        consejo:
          "Enquanto a tua página estiver oculta ou em testes, quem abrir a ligação não a vai ver: torna-a visível em «Visibilidade e privacidade» antes de a partilhares.",
      },
    ],
  },
  solicitudes: {
    intro:
      "Aqui chegam as mensagens que as empresas te enviam a partir da tua página ou de uma oportunidade. Quando chega uma nova, o menu avisa-te com um número a vermelho.",
    pasos: [
      {
        titulo: "Lê o pedido",
        texto:
          "No menu do painel, carrega em «Pedidos». Cada um diz quem te escreve, sobre que oportunidade, a pessoa de contacto, o e-mail e a mensagem.",
        imagen: "pt/solicitudes-1.webp",
        ancho: 1408,
        alto: 540,
        alt: "Um pedido de contacto com o nome, a oportunidade, o e-mail e a mensagem, marcado.",
      },
      {
        titulo: "Marca-o conforme avança",
        texto:
          "Por baixo de cada pedido podes marcar em que ponto está: novo, visto, em conversa, fechado ou descartado. Assim sabes sempre quais tens pendentes.",
        imagen: "pt/solicitudes-2.webp",
        ancho: 1408,
        alto: 540,
        alt: "Os estados do pedido (Novo, Visto, Em conversa, Fechado e Descartado) marcados.",
      },
      {
        titulo: "Responde-lhe",
        texto:
          "Carrega em «Responder» para escreveres à empresa para o seu e-mail. Quanto mais depressa responderes, melhor: uma empresa que escreve está interessada agora.",
        imagen: "pt/solicitudes-3.webp",
        ancho: 1408,
        alto: 540,
        alt: "O botão «Responder» marcado.",
      },
    ],
  },
  patrocinadores: {
    intro:
      "A lista das empresas que já vos apoiam, com a sua categoria e o seu logótipo. Aparecem na tua página e no teu dossiê, e mostram à empresa nova que outras já confiam em vocês.",
    pasos: [
      {
        titulo: "Vê os teus patrocinadores",
        texto:
          "No menu do painel, dentro de «Acompanhamento», carrega em «Patrocinadores». Aparecem agrupados por categoria (principal, oficial, colaborador…). Com as setas mudas a ordem, e com «Editar» ou «Eliminar» alteras ou retiras cada um.",
        imagen: "pt/patrocinadores-1.webp",
        ancho: 1408,
        alto: 760,
        alt: "A lista «Patrocinadores atuais» com as suas categorias, marcada. Os nomes estão desfocados.",
      },
      {
        titulo: "Convida-os para a rede de empresas",
        texto:
          "Em «Convida os teus patrocinadores para a rede de empresas» tens uma mensagem já escrita. Carrega em «Copiar mensagem» ou «Abrir no WhatsApp» e envia-lha tu: na rede encontram-se umas às outras e oferecem vantagens entre si, e é grátis para elas.",
        imagen: "pt/patrocinadores-2.webp",
        ancho: 1408,
        alto: 400,
        alt: "O quadro «Convida os teus patrocinadores para a rede de empresas» com os seus botões, marcado.",
      },
      {
        titulo: "Acrescenta um novo",
        texto:
          "Mais abaixo, escreve o nome, o site e, se quiseres, o e-mail da empresa.",
        imagen: "pt/patrocinadores-3.webp",
        ancho: 1408,
        alto: 830,
        alt: "O nome, o site, o e-mail da empresa e o aviso do e-mail de agradecimento, marcados.",
        consejo:
          "Se puseres o e-mail, ao guardar é-lhe enviado em nome do teu clube um agradecimento com a ligação para a tua página. Se ainda não falaste com eles, marca «Não enviar o e-mail a esta empresa».",
      },
      {
        titulo: "Categoria, o que traz e logótipo",
        texto:
          "Escolhe a categoria e desde que ano vos patrocina, conta numa linha o que traz e carrega o logótipo. Ao guardar, aparece na tua página e no teu dossiê.",
        imagen: "pt/patrocinadores-4.webp",
        ancho: 1408,
        alto: 770,
        alt: "A categoria, o ano, «O que traz» e o botão «Carregar logótipo», marcados.",
      },
    ],
  },
  contrato: {
    intro:
      "Um modelo de contrato de patrocínio preenchido com os teus dados, em Word ou em PDF, para não começares do zero quando fechas um acordo. É orientativo: antes de o enviares, revê-o com um advogado ou um contabilista.",
    pasos: [
      {
        titulo: "Escolhe o que dá a empresa",
        texto:
          "Entra em «Patrocinadores» e carrega em «Preparar contrato». Lê o aviso de cima e escolhe se a empresa dá dinheiro ou um serviço ou material (equipamentos, o autocarro, fisioterapia, comida…): o contrato muda conforme o que escolheres.",
        imagen: "pt/contrato-1.webp",
        ancho: 1408,
        alto: 660,
        alt: "O aviso de que é um modelo orientativo e a escolha «O que dá a empresa?», marcados.",
      },
      {
        titulo: "Preenche as cinco secções",
        texto:
          "Os dados do teu clube já vêm preenchidos. Completa os da empresa, o montante e como se paga, o que o clube dá em troca (uma coisa por linha) e a duração. O que não preencheres aparece como «[a preencher]».",
        imagen: "pt/contrato-2.webp",
        ancho: 1408,
        alto: 680,
        alt: "A secção «O dinheiro» com o montante, os impostos e a forma de pagamento, marcada.",
      },
      {
        titulo: "Descarrega-o",
        texto:
          "Marca a caixa em que confirmas que o vais rever com um advogado ou um contabilista e carrega em «Descarregar em Word» ou «Descarregar em PDF».",
        imagen: "pt/contrato-3.webp",
        ancho: 1408,
        alto: 680,
        alt: "A caixa de confirmação e os botões «Descarregar em Word» e «Descarregar em PDF» marcados.",
        consejo:
          "Melhor o Word: é o que podem alterar com o vosso advogado ou contabilista.",
      },
    ],
  },
  renovaciones: {
    intro:
      "Para não deixares passar o momento de renovar: regista quando acaba cada acordo e quando lhe escrever, e preparas a mensagem para falar disso.",
    pasos: [
      {
        titulo: "Põe as datas",
        texto:
          "No menu do painel, dentro de «Acompanhamento», carrega em «Renovações». Aparecem os teus patrocinadores. Em cada um, põe quando acaba o acordo e quando lhe escrever: melhor antes de acabar, com margem para conversar.",
        imagen: "pt/renovaciones-1.webp",
        ancho: 1408,
        alto: 760,
        alt: "As datas «Quando escrever» e «Quando acaba o acordo» de um patrocinador, marcadas. Os nomes estão desfocados.",
      },
      {
        titulo: "Regista o que acordaram",
        texto:
          "Em «O que acordaram» escreve o que vos dá e o que lhe dão (por exemplo, o montante, o logótipo na camisola e as publicações). Carrega em «Guardar».",
        imagen: "pt/renovaciones-2.webp",
        ancho: 1408,
        alto: 760,
        alt: "«O que acordaram» e os botões «Guardar» e «O que lhe escrever», marcados. Os nomes estão desfocados.",
      },
      {
        titulo: "Escreve-lhe para renovar",
        texto:
          "Carrega em «O que lhe escrever» e aparece uma mensagem já escrita, com os anos que está convosco. É um ponto de partida: muda-a à tua maneira antes de a enviares.",
        imagen: "pt/renovaciones-3.webp",
        ancho: 1408,
        alto: 954,
        alt: "A mensagem para propor a renovação, marcada. O nome do patrocinador está desfocado.",
      },
    ],
  },
  accionSocial: {
    intro:
      "O que o teu clube faz fora do campo: visitas a escolas ou associações, campanhas, doações… Aparece na tua página e, para muitas empresas, importa tanto como os resultados.",
    pasos: [
      {
        titulo: "Abre «Ação social»",
        texto:
          "No menu do painel, abre «Perfil do clube» e carrega em «Ação social». Em cima, em «Comunidade», aparecem as ações que já tens, com «Editar», «Carregar foto» e «Remover».",
        imagen: "pt/accionSocial-1.webp",
        ancho: 1408,
        alto: 800,
        alt: "Uma ação social já registada, marcada.",
      },
      {
        titulo: "Acrescenta uma ação",
        texto:
          "Escreve o título da ação e, se quiseres, uma descrição e uma foto. Depois carrega em «Adicionar ação». Podes acrescentar várias.",
        imagen: "pt/accionSocial-2.webp",
        ancho: 1408,
        alto: 800,
        alt: "O formulário para acrescentar uma ação social, marcado.",
        consejo:
          "As fotos carregas tu: precisas da autorização de quem aparece nelas e, se houver menores, da dos pais ou tutores.",
      },
      {
        titulo: "Guarda",
        texto:
          "No fim, carrega em «Guardar comunidade» para que apareça na tua página.",
        imagen: "pt/accionSocial-3.webp",
        ancho: 1408,
        alto: 800,
        alt: "O botão «Guardar comunidade» marcado.",
      },
    ],
  },
  informe: {
    intro:
      "Um relatório em PDF ou Word com tudo o que cumpriram com cada patrocinador. Enviá-lo a meio ou no fim da época é o que faz com que renove.",
    pasos: [
      {
        titulo: "Quando chega a altura, avisa-te",
        texto:
          "O relatório está em «Tarefas». A meio da época aparece em cima um aviso com os teus patrocinadores: carrega em «Gerar relatório de progresso (PDF)» ou «Word».",
        imagen: "pt/informe-1.webp",
        ancho: 1408,
        alto: 500,
        alt: "O aviso «Estás a meio da época» com os botões do relatório, marcado. Os nomes estão desfocados.",
      },
      {
        titulo: "Ou tira-o quando quiseres",
        texto:
          "Em «Tudo o que prometeste», ao lado de cada patrocinador, tens «Relatório PDF» e «Word» para o tirares a qualquer momento.",
        imagen: "pt/informe-2.webp",
        ancho: 1408,
        alto: 914,
        alt: "Os botões «Relatório PDF» e «Word» de um patrocinador, marcados. Os nomes estão desfocados.",
      },
      {
        titulo: "Marca o que vais cumprindo",
        texto:
          "O relatório conta o que marcaste como feito, por isso carrega em «Marcar como feito» em cada tarefa quando a cumprires. Depois descarrega o relatório e envia-lho tu, por e-mail ou por WhatsApp, com duas linhas tuas.",
        imagen: "pt/informe-3.webp",
        ancho: 1408,
        alto: 914,
        alt: "O botão «Marcar como feito» de uma tarefa, marcado. Os nomes estão desfocados.",
      },
    ],
  },
  calculadora: {
    intro:
      "Diz-te quanto pedir a cada patrocinador a partir dos vossos números: o que custa a época menos o que já entra. Aqui tens um exemplo completo e o que fazer depois com o resultado.",
    pasos: [
      {
        titulo: "Põe quanto custa a época",
        texto:
          "No exemplo, um clube com 12 000 euros de despesas: 1500 de inscrições, 3000 de equipamentos, 4000 de deslocações, 2000 de arbitragens e 1500 de aluguer. Deixa em branco o que não tiverem.",
        imagen: "pt/calculadora-1.webp",
        ancho: 1264,
        alto: 874,
        alt: "A secção «Quanto custa a época» com as despesas do exemplo, marcada.",
        consejo:
          "Se não sabes os números exatos, parte das contas da época passada. Melhor um número redondo e real do que um bonito.",
      },
      {
        titulo: "Tira o que já entra",
        texto:
          "Com 5000 euros de quotas e 2000 de apoios, faltam 5000. A calculadora divide-os assim: um principal a 2000 euros, três oficiais a 600 e seis colaboradores a 210. Dá um pouco mais de 5000 porque arredonda para cima, para que os valores sejam fáceis de dizer.",
        imagen: "pt/calculadora-2.webp",
        ancho: 1264,
        alto: 874,
        alt: "O que já entra e o resultado com o que se pede a cada nível de patrocinador, marcados.",
      },
      {
        titulo: "Ajusta a divisão à tua zona",
        texto:
          "Em «Como querem dividir» mudas quantos patrocinadores queres de cada tipo e que parte põe cada nível. Se na tua zona há poucas empresas grandes, baixa a parte do principal e sobe a dos colaboradores. Com a barra de cima escolhes se tudo o que falta sai do patrocínio ou só uma parte.",
        imagen: "pt/calculadora-3.webp",
        ancho: 1264,
        alto: 874,
        alt: "A secção «Como querem dividir» com a barra e o patrocinador principal, marcada.",
        consejo:
          "Depois, transforma cada nível numa oportunidade em «Oportunidades»: uma para o principal, outra para os oficiais com «É repartida por várias empresas?» em 3 e outra para os colaboradores com 6. Assim cada empresa vê o que se lhe pede e o que recebe.",
      },
    ],
  },
};
