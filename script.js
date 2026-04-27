// =========================================
//   FlipEspanol v2 -- Logica Principal
// =========================================

// Emojis definidos como constantes para evitar problemas de encoding
var E = {
  casa:"\u{1F3E0}", cadeira:"\u{1FA91}", cadeira2:"\u{1F4BA}", cama:"\u{1F6CC}",
  banheiro:"\u{1F6BF}", cozinha:"\u{1F373}", janela:"\u{1FA9F}", porta:"\u{1F6AA}",
  chave:"\u{1F511}", livro:"\u{1F4DA}", tv:"\u{1F4FA}", relogio:"\u231A",
  espelho:"\u{1FA9E}", lampada:"\u{1F4A1}", roupa:"\u{1F455}", sapatos:"\u{1F45F}",
  bolsa:"\u{1F45C}", dinheiro:"\u{1F4B0}", telefone:"\u{1F4F1}", jardim:"\u{1F33F}",
  cachorro:"\u{1F436}", gato:"\u{1F431}", passaro:"\u{1F426}", peixe:"\u{1F41F}",
  cavalo:"\u{1F434}", vaca:"\u{1F404}", porco:"\u{1F437}", frango:"\u{1F414}",
  coelho:"\u{1F430}", leao:"\u{1F981}", elefante:"\u{1F418}", macaco:"\u{1F412}",
  cobra:"\u{1F40D}", borboleta:"\u{1F98B}", urso:"\u{1F43B}", tigre:"\u{1F42F}",
  golfinho:"\u{1F42C}", tartaruga:"\u{1F422}", agua:"\u{1F4A7}", leite:"\u{1F95B}",
  cafe:"\u2615", pao:"\u{1F35E}", arroz:"\u{1F35A}", carne:"\u{1F969}",
  ovo:"\u{1F95A}", queijo:"\u{1F9C0}", pizza:"\u{1F355}", sopa:"\u{1F372}",
  sorvete:"\u{1F366}", chocolate:"\u{1F36B}", maca:"\u{1F34E}", laranja:"\u{1F34A}",
  banana:"\u{1F34C}", morango:"\u{1F353}", suco:"\u{1F964}", vinho:"\u{1F377}",
  verdura:"\u{1F966}", fruta:"\u{1F351}", mulher:"\u{1F469}", homem:"\u{1F468}",
  menino:"\u{1F466}", menina:"\u{1F467}", jovem:"\u{1F9D1}", avo_h:"\u{1F474}",
  avo_m:"\u{1F475}", bebe:"\u{1F476}", crianca:"\u{1F9D2}", medico:"\u{1FA7A}",
  professor:"\u{1F393}", familia:"\u{1F46A}", aperto:"\u{1F91D}", cidade:"\u{1F3D9}",
  pais:"\u{1F30D}", hotel:"\u{1F3E8}", aviao:"\u{1F6EB}", praia:"\u{1F334}",
  montanha:"\u{1F5FB}", mar:"\u{1F30A}", carro:"\u{1F697}", onibus:"\u{1F68C}",
  trem:"\u{1F682}", mapa:"\u{1F310}", passaporte:"\u{1F4F0}", mercado:"\u{1F6D2}",
  restaurante:"\u{1F37D}", hospital:"\u{1F3E5}", ola:"\u{1F44B}", obrigado:"\u{1F64F}",
  sim:"\u2705", nao:"\u274C", bomdia:"\u{1F305}", boanoite:"\u{1F319}",
  desculpe:"\u{1F614}", ajuda:"\u{1F6A8}", amor:"\u2764", feliz:"\u{1F60A}",
  tempo:"\u{1F324}", trabalho:"\u{1F4BC}", escola:"\u{1F3EB}", estrela:"\u{1F31F}",
  animais_cat:"\u{1F43E}", comida_cat:"\u{1F34E}", viagem_cat:"\u{1F30D}",
  expressoes_cat:"\u{1F4AC}", trofeu:"\u{1F3C6}", coroa:"\u{1F451}",
  mapa2:"\u{1F5FA}", pintinho:"\u{1F423}"
};

// =========================================
//   BANCO DE PALAVRAS (103 palavras, 6 categorias)
// =========================================

