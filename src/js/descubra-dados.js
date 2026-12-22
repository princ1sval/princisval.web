// =========================================================
// Descubra o site que te ajuda: os textos
//
// Tudo o que a pessoa lê nas perguntas, no site de exemplo e no
// resultado está aqui. Para mudar um texto ou criar uma profissão
// nova, mexa só neste arquivo; o descubra.js monta o resto sozinho.
//
// Regra da marca: nada de números, promessas de resultado ou
// depoimentos inventados. Em advocacia e psicologia isso também é
// regra da profissão (Provimento 205/2021 da OAB e art. 20 do Código
// de Ética do Psicólogo): sem preço como propaganda, sem promessa de
// resultado e sem casos concretos.
// =========================================================

// ---------- Ícones (traço fino, 24 x 24) ----------
export const ICONES = {
  poltrona: 'M5 11V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM6 19v2M18 19v2',
  balanca: 'M12 3v18M7 21h10M5 7h14M5 7l-3 7a3.6 3.6 0 0 0 6 0zM19 7l-3 7a3.6 3.6 0 0 0 6 0z',
  coracao: 'M20.8 5.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21.5l8.8-8.1a5.5 5.5 0 0 0 0-7.8zM4 12h4.5L10 9l3 6 1.5-3H20',
  capelo: 'M12 4 1.5 9 12 14l10.5-5zM5.5 11.2V16c0 1.7 3 3 6.5 3s6.5-1.3 6.5-3v-4.8M22.5 9v6',
  carretel: 'M4 3h10M4 21h10M5.5 3v18M12.5 3v18M5.5 8.5l7-2M5.5 12.5l7-2M5.5 16.5l7-2M12.5 17.5c4.5 1.5 5.5-1.5 4.5-5S18 5.5 21 6.5',
  sacola: 'M6 8h12l1.2 13H4.8zM9 11V6a3 3 0 0 1 6 0v5',
  talheres: 'M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-2.2 1.5-3.2 4.5-3.2 9H17',
  tesoura: 'M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12',
  chave: 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z',
  lapis: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
  casa: 'M3.5 11 12 4l8.5 7M5.5 9.5V20h13V9.5M10 20v-5.5h4V20',
  pessoa: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 21a7.5 7.5 0 0 1 15 0',
  lupa: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20.5 20.5 16 16',
  conversa: 'M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l1.9-5.7A8.4 8.4 0 1 1 21 11.5z',
}

