/**
 * ============================================================================
 * ARQUIVO CENTRAL DE PERSONALIZAÇÃO
 * ============================================================================
 * Edite apenas este arquivo para personalizar todo o presente digital com
 * os nomes, textos, datas, fotos e a música de vocês dois.
 *
 * Dica:
 * - Para adicionar fotos próprias, coloque os arquivos dentro da pasta
 *   `public/fotos/` e altere o caminho para `"/fotos/sua-foto.jpg"`.
 * - Para adicionar sua música em MP3, coloque o arquivo dentro da pasta
 *   `public/musica/` e altere `caminhoMp3` para `"/musica/sua-musica.mp3"`.
 * ============================================================================
 */

export interface MomentoHistoria {
  id: string;
  /** Data aproximada ou exata do momento (ex: "Outubro" ou "12 de Outubro") */
  data: string;
  /** Título curto do momento */
  titulo: string;
  /** Pequena descrição emocional */
  descricao: string;
  /** Caminho opcional da foto (deixe undefined ou "" se não quiser foto neste item) */
  foto?: string;
  /** Descrição acessível da foto */
  fotoAlt?: string;
  /** Enquadramento da foto na linha do tempo ("cover" preenche, "contain" mostra inteira como em prints) */
  enquadramento?: 'cover' | 'contain';
  /** Pequeno pensamento secreto revelado ao tocar no momento */
  notaSecreta?: string;
}

export interface FotoGaleria {
  id: string;
  /** Caminho da imagem (local em /public/fotos/... ou gerada em /src/assets/images/...) */
  url: string;
  /** Descrição acessível da imagem */
  alt: string;
  /** Legenda exibida abaixo ou ao abrir a foto */
  legenda: string;
  /** Pequeno detalhe ou contexto opcional (ex: "Fim de tarde · Café") */
  detalhe: string;
  /** Proporção sugerida na galeria: "landscape" | "portrait" */
  formato: 'landscape' | 'portrait';
  /** Enquadramento opcional ("contain" evita cortar prints de conversa) */
  enquadramento?: 'cover' | 'contain';
}