var categoryData = {
  casa: {
    name: "Casa e Objetos", emoji: E.casa,
    words: [
      { spanish: "Casa",       portuguese: "Casa",      emoji: E.casa      },
      { spanish: "Mesa",       portuguese: "Mesa",      emoji: E.cadeira   },
      { spanish: "Silla",      portuguese: "Cadeira",   emoji: E.cadeira2  },
      { spanish: "Cama",       portuguese: "Cama",      emoji: E.cama      },
      { spanish: "Bano",       portuguese: "Banheiro",  emoji: E.banheiro  },
      { spanish: "Cocina",     portuguese: "Cozinha",   emoji: E.cozinha   },
      { spanish: "Ventana",    portuguese: "Janela",    emoji: E.janela    },
      { spanish: "Puerta",     portuguese: "Porta",     emoji: E.porta     },
      { spanish: "Llave",      portuguese: "Chave",     emoji: E.chave     },
      { spanish: "Libro",      portuguese: "Livro",     emoji: E.livro     },
      { spanish: "Television", portuguese: "Televisao", emoji: E.tv        },
      { spanish: "Reloj",      portuguese: "Relogio",   emoji: E.relogio   },
      { spanish: "Espejo",     portuguese: "Espelho",   emoji: E.espelho   },
      { spanish: "Lampara",    portuguese: "Lampada",   emoji: E.lampada   },
      { spanish: "Ropa",       portuguese: "Roupa",     emoji: E.roupa     },
      { spanish: "Zapatos",    portuguese: "Sapatos",   emoji: E.sapatos   },
      { spanish: "Bolso",      portuguese: "Bolsa",     emoji: E.bolsa     },
      { spanish: "Dinero",     portuguese: "Dinheiro",  emoji: E.dinheiro  },
      { spanish: "Telefono",   portuguese: "Telefone",  emoji: E.telefone  },
      { spanish: "Jardin",     portuguese: "Jardim",    emoji: E.jardim    },
    ],
  },
  animais: {
    name: "Animais", emoji: E.animais_cat,
    words: [
      { spanish: "Perro",     portuguese: "Cachorro",  emoji: E.cachorro   },
      { spanish: "Gato",      portuguese: "Gato",      emoji: E.gato       },
      { spanish: "Pajaro",    portuguese: "Passaro",   emoji: E.passaro    },
      { spanish: "Pez",       portuguese: "Peixe",     emoji: E.peixe      },
      { spanish: "Caballo",   portuguese: "Cavalo",    emoji: E.cavalo     },
      { spanish: "Vaca",      portuguese: "Vaca",      emoji: E.vaca       },
      { spanish: "Cerdo",     portuguese: "Porco",     emoji: E.porco      },
      { spanish: "Pollo",     portuguese: "Frango",    emoji: E.frango     },
      { spanish: "Conejo",    portuguese: "Coelho",    emoji: E.coelho     },
      { spanish: "Leon",      portuguese: "Leao",      emoji: E.leao       },
      { spanish: "Elefante",  portuguese: "Elefante",  emoji: E.elefante   },
      { spanish: "Mono",      portuguese: "Macaco",    emoji: E.macaco     },
      { spanish: "Serpiente", portuguese: "Cobra",     emoji: E.cobra      },
      { spanish: "Mariposa",  portuguese: "Borboleta", emoji: E.borboleta  },
      { spanish: "Oso",       portuguese: "Urso",      emoji: E.urso       },
      { spanish: "Tigre",     portuguese: "Tigre",     emoji: E.tigre      },
      { spanish: "Delfin",    portuguese: "Golfinho",  emoji: E.golfinho   },
      { spanish: "Tortuga",   portuguese: "Tartaruga", emoji: E.tartaruga  },
    ],
  },
  comida: {
    name: "Comida e Bebida", emoji: E.comida_cat,
    words: [
      { spanish: "Agua",      portuguese: "Agua",      emoji: E.agua       },
      { spanish: "Leche",     portuguese: "Leite",     emoji: E.leite      },
      { spanish: "Cafe",      portuguese: "Cafe",      emoji: E.cafe       },
      { spanish: "Pan",       portuguese: "Pao",       emoji: E.pao        },
      { spanish: "Arroz",     portuguese: "Arroz",     emoji: E.arroz      },
      { spanish: "Carne",     portuguese: "Carne",     emoji: E.carne      },
      { spanish: "Huevo",     portuguese: "Ovo",       emoji: E.ovo        },
      { spanish: "Queso",     portuguese: "Queijo",    emoji: E.queijo     },
      { spanish: "Pizza",     portuguese: "Pizza",     emoji: E.pizza      },
      { spanish: "Sopa",      portuguese: "Sopa",      emoji: E.sopa       },
      { spanish: "Helado",    portuguese: "Sorvete",   emoji: E.sorvete    },
      { spanish: "Chocolate", portuguese: "Chocolate", emoji: E.chocolate  },
      { spanish: "Manzana",   portuguese: "Maca",      emoji: E.maca       },
      { spanish: "Naranja",   portuguese: "Laranja",   emoji: E.laranja    },
      { spanish: "Platano",   portuguese: "Banana",    emoji: E.banana     },
      { spanish: "Fresa",     portuguese: "Morango",   emoji: E.morango    },
      { spanish: "Jugo",      portuguese: "Suco",      emoji: E.suco       },
      { spanish: "Vino",      portuguese: "Vinho",     emoji: E.vinho      },
      { spanish: "Verdura",   portuguese: "Verdura",   emoji: E.verdura    },
      { spanish: "Fruta",     portuguese: "Fruta",     emoji: E.fruta      },
    ],
  },
  familia: {
    name: "Familia e Pessoas", emoji: E.familia,
    words: [
      { spanish: "Madre",   portuguese: "Mae",       emoji: E.mulher    },
      { spanish: "Padre",   portuguese: "Pai",       emoji: E.homem     },
      { spanish: "Hijo",    portuguese: "Filho",     emoji: E.menino    },
      { spanish: "Hija",    portuguese: "Filha",     emoji: E.menina    },
      { spanish: "Hermano", portuguese: "Irmao",     emoji: E.jovem     },
      { spanish: "Hermana", portuguese: "Irma",      emoji: E.mulher    },
      { spanish: "Abuelo",  portuguese: "Avo",       emoji: E.avo_h     },
      { spanish: "Abuela",  portuguese: "Avo",       emoji: E.avo_m     },
      { spanish: "Amigo",   portuguese: "Amigo",     emoji: E.aperto    },
      { spanish: "Bebe",    portuguese: "Bebe",      emoji: E.bebe      },
      { spanish: "Mujer",   portuguese: "Mulher",    emoji: E.mulher    },
      { spanish: "Hombre",  portuguese: "Homem",     emoji: E.homem     },
      { spanish: "Nino",    portuguese: "Crianca",   emoji: E.crianca   },
      { spanish: "Medico",  portuguese: "Medico",    emoji: E.medico    },
      { spanish: "Maestro", portuguese: "Professor", emoji: E.professor },
    ],
  },
  viagem: {
    name: "Viagem e Lugares", emoji: E.viagem_cat,
    words: [
      { spanish: "Ciudad",      portuguese: "Cidade",      emoji: E.cidade      },
      { spanish: "Pais",        portuguese: "Pais",        emoji: E.pais        },
      { spanish: "Hotel",       portuguese: "Hotel",       emoji: E.hotel       },
      { spanish: "Aeropuerto",  portuguese: "Aeroporto",   emoji: E.aviao       },
      { spanish: "Playa",       portuguese: "Praia",       emoji: E.praia       },
      { spanish: "Montana",     portuguese: "Montanha",    emoji: E.montanha    },
      { spanish: "Mar",         portuguese: "Mar",         emoji: E.mar         },
      { spanish: "Coche",       portuguese: "Carro",       emoji: E.carro       },
      { spanish: "Autobus",     portuguese: "Onibus",      emoji: E.onibus      },
      { spanish: "Tren",        portuguese: "Trem",        emoji: E.trem        },
      { spanish: "Mapa",        portuguese: "Mapa",        emoji: E.mapa        },
      { spanish: "Pasaporte",   portuguese: "Passaporte",  emoji: E.passaporte  },
      { spanish: "Mercado",     portuguese: "Mercado",     emoji: E.mercado     },
      { spanish: "Restaurante", portuguese: "Restaurante", emoji: E.restaurante },
      { spanish: "Hospital",    portuguese: "Hospital",    emoji: E.hospital    },
    ],
  },
  expressoes: {
    name: "Expressoes Basicas", emoji: E.expressoes_cat,
    words: [
      { spanish: "Hola",          portuguese: "Ola",       emoji: E.ola        },
      { spanish: "Adios",         portuguese: "Tchau",     emoji: E.ola        },
      { spanish: "Gracias",       portuguese: "Obrigado",  emoji: E.obrigado   },
      { spanish: "Por favor",     portuguese: "Por favor", emoji: E.obrigado   },
      { spanish: "Si",            portuguese: "Sim",       emoji: E.sim        },
      { spanish: "No",            portuguese: "Nao",       emoji: E.nao        },
      { spanish: "Buenos dias",   portuguese: "Bom dia",   emoji: E.bomdia     },
      { spanish: "Buenas noches", portuguese: "Boa noite", emoji: E.boanoite   },
      { spanish: "Lo siento",     portuguese: "Desculpe",  emoji: E.desculpe   },
      { spanish: "Ayuda",         portuguese: "Ajuda",     emoji: E.ajuda      },
      { spanish: "Amor",          portuguese: "Amor",      emoji: E.amor       },
      { spanish: "Feliz",         portuguese: "Feliz",     emoji: E.feliz      },
      { spanish: "Tiempo",        portuguese: "Tempo",     emoji: E.tempo      },
      { spanish: "Trabajo",       portuguese: "Trabalho",  emoji: E.trabalho   },
      { spanish: "Escuela",       portuguese: "Escola",    emoji: E.escola     },
    ],
  },
};