// ---------- Pergunta 1: o que você faz ----------
// cores do site de exemplo: fundo, texto, destaque (botão e faixa),
// sobre (texto em cima do destaque) e suave (blocos de apoio).
// abertura: 'lado' (texto e imagem lado a lado), 'centro' ou 'cheia'
// (a abertura inteira na cor "cheia").
// partes: troca o nome de uma parte no resultado, quando o nome geral
// (em DORES) não combina com a profissão.
// indicado: como alguém recomendaria (sem isso, "alguém ótimo").
export const PROFISSOES = [
  {
    id: 'psicologia',
    partes: { mostrar: 'Os temas que você atende' },
    rotulo: 'Psicologia ou terapia',
    icone: 'poltrona',
    marca: 'Seu nome',
    ramo: 'Psicologia',
    cores: { fundo: '#EDF2EC', texto: '#20322A', destaque: '#2F6B52', sobre: '#FFFFFF', suave: '#CFDFD1' },
    abertura: 'lado',
    forma: 'arco',
    pergunta2: 'Como seus pacientes chegam até você hoje?',
    site: {
      titulo: 'Um espaço para falar com calma.',
      botao: 'Marcar uma conversa',
      conhecer: 'Quem vai te atender',
      mostrar: ['Como posso ajudar', 'Ansiedade', 'Relações', 'Luto'],
      sumir: ['Como funciona', 'Você chama', 'A gente conversa', 'Marca a sessão'],
      repetir: ['Como é a primeira sessão?', 'Tem atendimento online?', 'Quanto tempo dura?'],
      chamar: 'Quer conversar?',
    },
    mensagem: 'Oi! Li sobre você no site e queria marcar uma primeira conversa.',
    resultado: {
      titulo: 'Quem procura terapia quer saber com quem vai conversar.',
      texto: 'O site apresenta você e explica como é o atendimento. A pessoa manda a primeira mensagem já sabendo quem está do outro lado.',
    },
    ajuda: {
      conhecer: 'Seu nome, seu CRP, sua formação e seu jeito de atender em uma página. A pessoa te conhece antes de dar o primeiro passo.',
      mostrar: 'Os temas que você atende e o espaço do consultório, explicados com calma e sem se perder no feed.',
      repetir: 'Como é a primeira sessão, se tem atendimento online, quanto tempo dura: respondido antes da mensagem.',
      sumir: 'Explica o caminho do primeiro contato até as sessões. A pessoa entende o atendimento antes de falar de valor.',
      achar: 'Uma página com seu nome, sua cidade e os temas que você atende, preparada para o Google encontrar.',
      chamar: 'Um botão de WhatsApp sempre à vista, com uma mensagem simples já escrita. O primeiro passo fica mais leve.',
    },
  },
  {
    id: 'advocacia',
    partes: { mostrar: 'Suas áreas de atuação' },
    rotulo: 'Advocacia',
    icone: 'balanca',
    marca: 'Seu escritório',
    ramo: 'Advocacia',
    cores: { fundo: '#FAFAF8', texto: '#18233A', destaque: '#1B2A4A', sobre: '#FFFFFF', suave: '#DDE1E8', cheia: '#14203A', sobreCheia: '#F4F1E8', forma: '#B9975B' },
    abertura: 'cheia',
    forma: 'quadro',
    serifa: true,
    pergunta2: 'Como seus clientes chegam até você hoje?',
    site: {
      titulo: 'Orientação clara para cada decisão.',
      botao: 'Falar com o escritório',
      conhecer: 'Quem cuida do seu caso',
      mostrar: ['Áreas de atuação', 'Família', 'Trabalho', 'Consumidor'],
      sumir: ['Etapas do atendimento', 'Conversa', 'Análise', 'Orientação'],
      repetir: ['Que documentos devo levar?', 'Tem atendimento online?', 'Como é a primeira consulta?'],
      chamar: 'Precisa de orientação?',
    },
    mensagem: 'Boa tarde. Vi no site que você atende direito de família. Podemos conversar?',
    resultado: {
      titulo: 'Quem tem um problema jurídico quer saber se você cuida dele.',
      texto: 'O site explica suas áreas em palavras simples e em tom sóbrio. A pessoa reconhece a própria situação e sabe como falar com você.',
    },
    ajuda: {
      conhecer: 'Sua formação, seu registro na OAB e sua área, em um texto sóbrio e fácil de entender.',
      mostrar: 'Suas áreas de atuação separadas e explicadas em palavras simples, com espaço para artigos.',
      repetir: 'Quais documentos levar, como é a primeira consulta, se atende online: respondido antes do contato.',
      sumir: 'Mostra as etapas do atendimento. A pessoa entende o trabalho envolvido antes de falar de valor.',
      achar: 'Uma página com seu nome, sua cidade e suas áreas, preparada para o Google encontrar.',
      chamar: 'Um contato discreto e direto, já com o assunto escolhido. Você abre a mensagem sabendo do que se trata.',
    },
  },
  {
    id: 'saude',
    partes: { mostrar: 'Seus atendimentos' },
    rotulo: 'Saúde e bem-estar',
    icone: 'coracao',
    marca: 'Seu consultório',
    ramo: 'Saúde e bem-estar',
    cores: { fundo: '#F0F8FA', texto: '#10343C', destaque: '#0C6F79', sobre: '#FFFFFF', suave: '#C9E6EA' },
    abertura: 'lado',
    forma: 'circulo',
    pergunta2: 'Como seus pacientes chegam até você hoje?',
    site: {
      titulo: 'Cuidado explicado do começo ao fim.',
      botao: 'Marcar avaliação',
      conhecer: 'Quem vai te atender',
      mostrar: ['Atendimentos', 'Consulta', 'Avaliação', 'Tratamento'],
      sumir: ['Como funciona', 'Avaliação', 'Plano', 'Retorno'],
      repetir: ['Atende por convênio?', 'Onde fica o consultório?', 'Preciso levar exames?'],
      chamar: 'Vamos marcar?',
    },
    mensagem: 'Oi! Vi no site como é a avaliação. Tem horário esta semana?',
    resultado: {
      titulo: 'Antes de marcar, a pessoa quer saber quem atende, onde e como.',
      texto: 'O site reúne sua formação, seus atendimentos e seu endereço em uma página que abre fácil no celular.',
    },
    ajuda: {
      conhecer: 'Sua formação, seu registro profissional e sua foto. A pessoa sabe quem vai atender antes de chegar.',
      mostrar: 'Cada atendimento explicado em separado, e fotos do espaço para a pessoa saber onde vai chegar.',
      repetir: 'Convênio, endereço, horário e preparo para a consulta em um lugar só.',
      sumir: 'Explica o que acontece na avaliação e o que vem depois. A conversa sobre valor começa com contexto.',
      achar: 'Uma página com seu nome, sua especialidade e sua cidade, preparada para o Google encontrar.',
      chamar: 'O botão de marcar acompanha a página inteira e abre o WhatsApp com o pedido já escrito.',
    },
  },
  {
    id: 'escola',
    partes: { conhecer: 'Página sobre a escola', mostrar: 'A escola em fotos' },
    indicado: 'uma escola ótima',
    rotulo: 'Escola ou curso',
    icone: 'capelo',
    marca: 'Sua escola',
    ramo: 'Escola',
    cores: { fundo: '#FFFFFF', texto: '#1A2358', destaque: '#2743C9', sobre: '#FFFFFF', suave: '#DCE3FB', cheia: '#2743C9', sobreCheia: '#FFFFFF', forma: '#FFD23F' },
    abertura: 'cheia',
    forma: 'circulo',
    pergunta2: 'Como alunos e famílias chegam até você hoje?',
    site: {
      titulo: 'Conheça a escola por dentro.',
      botao: 'Agendar visita',
      conhecer: 'Nossa proposta',
      mostrar: ['Nossos espaços', 'Salas', 'Biblioteca', 'Pátio'],
      sumir: ['Como se matricular', 'Visita', 'Documentos', 'Matrícula'],
      repetir: ['Quais são as turmas?', 'Quais são os horários?', 'Como faço a matrícula?'],
      chamar: 'Venha nos visitar',
    },
    mensagem: 'Olá! Vi as fotos da escola no site. Dá para agendar uma visita?',
    resultado: {
      titulo: 'Quem vai estudar quer conhecer a escola antes da visita.',
      texto: 'O site mostra os espaços, a proposta e o caminho da matrícula. Quem agenda a visita já sabe o que vai encontrar.',
    },
    ajuda: {
      conhecer: 'A proposta, a equipe e a história da escola, contadas para quem ainda não conhece vocês.',
      mostrar: 'Salas, biblioteca, pátio e atividades em fotos. Dá para conhecer a escola antes de ir até lá.',
      repetir: 'Turmas, horários e documentos em uma página, para a secretaria não repetir a mesma resposta.',
      sumir: 'Mostra o que a mensalidade inclui e o caminho da matrícula, antes da conversa sobre valor.',
      achar: 'Uma página com o nome da escola, os cursos e a cidade, preparada para o Google encontrar.',
      chamar: 'Um botão para agendar a visita, que abre o WhatsApp da secretaria com o pedido pronto.',
    },
  },
  {
    id: 'atelie',
    partes: { mostrar: 'Vitrine das suas peças' },
    indicado: 'um ateliê ótimo',
    rotulo: 'Ateliê ou artesanato',
    icone: 'carretel',
    marca: 'Seu ateliê',
    ramo: 'Ateliê',
    cores: { fundo: '#FAF0EF', texto: '#47202C', destaque: '#A33E57', sobre: '#FFFFFF', suave: '#EFCDCD' },
    abertura: 'centro',
    forma: 'arco',
    serifa: true,
    pergunta2: 'Como seus clientes chegam até você hoje?',
    site: {
      titulo: 'Feito à mão, uma peça por vez.',
      botao: 'Ver as peças',
      conhecer: 'Quem faz',
      mostrar: ['As peças', 'Novas', 'Por encomenda', 'Sob medida'],
      sumir: ['Como é feito', 'Ideia', 'Produção', 'Entrega'],
      repetir: ['Faz por encomenda?', 'Qual é o prazo?', 'Entrega na minha cidade?'],
      chamar: 'Gostou de alguma?',
    },
    mensagem: 'Oi! Amei uma peça que vi no site. Você faz por encomenda?',
    resultado: {
      titulo: 'Quem compra feito à mão quer ver a peça de perto.',
      texto: 'O site vira uma vitrine só sua, com foto grande, detalhe e a história de cada peça.',
    },
    ajuda: {
      conhecer: 'Quem faz, como faz e por que faz. A história da peça ajuda a pessoa a entender o valor dela.',
      mostrar: 'Suas peças em uma vitrine organizada, com foto grande e detalhe, sem sumir no meio do feed.',
      repetir: 'Prazo, medidas, encomenda e entrega explicados na página, antes da mensagem.',
      sumir: 'Mostra as etapas e o cuidado em cada peça. Quem pergunta o preço já entende o trabalho que tem nela.',
      achar: 'Uma página com o nome do ateliê e o que você faz, preparada para o Google encontrar.',
      chamar: 'Em cada peça, um botão que abre o WhatsApp já dizendo qual delas a pessoa quer.',
    },
  },
  {
    id: 'loja',
    partes: { conhecer: 'Página sobre a loja', mostrar: 'Vitrine dos produtos' },
    indicado: 'uma loja ótima',
    rotulo: 'Loja ou comércio',
    icone: 'sacola',
    marca: 'Sua loja',
    ramo: 'Loja',
    cores: { fundo: '#FFFFFF', texto: '#2B1A12', destaque: '#C2421B', sobre: '#FFFFFF', suave: '#FFE0D1' },
    abertura: 'lado',
    forma: 'quadro',
    pergunta2: 'Como seus clientes chegam até você hoje?',
    site: {
      titulo: 'Escolha daqui, busque na loja.',
      botao: 'Ver produtos',
      conhecer: 'Nossa história',
      mostrar: ['Produtos', 'Novidades', 'Mais pedidos', 'Presentes'],
      sumir: ['Como comprar', 'Escolha', 'Chame', 'Retire ou receba'],
      repetir: ['Qual é o horário?', 'Quais formas de pagamento?', 'Vocês entregam?'],
      chamar: 'Achou o que queria?',
    },
    mensagem: 'Oi! Vi no site que vocês têm esse modelo. Separa um para mim?',
    resultado: {
      titulo: 'Antes de sair de casa, o cliente quer saber se você tem.',
      texto: 'O site mostra seus produtos, seu endereço e seu horário. A pessoa vai até a loja ou chama para separar.',
    },
    ajuda: {
      conhecer: 'A história da loja, quem atende e o que vocês fazem de diferente.',
      mostrar: 'Seus produtos separados por categoria, com foto boa, para a pessoa escolher antes de ir.',
      repetir: 'Horário, endereço, pagamento, troca e entrega em um lugar só.',
      sumir: 'Mostra o que acompanha o produto: atendimento, garantia, troca e entrega. O preço ganha contexto.',
      achar: 'Uma página com o nome da loja, a cidade e o que você vende, preparada para o Google encontrar.',
      chamar: 'Em cada produto, um botão que abre o WhatsApp já com o nome dele.',
    },
  },
  {
    id: 'restaurante',
    partes: { conhecer: 'Página sobre a casa', mostrar: 'Cardápio no site' },
    indicado: 'um lugar ótimo',
    rotulo: 'Restaurante ou delivery',
    icone: 'talheres',
    marca: 'Seu restaurante',
    ramo: 'Restaurante',
    cores: { fundo: '#211613', texto: '#F8ECE0', destaque: '#E9A23B', sobre: '#211613', suave: '#3F2B24' },
    abertura: 'centro',
    forma: 'circulo',
    pergunta2: 'Como seus clientes chegam até você hoje?',
    site: {
      titulo: 'A mesa está pronta.',
      botao: 'Ver cardápio',
      conhecer: 'Nossa cozinha',
      mostrar: ['Cardápio', 'Entradas', 'Pratos', 'Sobremesas'],
      sumir: ['Como pedir', 'Escolha', 'Chame', 'Retire ou receba'],
      repetir: ['Que horas abre?', 'Tem opção vegetariana?', 'Onde vocês entregam?'],
      chamar: 'Já escolheu?',
    },
    mensagem: 'Boa noite! Vi o cardápio no site. Tem mesa para quatro às 20h?',
    resultado: {
      titulo: 'Quem está com fome quer cardápio, horário e endereço.',
      texto: 'O site entrega os três em uma página leve, sem precisar baixar arquivo. Do cardápio, a pessoa já pede ou reserva.',
    },
    ajuda: {
      conhecer: 'A história da casa, quem cozinha e o que faz o prato ser de vocês.',
      mostrar: 'O cardápio em uma página leve, com fotos, fácil de ler no celular.',
      repetir: 'Horário, endereço, área de entrega e opções vegetarianas respondidos na página.',
      sumir: 'Explica como pedir, o que acompanha cada prato e para quantas pessoas serve. O preço vem com contexto.',
      achar: 'Uma página com o nome da casa, a cidade e o tipo de comida, preparada para o Google encontrar.',
      chamar: 'Um botão de pedir e um de reservar, sempre à vista, direto no WhatsApp.',
    },
  },
  {
    id: 'beleza',
    partes: { conhecer: 'Página da equipe', mostrar: 'Galeria de trabalhos' },
    indicado: 'um lugar ótimo',
    rotulo: 'Salão, barbearia ou estética',
    icone: 'tesoura',
    marca: 'Seu espaço',
    ramo: 'Beleza',
    cores: { fundo: '#F7F1F8', texto: '#33203E', destaque: '#75398A', sobre: '#FFFFFF', suave: '#E3D0E9' },
    abertura: 'lado',
    forma: 'circulo',
    pergunta2: 'Como seus clientes chegam até você hoje?',
    site: {
      titulo: 'Seu horário, do seu jeito.',
      botao: 'Marcar horário',
      conhecer: 'Quem vai te atender',
      mostrar: ['Nossos trabalhos', 'Corte', 'Cor', 'Cuidados'],
      sumir: ['Como funciona', 'Escolha', 'Marque', 'Venha'],
      repetir: ['Quanto tempo leva?', 'Preciso marcar antes?', 'Onde fica?'],
      chamar: 'Vamos marcar?',
    },
    mensagem: 'Oi! Vi seus trabalhos no site. Queria marcar um horário.',
    resultado: {
      titulo: 'Quem escolhe onde se cuidar quer ver seus trabalhos.',
      texto: 'O site organiza suas fotos por serviço e deixa o horário a um toque. A pessoa chama já com uma referência em mente.',
    },
    ajuda: {
      conhecer: 'Quem vai atender, a especialidade de cada profissional e o clima do espaço.',
      mostrar: 'Seus trabalhos separados por serviço, para a pessoa achar uma referência sem rolar o feed inteiro.',
      repetir: 'Horários, duração, cuidados e endereço respondidos na página.',
      sumir: 'Cada serviço com o que inclui e quanto tempo leva. A pessoa entende pelo que está pagando.',
      achar: 'Uma página com o nome do espaço, a cidade e os serviços, preparada para o Google encontrar.',
      chamar: 'Em cada serviço, um botão de marcar que abre o WhatsApp já com o nome dele.',
    },
  },
  {
    id: 'servicos',
    partes: { mostrar: 'Fotos dos serviços feitos' },
    rotulo: 'Obras, reparos e serviços',
    icone: 'chave',
    marca: 'Sua empresa',
    ramo: 'Serviços',
    cores: { fundo: '#F3F3F0', texto: '#1C1C1A', destaque: '#F2B705', sobre: '#1C1C1A', suave: '#DBDBD4', cheia: '#1C1C1A', sobreCheia: '#F3F3F0', forma: '#F2B705' },
    abertura: 'cheia',
    forma: 'quadro',
    pergunta2: 'Como seus clientes chegam até você hoje?',
    site: {
      titulo: 'Serviço bem feito, com hora marcada.',
      botao: 'Pedir orçamento',
      conhecer: 'Quem vai até você',
      mostrar: ['Serviços feitos', 'Instalação', 'Reparo', 'Reforma'],
      sumir: ['Como funciona', 'Visita', 'Orçamento', 'Serviço'],
      repetir: ['Atende meu bairro?', 'O orçamento é por visita?', 'Quais formas de pagamento?'],
      chamar: 'Precisa de um orçamento?',
    },
    mensagem: 'Bom dia! Vi no site que você atende meu bairro. Pode fazer um orçamento?',
    resultado: {
      titulo: 'Quem chama alguém em casa quer saber quem vai chegar.',
      texto: 'O site mostra quem você é, os serviços que faz e a região que atende. O pedido de orçamento já chega com o básico entendido.',
    },
    ajuda: {
      conhecer: 'Quem vai até a casa da pessoa, sua experiência e seu jeito de trabalhar. Abrir a porta fica mais tranquilo.',
      mostrar: 'Fotos dos serviços que você já fez, separadas por tipo de trabalho.',
      repetir: 'Bairros atendidos, horários, pagamento e garantia em um lugar só.',
      sumir: 'Explica a visita, o orçamento e o que está incluso. A pessoa compara o trabalho inteiro, além do preço.',
      achar: 'Uma página com seu nome, seus serviços e a região que atende, preparada para o Google encontrar.',
      chamar: 'Um botão de orçamento que já pergunta o serviço e o bairro, direto no WhatsApp.',
    },
  },
  {
    id: 'outro',
    rotulo: 'Outra coisa',
    icone: 'lapis',
    iconeSite: 'casa',
    marca: 'Seu negócio',
    ramo: '', // usa o que a pessoa escrever
    cores: { fundo: '#F2F2EF', texto: '#0E1111', destaque: '#4D6B00', sobre: '#FFFFFF', suave: '#DCE5C3' },
    abertura: 'lado',
    forma: 'arco',
    pergunta2: 'Como seus clientes chegam até você hoje?',
    site: {
      titulo: 'O que você faz, dito em uma frase.',
      botao: 'Falar com você',
      conhecer: 'Quem está por trás',
      mostrar: ['Trabalhos', 'Recentes', 'Destaques', 'Todos'],
      sumir: ['Como funciona', 'Conversa', 'Proposta', 'Entrega'],
      repetir: ['Como funciona?', 'Qual é o prazo?', 'Onde você atende?'],
      chamar: 'Vamos conversar?',
    },
    mensagem: 'Oi! Vi seu trabalho no site e queria saber mais.',
    resultado: {
      titulo: 'Quem te procura quer entender rápido o que você faz.',
      texto: 'O site diz isso em uma frase, mostra seu trabalho e deixa o contato a um toque.',
    },
    ajuda: {
      conhecer: 'Quem você é, sua experiência e seu jeito de trabalhar, contados por você.',
      mostrar: 'Seu trabalho em uma página organizada, com foto e explicação, sem sumir no meio do feed.',
      repetir: 'Horário, região, prazo e o que mais te perguntam, respondidos antes da mensagem.',
      sumir: 'Explica as etapas e o que está incluso. A pessoa entende o trabalho antes de falar de valor.',
      achar: 'Uma página com seu nome, sua cidade e o que você faz, preparada para o Google encontrar.',
      chamar: 'Um botão de WhatsApp sempre à vista, com a mensagem já escrita.',
    },
  },
]