export const personalizacao = {
  // --------------------------------------------------------------------------
  // 1. NOMES E TÍTULO DA PÁGINA
  // --------------------------------------------------------------------------
  /** Nome dela (ex: "Clara"). Se deixar vazio "", o texto usa formas carinhosas como "você". */
  nomeDela: '',

  /** Seu nome ou apelido para a assinatura (ex: "Com carinho, Lucas") */
  meuNome: 'Alguém que está gostando muito de te conhecer',

  /** Título exibido na aba do navegador */
  tituloPagina: 'Fiz isso pensando em você',

  // --------------------------------------------------------------------------
  // 2. PRIMEIRA TELA — SURPRESA INICIAL
  // --------------------------------------------------------------------------
  telaInicial: {
    textoPrincipal: 'Fiz isso pensando em você ❤️',
    textoSecundario: '',
    textoBotao: 'Abrir meu presente',
  },

  // --------------------------------------------------------------------------
  // 3. CARTA PERSONALIZADA
  // --------------------------------------------------------------------------
  carta: {
    tituloSecao: 'Uma coisa que eu queria te dizer...',
    /** Cada item da lista abaixo é um parágrafo da carta */
    paragrafos: [
      'É engraçado como algumas pessoas chegam sem avisar e, aos poucos, começam a fazer parte dos nossos dias.',
      'Eu não sei exatamente onde isso vai dar, mas sei que gosto de conhecer você.',
      'Gosto das nossas conversas, do seu jeito, das pequenas coisas que talvez você nem perceba.',
      'E, por algum motivo, conversar com você tem se tornado uma das partes mais bonitas dos meus dias.',
      'Então resolvi fazer algo diferente...',
      'Só para te lembrar que você tem sido especial para mim.',
    ],
    /** Detalhe escondido ao tocar na estrelinha ao final da carta */
    bilheteEscondido:
      'P.S.: Se você sorriu lendo até aqui, já valeu cada segundo que passei montando isso.',
  },

  // --------------------------------------------------------------------------
  // 4. NOSSA HISTÓRIA — LINHA DO TEMPO EDITÁVEL
  // Substitua os exemplos abaixo pelas lembranças reais de vocês.
  // --------------------------------------------------------------------------
  historia: {
    tituloSecao: 'Pequenos momentos, grandes sentimentos',
    subtitulo:
      'Algumas lembranças ainda estão começando a ser escritas, mas já moram com carinho aqui.',
    momentos: [
      {
        id: 'momento-1',
        data: '21 de Novembro · 16:40',
        titulo: 'A primeira mensagem',
        descricao:
          'Foi a primeira vez que mandei mensagem — e, sinceramente, eu não fazia ideia de que ia funcionar tão bem.',
        foto: '/assets/aistudio/WhatsApp_Image_2026-11-28_at_22.13.41_422cbe5b.jpeg',
        fotoAlt:
          'Print da primeira mensagem enviada respondendo ao story em 21 de novembro às 16:40',
        enquadramento: 'contain',
        notaSecreta:
          'Ainda bem que mandei aquela resposta no story. Foi ali que tudo começou.',
      },
      {
        id: 'momento-2',
        data: 'Exemplo editável · Capítulo 02',
        titulo: 'A primeira conversa de verdade',
        descricao:
          'Quando o assunto fluiu fácil e deu aquela sensação rara de estar falando com alguém que a gente já conhece há tempos.',
        foto: '/src/assets/images/moment_coffee_twilight_1795896406461.jpg',
        fotoAlt: 'Duas xícaras de café ao entardecer junto a uma janela com chuva',
        notaSecreta:
          'Eu lembro de reler nossas mensagens depois e ficar sorrindo sozinho.',
      },
      {
        id: 'momento-3',
        data: 'Exemplo editável · Capítulo 03',
        titulo: 'Uma conversa que durou horas',
        descricao:
          'Aquele momento em que a noite foi passando, o relógio ficou de lado e a vontade era só continuar ouvindo você.',
        notaSecreta:
          'O tempo sempre parece correr mais rápido quando estou conversando com você.',
      },
      {
        id: 'momento-4',
        data: 'Exemplo editável · Capítulo 04',
        titulo: 'Um instante que me fez sorrir',
        descricao:
          'Um áudio inesperado, uma risada espontânea ou um detalhe do seu jeito que deixou o meu dia inteiro mais leve.',
        foto: '/src/assets/images/moment_evening_walk_1795896406236.jpg',
        fotoAlt: 'Rua tranquila iluminada por luzes suaves ao entardecer',
        notaSecreta:
          'Você tem esse dom bonito de deixar tudo mais tranquilo sem nem fazer esforço.',
      },
      {
        id: 'momento-5',
        data: 'Exemplo editável · Próximo capítulo',
        titulo: 'Os momentos que ainda vamos viver',
        descricao:
          'Um espaço aberto para o próximo encontro, o próximo café, a próxima risada e tudo que ainda vem pela frente.',
        notaSecreta:
          'Mal posso esperar para preencher essa linha do tempo com muitas outras histórias nossas.',
      },
    ] as MomentoHistoria[],
  },

  // --------------------------------------------------------------------------
  // 5. GALERIA DE FOTOS
  // Substitua as imagens temporárias abaixo pelas fotos de vocês.
  // --------------------------------------------------------------------------
  galeria: {
    tituloSecao: 'Pequenos quadros de nós',
    subtitulo:
      'Algumas imagens de referência para você substituir facilmente pelas nossas fotos preferidas.',
    fotos: [
      {
        id: 'foto-1',
        url: '/assets/aistudio/WhatsApp_Image_2026-11-28_at_22.13.41_422cbe5b.jpeg',
        alt: 'Print da primeira conversa em 21 de novembro às 16:40',
        legenda:
          'A primeira vez que mandei mensagem — não fazia ideia de que ia funcionar tão bem.',
        detalhe: '21 de Novembro · 16:40',
        formato: 'portrait',
        enquadramento: 'contain',
      },
      {
        id: 'foto-nos-1',
        url: '/assets/aistudio/WhatsApp_Image_2026-12-01_at_21.54.36_e40f1e81.jpeg',
        alt: 'Foto nossa sorrindo juntos à noite sob luzinhas ao fundo',
        legenda: 'Um dos meus registros favoritos com você.',
        detalhe: 'Nossa memória',
        formato: 'portrait',
        enquadramento: 'contain',
      },
      {
        id: 'foto-2',
        url: '/src/assets/images/moment_evening_walk_1795896406236.jpg',
        alt: 'Caminho iluminado por pequenas luzes ao cair da tarde',
        legenda: 'Caminhos que ficam mais bonitos quando a companhia é certa.',
        detalhe: 'Foto ilustrativa · Entardecer',
        formato: 'portrait',
      },
      {
        id: 'foto-3',
        url: '/src/assets/images/moment_stargazing_night_1795896405946.jpg',
        alt: 'Céu estrelado sobre colina tranquila com uma pequena lanterna acesa',
        legenda: 'Sob o mesmo céu, guardando vontades boas para o futuro.',
        detalhe: 'Foto ilustrativa · Noite estrelada',
        formato: 'landscape',
      },
      {
        id: 'foto-4',
        url: '/src/assets/images/moment_rainy_window_1795896406968.jpg',
        alt: 'Luzes suaves refletidas através de gotas de chuva na janela',
        legenda: 'Detalhes simples que lembram você.',
        detalhe: 'Foto ilustrativa · Luzes na chuva',
        formato: 'portrait',
      },
      {
        id: 'foto-5',
        url: '/src/assets/images/moment_delicate_flowers_1795896407896.jpg',
        alt: 'Flores delicadas em tons rosados e lavanda sobre um caderno aberto',
        legenda: 'Para cada página bonita que ainda vamos escrever.',
        detalhe: 'Foto ilustrativa · Flores e notas',
        formato: 'landscape',
      },
    ] as FotoGaleria[],
  },

  // --------------------------------------------------------------------------
  // 6. NOSSA MÚSICA
  // A trilha sonora começa automaticamente quando ela clica em "Abrir meu presente".
  // Você pode usar um link do YouTube em `youtubeUrl` ou um arquivo MP3 local
  // em `public/musica/nossa-musica.mp3` preenchendo `caminhoMp3`.
  // --------------------------------------------------------------------------
  musica: {
    tituloSecao: 'Trilha sonora',
    nomeMusica: 'Self Esteem (ft. NLE Choppa)',
    artista: 'Lambo4oe',
    capa: 'https://i.ytimg.com/vi/9OjNQSAlaqU/hqdefault.jpg',
    /** Link da música no YouTube */
    youtubeUrl: 'https://youtu.be/9OjNQSAlaqU?si=P6YZBBJY5W5NbfOw',
    /** Caminho opcional de arquivo MP3 local, ex: "/musica/nossa-musica.mp3" */
    caminhoMp3: '',
    /** Segundo inicial ao reproduzir (ex: 60 = 01:00; deixe 0 para começar do início) */
    inicioSegundos: 0,
    /** Duração em segundos usada pela melodia ambiente integrada caso não haja YouTube/MP3 */
    duracaoMelodiaInternaSegundos: 128,
    mensagemMusica:
      'A música começa automaticamente ao abrir o presente, mas você pode pausar ou ajustar quando quiser.',
  },

  // --------------------------------------------------------------------------
  // 7. CONTADOR ESPECIAL
  // Informe a data real em que vocês se conheceram no formato ISO:
  // Exemplo: "2026-09-18T20:30:00" ou "2026-09-18"
  //
  // IMPORTANTE: Deixe "" (vazio) até configurar a data verdadeira de vocês.
  // Enquanto estiver vazio, a página avisará de forma delicada que a data
  // ainda precisa ser definida no código.
  // --------------------------------------------------------------------------
  dataQueNosConhecemos: '2026-11-21T16:40:00',

  // --------------------------------------------------------------------------
  // 8. SURPRESA FINAL
  // --------------------------------------------------------------------------
  surpresaFinal: {
    titulo: 'E se isso for só o começo?',
    mensagem: [
      'Não precisamos ter todas as respostas agora.',
      'Só quero continuar vivendo momentos bons com você, conhecendo cada detalhe seu e descobrindo, sem pressa, o que a vida está preparando para nós.',
      'Se depender de mim, ainda vamos ter muitas histórias bonitas para contar.',
    ],
    assinatura: 'Com carinho, de alguém que está gostando muito de te conhecer. ❤️',
    textoBotao: 'Você deixou meus dias mais bonitos',
    mensagemRevelada:
      'Obrigado por existir e por, de alguma forma, tornar meus dias mais especiais.',
  },

  // --------------------------------------------------------------------------
  // 9. DETALHES ESCONDIDOS (EASTER EGGS)
  // --------------------------------------------------------------------------
  segredos: {
    /** Mensagens curtas reveladas quando ela toca nas estrelas escondidas da página */
    constelacao: [
      'Você é extraordinária e maravilhosa.',
      'Admiro seu jeito, tenho muito orgulho de você.',
      'Esse espaço inteiro foi pensado para te arrancar um sorriso.',
    ],
  },

  // --------------------------------------------------------------------------
  // 10. UM DOCE SEGREDO PARA VOCÊ (CAIXA DE CHOCOLATE + VALE)
  // --------------------------------------------------------------------------
  doceSegredo: {
    tituloSecao: 'Um doce segredo para você',
    chamadaAcima: 'Eu descobri que você ama chocolate...',
    chamadaAbaixo: 'Então preparei uma pequena surpresa para você.',
    textoBotaoAbrir: 'Abrir seu presente 🍫',
    mensagemRevelada: [
      'Eu poderia te dar apenas um chocolate...',
      'Mas achei que você merecia algo um pouquinho mais especial.',
      'Então aqui vai um pequeno presente, feito com carinho por alguém que está gostando muito de conhecer você. ❤️',
    ],
    vale: {
      titulo: 'VALE UM CHOCOLATE ESPECIAL',
      descricao:
        'Este vale dá direito a um chocolate escolhido especialmente para você, entregue pessoalmente por alguém que quer te ver sorrir.',
      textoBotaoResgatar: 'Resgatar meu chocolate',
      mensagemConfirmacao: 'Seu presente está esperando por você ❤️',
      textoBotaoWhatsApp: 'Falar comigo no WhatsApp',
    },
    /**
     * Link direto do WhatsApp (ex: "https://wa.me/5511999999999?text=Oi!").
     * Alternativamente, deixe whatsappUrl vazio "" e informe apenas whatsappNumero
     * com DDI + DDD (ex: "5511999999999").
     */
    whatsappUrl: '',
    whatsappNumero: '5562992989385',
    whatsappMensagemPadrao:
      'Oi! Acabei de abrir minha surpresa e resgatar o meu vale-chocolate especial ❤️🍫',
  },
};