// "Todas" e criada dinamicamente juntando todas as categorias
categoryData.all = {
  name: "Todas",
  emoji: E.estrela,
  words: Object.values(categoryData).reduce(function(acc, cat) {
    return acc.concat(cat.words);
  }, []),
};

var categoryOrder = ['all', 'casa', 'animais', 'comida', 'familia', 'viagem', 'expressoes'];

// =========================================
//   CLASSIFICACOES (% de acertos)
// =========================================

var classifications = [
  { maxPercent: 20,  title: "Betinha",        emoji: E.pintinho, msg: "Ta no inicio, mas tudo bem!" },
  { maxPercent: 40,  title: "Turista Perdido", emoji: E.mapa2,   msg: "Continua tentando, vai la!" },
  { maxPercent: 60,  title: "Aventureiro",     emoji: E.estrela, msg: "Ta pegando o jeito!" },
  { maxPercent: 80,  title: "Explorador",      emoji: E.trofeu,  msg: "Muy bien! Mandando bem!" },
  { maxPercent: 95,  title: "Hispanohablante", emoji: E.professor, msg: "Casi perfecto! Impressionante!" },
  { maxPercent: 100, title: "El Maestro",      emoji: E.coroa,   msg: "Perfecto! Voce e incrivel!" },
];

// =========================================
//   ESTADO DO APP
// =========================================