// ---------- Pergunta 2: de onde vêm os clientes ----------
// entrada: o que aparece em cima do site de exemplo ({nome} vira o nome do
// negócio). semNome: o mesmo, enquanto a pessoa não escreveu o nome.
export const ORIGENS = [
  {
    id: 'indicacao',
    rotulo: 'Por indicação',
    entrada: '“Conheço {indicado}. Procura por {nome}.”',
    semNome: '“Conheço {indicado}. Pesquisa o nome aí.”',
    ajuda: 'Quem recebe uma indicação costuma pesquisar o nome. Com o site, encontra uma página sua com tudo em ordem.',
  },
  {
    id: 'instagram',
    rotulo: 'Pelo Instagram',
    entrada: 'Link na bio de {arroba}',
    ajuda: 'O link da bio leva para um lugar arrumado: o que você faz, como funciona e como chamar. O que importa não desce com os posts.',
  },
  {
    id: 'google',
    rotulo: 'Pesquisando no Google',
    entrada: 'Pesquisou e clicou em {nome}',
    semNome: 'Pesquisou e clicou no seu site',
    ajuda: 'Quem pesquisa costuma abrir mais de uma opção. Com o site, a sua chega completa: explicação, foto e contato.',
  },
  {
    id: 'rua',
    rotulo: 'Passando na porta',
    entrada: 'Passou na frente e guardou o nome',
    ajuda: 'Quem passou na frente te acha depois, com horário, endereço e contato. Quem mora longe também passa a te conhecer.',
  },
  {
    id: 'site',
    rotulo: 'Pelo site que já tenho',
    entrada: 'Já conhecia o site antigo',
    ajuda: 'Dá para aproveitar o que funciona e refazer o que atrapalha: a leitura no celular, os textos e o caminho até o contato.',
  },
  {
    id: 'comecando',
    rotulo: 'Ainda estou começando',
    entrada: 'Recebeu seu cartão com o endereço do site',
    ajuda: 'Você já começa com um endereço para colocar em tudo: no cartão, no Instagram e na conversa com os primeiros clientes.',
  },
]

