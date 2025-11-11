const perguntasRespostas = [
  { pergunta: "Tag para título da página?", resposta: "<title>" },
  { pergunta: "Tag usada para parágrafos?", resposta: "<p>" },
  { pergunta: "Tag para links?", resposta: "<a>" },
  { pergunta: "Tag de imagem?", resposta: "<img>" },
  { pergunta: "Tag principal do HTML?", resposta: "<html>" },
  { pergunta: "Tag de cabeçalho principal?", resposta: "<h1>" },
  { pergunta: "Tag para listas ordenadas?", resposta: "<ol>" },
  { pergunta: "Tag para listas não ordenadas?", resposta: "<ul>" }
];

let cards = [];
let primeiraCarta = null;
let bloqueado = false;
let tentativas = 0;
let acertos = 0;
let erros = 0;

const gameBoard = document.getElementById("game-board");
const tentativasEl = document.getElementById("tentativas");
const acertosEl = document.getElementById("acertos");
const errosEl = document.getElementById("erros");
const btnReiniciar = document.getElementById("btn-reiniciar");

const somFundo = document.getElementById("som-fundo");
const somAcerto = document.getElementById("som-acerto");
const somErro = document.getElementById("som-erro");
const somVitoria = document.getElementById("som-vitoria");
const controleMusica = document.getElementById("controle-musica");

somFundo.volume = 0.3;
somFundo.play();

function iniciarJogo() {
  cards = [];
  primeiraCarta = null;
  bloqueado = false;
  tentativas = 0;
  acertos = 0;
  erros = 0;
  atualizarPainel();
  btnReiniciar.style.display = "none";
  gameBoard.innerHTML = "";

  perguntasRespostas.forEach((item, i) => {
    cards.push({ id: i, texto: item.pergunta, tipo: "pergunta" });
    cards.push({ id: i, texto: item.resposta, tipo: "resposta" });
  });

  cards.sort(() => Math.random() - 0.5);

  cards.forEach(card => {
    const div = document.createElement("div");
    div.classList.add("card");
    div.textContent = "?";
    div.dataset.id = card.id;
    div.dataset.texto = card.texto;
    div.dataset.tipo = card.tipo;
    div.addEventListener("click", virarCarta);
    gameBoard.appendChild(div);
  });
}

function virarCarta() {
  if (bloqueado || this.classList.contains("virada")) return;

  this.classList.add("virada");
  this.textContent = this.dataset.texto;

  if (!primeiraCarta) {
    primeiraCarta = this;
  } else {
    bloqueado = true;
    tentativas++;
    setTimeout(() => verificarPar(this), 400);
  }
}

function verificarPar(segundaCarta) {
  const match = primeiraCarta.dataset.id === segundaCarta.dataset.id &&
                primeiraCarta.dataset.tipo !== segundaCarta.dataset.tipo;

  if (match) {
    somAcerto.play();
    acertos++;
    primeiraCarta.removeEventListener("click", virarCarta);
    segundaCarta.removeEventListener("click", virarCarta);
  } else {
    somErro.play();
    erros++;
    primeiraCarta.classList.remove("virada");
    segundaCarta.classList.remove("virada");
    primeiraCarta.textContent = "?";
    segundaCarta.textContent = "?";
  }

  atualizarPainel();

  primeiraCarta = null;
  bloqueado = false;

  if (acertos === perguntasRespostas.length) {
    setTimeout(() => {
      soltarConfetes();
      btnReiniciar.style.display = "inline-block";
      somVitoria.play();
    }, 500);
  }
}

function atualizarPainel() {
  tentativasEl.textContent = "Tentativas: " + tentativas;
  acertosEl.textContent = "Acertos: " + acertos;
  errosEl.textContent = "Erros: " + erros;
}

/* Confete infinito até clicar em "Jogar Novamente" */
let confeteInterval;
function soltarConfetes() {
  if (confeteInterval) clearInterval(confeteInterval);
  confeteInterval = setInterval(() => {
    const confete = document.createElement("div");
    confete.classList.add("confete");
    confete.style.left = Math.random() * 100 + "vw";
    confete.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
    confete.style.animationDuration = 2 + Math.random() * 2 + "s";
    document.body.appendChild(confete);
    setTimeout(() => confete.remove(), 4000);
  }, 100);
}

btnReiniciar.addEventListener("click", () => {
  clearInterval(confeteInterval);
  iniciarJogo();
});

controleMusica.addEventListener("click", () => {
  if (somFundo.paused) {
    somFundo.play();
    controleMusica.src = "pause.png";
  } else {
    somFundo.pause();
    controleMusica.src = "botao-play.png";
  }
});

iniciarJogo();