var state = {
  mode: 'flashcard',
  selectedCategory: 'all',
  deck: [],
  currentIndex: 0,
  correct: 0,
  wrong: 0,
  missedWords: [],
  isFlipped: false,
  quizAnswered: false,
};

// =========================================
//   REFERENCIAS DOM
// =========================================

var screenHome    = document.getElementById('screen-home');
var screenGame    = document.getElementById('screen-game');
var screenResults = document.getElementById('screen-results');
var categoryGrid  = document.getElementById('category-grid');
var btnFlashcard  = document.getElementById('btn-flashcard');
var btnQuiz       = document.getElementById('btn-quiz');
var modeDesc      = document.getElementById('mode-desc');
var startBtn      = document.getElementById('start-btn');
var backBtn           = document.getElementById('back-btn');
var gameCategoryLabel = document.getElementById('game-category-label');
var scoreCorrectEl    = document.getElementById('score-correct');
var scoreWrongEl      = document.getElementById('score-wrong');
var currentEl         = document.getElementById('current');
var totalEl           = document.getElementById('total');
var progressFill      = document.getElementById('progress-fill');
var flashcardArea  = document.getElementById('flashcard-area');
var card           = document.getElementById('card');
var cardEmoji      = document.getElementById('card-emoji');
var cardEmojiBack  = document.getElementById('card-emoji-back');
var spanishWord    = document.getElementById('spanish-word');
var portugueseWord = document.getElementById('portuguese-word');
var verdictBtns    = document.getElementById('verdict-buttons');
var btnCorrect     = document.getElementById('btn-correct');
var btnWrong       = document.getElementById('btn-wrong');
var quizArea     = document.getElementById('quiz-area');
var quizEmoji    = document.getElementById('quiz-emoji');
var quizWord     = document.getElementById('quiz-word');
var quizInput    = document.getElementById('quiz-input');
var verifyBtn    = document.getElementById('verify-btn');
var quizFeedback = document.getElementById('quiz-feedback');
var quizNextBtn  = document.getElementById('quiz-next-btn');
var classEmoji = document.getElementById('classification-emoji');
var classTitle = document.getElementById('classification-title');
var classMsg   = document.getElementById('classification-message');
var resCorrect = document.getElementById('results-correct');
var resWrong   = document.getElementById('results-wrong');
var resTotal   = document.getElementById('results-total');
var missedSec  = document.getElementById('missed-words-section');
var missedList = document.getElementById('missed-list');
var retryBtn   = document.getElementById('retry-missed-btn');
var restartBtn = document.getElementById('restart-btn');
var homeBtn    = document.getElementById('home-btn');