// ---------- Pergunta 3: o que atrapalha hoje ----------
// parte: o nome da parte do site que resolve aquilo.
// A ordem aqui é a das caixas; a ordem dentro do site está em ORDEM_NO_SITE.
export const DORES = [
  { id: 'conhecer', rotulo: 'Ainda não me conhecem', detalhe: 'Falta contar quem eu sou', parte: 'Página sobre você' },
  { id: 'mostrar', rotulo: 'Não tenho onde mostrar meu trabalho', detalhe: 'Fica perdido no celular ou no feed', parte: 'Vitrine do seu trabalho' },
  { id: 'repetir', rotulo: 'Respondo sempre as mesmas perguntas', detalhe: 'Horário, endereço, como funciona', parte: 'Respostas prontas' },
  { id: 'sumir', rotulo: 'Perguntam o preço e somem', detalhe: 'Não entendem o que está incluso', parte: 'Como funciona' },
  { id: 'achar', rotulo: 'Pesquisam e não me acham', detalhe: 'Não aparece nada meu', parte: 'Presença no Google' },
  { id: 'chamar', rotulo: 'Veem, mas não me chamam', detalhe: 'O contato fica escondido', parte: 'WhatsApp a um toque' },
]

export const MAXIMO_DORES = 3

/** De cima para baixo, como a pessoa encontra: primeiro o Google, depois a página. */
export const ORDEM_NO_SITE = ['achar', 'mostrar', 'conhecer', 'sumir', 'repetir', 'chamar']