// =========================================
//   UTILITARIOS
// =========================================

function shuffle(array) {
  var arr = array.slice();
  for (var i = arr.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
  }
  return arr;
}

function normalize(str) {
  return str.toLowerCase().trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function isCorrectAnswer(userInput, correctAnswer) {
  var norm = normalize(userInput);
  var variants = correctAnswer.split('/').map(function(v) { return normalize(v.trim()); });
  return variants.some(function(v) { return v === norm; });
}

function getClassification(percent) {
  for (var i = 0; i < classifications.length; i++) {
    if (percent <= classifications[i].maxPercent) return classifications[i];
  }
  return classifications[classifications.length - 1];
}

function bumpScore(el) {
  el.classList.remove('bump');
  void el.offsetWidth;
  el.classList.add('bump');
}

// =========================================
//   NAVEGACAO
// =========================================

function showScreen(screen) {
  [screenHome, screenGame, screenResults].forEach(function(s) {
    s.classList.remove('active');
  });
  screen.classList.add('active');
}

// =========================================
//   TELA HOME
// =========================================

function buildCategoryGrid() {
  categoryGrid.innerHTML = '';
  categoryOrder.forEach(function(key) {
    var cat = categoryData[key];
    var btn = document.createElement('button');
    btn.className = 'category-btn' + (state.selectedCategory === key ? ' selected' : '');
    btn.dataset.key = key;
    btn.innerHTML =
      '<span class="cat-emoji">' + cat.emoji + '</span>' +
      '<span class="cat-name">' + cat.name + '</span>' +
      '<span class="cat-count">' + cat.words.length + ' palavras</span>';
    btn.addEventListener('click', function() { selectCategory(key); });
    categoryGrid.appendChild(btn);
  });
}

function selectCategory(key) {
  state.selectedCategory = key;
  document.querySelectorAll('.category-btn').forEach(function(btn) {
    btn.classList.toggle('selected', btn.dataset.key === key);
  });
}

function selectMode(mode) {
  state.mode = mode;
  btnFlashcard.classList.toggle('active', mode === 'flashcard');
  btnQuiz.classList.toggle('active', mode === 'quiz');
  modeDesc.textContent = mode === 'flashcard'
    ? 'Veja a palavra, vire o card e marque se acertou ou errou.'
    : 'Leia a palavra em espanhol e escreva a traducao em portugues.';
}

function startGame(customDeck) {
  var cat = categoryData[state.selectedCategory];
  state.deck         = customDeck || shuffle(cat.words);
  state.currentIndex = 0;
  state.correct      = 0;
  state.wrong        = 0;
  state.missedWords  = [];
  state.isFlipped    = false;
  state.quizAnswered = false;
  gameCategoryLabel.textContent = cat.emoji + ' ' + cat.name;
  showScreen(screenGame);
  initGameScreen();
}

// =========================================
//   TELA DE JOGO
// =========================================

function initGameScreen() {
  if (state.mode === 'flashcard') {
    flashcardArea.style.display = 'flex';
    quizArea.style.display = 'none';
  } else {
    flashcardArea.style.display = 'none';
    quizArea.style.display = 'flex';
  }
  updateGameUI();
}

function updateGameUI() {
  var word = state.deck[state.currentIndex];
  currentEl.textContent = state.currentIndex + 1;
  totalEl.textContent   = state.deck.length;
  progressFill.style.width = ((state.currentIndex + 1) / state.deck.length * 100) + '%';
  scoreCorrectEl.textContent = state.correct;
  scoreWrongEl.textContent   = state.wrong;

  if (state.mode === 'flashcard') {
    cardEmoji.textContent      = word.emoji;
    cardEmojiBack.textContent  = word.emoji;
    spanishWord.textContent    = word.spanish;
    portugueseWord.textContent = word.portuguese;
    card.style.transition = 'none';
    card.classList.remove('flipped');
    state.isFlipped = false;
    card.offsetHeight;
    card.style.transition = '';
    verdictBtns.style.display = 'none';
    card.style.cursor = 'pointer';
  } else {
    quizEmoji.textContent      = word.emoji;
    quizWord.textContent       = word.spanish;
    quizInput.value            = '';
    quizInput.disabled         = false;
    quizFeedback.style.display = 'none';
    quizNextBtn.style.display  = 'none';
    verifyBtn.style.display    = 'block';
    state.quizAnswered         = false;
    setTimeout(function() { quizInput.focus(); }, 80);
  }
}

function flipCard() {
  if (state.isFlipped) return;
  state.isFlipped = true;
  card.classList.add('flipped');
  setTimeout(function() {
    verdictBtns.style.display = 'flex';
    card.style.cursor = 'default';
  }, 320);
}

function recordVerdict(isCorrect) {
  var word = state.deck[state.currentIndex];
  if (isCorrect) {
    state.correct++;
    bumpScore(scoreCorrectEl);
  } else {
    state.wrong++;
    state.missedWords.push(word);
    bumpScore(scoreWrongEl);
  }
  scoreCorrectEl.textContent = state.correct;
  scoreWrongEl.textContent   = state.wrong;
  advanceCard();
}

function verifyQuizAnswer() {
  if (state.quizAnswered) return;
  var userAnswer = quizInput.value.trim();
  if (!userAnswer) return;
  var word    = state.deck[state.currentIndex];
  var correct = isCorrectAnswer(userAnswer, word.portuguese);
  state.quizAnswered = true;
  quizInput.disabled = true;
  verifyBtn.style.display = 'none';
  if (correct) {
    state.correct++;
    bumpScore(scoreCorrectEl);
    scoreCorrectEl.textContent = state.correct;
    quizFeedback.className     = 'quiz-feedback feedback-correct';
    quizFeedback.innerHTML     = '\u2705 Correto! <strong>' + word.portuguese + '</strong>';
  } else {
    state.wrong++;
    state.missedWords.push(word);
    bumpScore(scoreWrongEl);
    scoreWrongEl.textContent = state.wrong;
    quizFeedback.className   = 'quiz-feedback feedback-wrong';
    quizFeedback.innerHTML   = '\u274C Errado! A resposta era: <strong>' + word.portuguese + '</strong>';
  }
  quizFeedback.style.display = 'block';
  quizNextBtn.style.display  = 'block';
}

function advanceCard() {
  state.currentIndex++;
  if (state.currentIndex >= state.deck.length) {
    showResults();
  } else {
    updateGameUI();
  }
}

// =========================================
//   TELA DE RESULTADOS
// =========================================

function showResults() {
  var total   = state.deck.length;
  var percent = Math.round((state.correct / total) * 100);
  var cl      = getClassification(percent);
  classEmoji.textContent = cl.emoji;
  classTitle.textContent = cl.title;
  classMsg.textContent   = cl.msg;
  resCorrect.textContent = state.correct;
  resWrong.textContent   = state.wrong;
  resTotal.textContent   = total;
  if (state.missedWords.length > 0) {
    missedSec.style.display = 'block';
    retryBtn.style.display  = 'block';
    missedList.innerHTML = state.missedWords.map(function(w) {
      return '<div class="missed-item">' +
        '<span>' + w.emoji + ' <strong>' + w.spanish + '</strong></span>' +
        '<span class="missed-arrow">\u2192</span>' +
        '<span>' + w.portuguese + '</span>' +
        '</div>';
    }).join('');
  } else {
    missedSec.style.display = 'none';
    retryBtn.style.display  = 'none';
  }
  showScreen(screenResults);
}

// =========================================
//   EVENTOS
// =========================================

btnFlashcard.addEventListener('click', function() { selectMode('flashcard'); });
btnQuiz.addEventListener('click', function() { selectMode('quiz'); });
startBtn.addEventListener('click', function() { startGame(); });
backBtn.addEventListener('click', function() { showScreen(screenHome); });
card.addEventListener('click', flipCard);
btnCorrect.addEventListener('click', function() { recordVerdict(true); });
btnWrong.addEventListener('click', function() { recordVerdict(false); });
verifyBtn.addEventListener('click', verifyQuizAnswer);
quizNextBtn.addEventListener('click', advanceCard);
quizInput.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') verifyQuizAnswer();
});
retryBtn.addEventListener('click', function() { startGame(shuffle(state.missedWords)); });
restartBtn.addEventListener('click', function() { startGame(); });
homeBtn.addEventListener('click', function() { buildCategoryGrid(); showScreen(screenHome); });

// =========================================
//   INICIALIZACAO
// =========================================

buildCategoryGrid();
