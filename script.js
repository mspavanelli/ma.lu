const photos = [
  "assets/DA45909F-FDE5-49F2-A36A-D88211467389_1_105_c.jpeg",
  "assets/photo_2026-05-31_11-22-43.jpg",
  "assets/photo_2026-05-31_11-22-45.jpg",
  "assets/photo_2026-05-31_11-22-46.jpg",
  "assets/photo_2026-05-31_11-22-47.jpg",
  "assets/photo_2026-05-31_11-22-47%20(2).jpg",
  "assets/photo_2026-05-31_11-22-48.jpg",
  "assets/photo_2026-05-31_11-22-49.jpg",
  "assets/photo_2026-05-31_11-22-50.jpg"
];

const charmModes = {
  oasis: {
    image: photos[3],
    overline: "Modo Oasis",
    title: "Luiza, maybe... ele e a wonderwall que centraliza div.",
    copy: "Matheus chega com violao, CSS e uma pergunta: depois de tudo, por que nao namorar?"
  },
  queen: {
    image: photos[0],
    overline: "Modo Queen",
    title: "Is this the real life? Sim, e o front-end esta impecavel.",
    copy: "Se o show cover ja funcionou, imagine o tour completo: cafe, academia, parque e carinho."
  },
  smiths: {
    image: photos[5],
    overline: "Modo The Smiths",
    title: "There is a light, e ela fica acesa quando Luiza manda mensagem.",
    copy: "Drama na medida certa, charme de fone no transporte e saudade renderizada em alta definicao."
  },
  violao: {
    image: photos[4],
    overline: "Modo Violao Canhoto",
    title: "Acordes raros para uma Luiza ainda mais rara.",
    copy: "Ele toca, codifica e ainda consegue olhar serio como se estivesse pensando no refrão do pedido."
  }
};

const memeTexts = [
  "Quando o elevador pede 13 e o liberalismo precisa respirar.",
  "Front-end especial: resolve bug, toca violao e ainda divide salada.",
  "Luiza falou banoffee e ele abriu um pull request no coracao.",
  "Do Peru para o Ibirapuera: um homem em modo jornada do heroi.",
  "Amigos na Cielo, Bruno no Nubank, mas o investimento real e em Luiza.",
  "SmartFit juntos: cardio, core e commit afetivo.",
  "Oasis, Queen, The Smiths: o triangulo musical do date perfeito.",
  "Mestrado em foresight para prever o obvio: esse namoro tem futuro.",
  "Quando o MAC USP vira cenário de romance tecnicamente aprovado.",
  "Melhor front-end do Brasil segundo uma auditoria feita por ele mesmo."
];

const radioLines = {
  oasis: "Dedicacao Oasis: para Luiza lembrar que Matheus pode ate ser dramatico, mas entrega refrão, presença e responsividade.",
  queen: "Dedicacao Queen: somebody to love ja foi especificado nos requisitos. Nome da pessoa: Luiza.",
  smiths: "Dedicacao The Smiths: se a saudade fizer code review, Matheus corrige tudo e pede mais um encontro."
};

const labStates = {
  responsivo: ["Responsividade aprovada", "Funciona no celular, no desktop e naquele momento em que Luiza abre o site so para rir de novo.", 70],
  acessivel: ["Acessibilidade em alta", "Contraste bom, botoes claros e nenhuma piada importante escondida de leitor de tela.", 82],
  pixel: ["Pixel perfect emocional", "Cada margem foi ajustada com o mesmo cuidado de quem escolhe lugar para tomar cafe.", 92],
  carinho: ["Deploy de carinho concluido", "Build aprovada. Ambiente de producao pronto para namoro.", 100],
  modo: ["Modo show ativado", "Luzes no palco, microfone na mao e Matheus vendendo o front-end brasileiro como ninguem.", 96]
};

const tickleProtocols = [
  "Checklist: perguntar, combinar, brincar, pausar quando Luiza quiser, comemorar a risada sem ultrapassar limite.",
  "Cena sugerida: Luiza no controle remoto do caos; Matheus so executa comandos aprovados.",
  "Palavra magica: pausa. Ao ouvir, o script encerra imediatamente e abre uma tela de cafune.",
  "Nivel avancado: cocegas com timing de guitarrista, mas sempre com consentimento explicito."
];

const gateQuestions = [
  {
    question: "Onde Luiza e Matheus tiveram o primeiro encontro com salada compartilhada?",
    answers: ["mug.sp", "mug", "mug sp"]
  },
  {
    question: "Qual sobremesa Luiza comeu no primeiro encontro?",
    answers: ["banoffee", "banofe", "banoffe"]
  },
  {
    question: "Depois do cafe no MAC USP, por qual parque eles passearam?",
    answers: ["ibirapuera", "parque ibirapuera", "ibira"]
  },
  {
    question: "Qual academia Matheus e Luiza passaram a frequentar juntos?",
    answers: ["smartfit", "smart fit"]
  },
  {
    question: "De qual banda eles foram a um show cover juntos?",
    answers: ["queen"]
  },
  {
    question: "Em que mes de 2026 Matheus conheceu Luiza e tudo virou de cabeca para baixo?",
    answers: ["abril", "abril de 2026", "04/2026", "4/2026"]
  },
  {
    question: "Qual instrumento Matheus toca para aumentar o carisma?",
    answers: ["violao", "violão"]
  },
  {
    question: "Qual e o nome do amigo de Matheus que trabalha no Nubank?",
    answers: ["bruno"]
  },
  {
    question: "Para qual pais Matheus viajou com um amigo em 2025?",
    answers: ["peru"]
  },
  {
    question: "Qual evento musical une a pagina de convencimento e a banda que canta Bohemian Rhapsody?",
    answers: ["queen", "show do queen", "cover do queen", "show cover do queen"]
  }
];

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const toast = $("#toast");
let toastTimer;
let currentGateQuestion;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function setPageFromHash() {
  const id = location.hash.replace("#", "") || "home";
  const page = document.getElementById(id) || $("#home");

  $$(".page").forEach((section) => section.classList.toggle("is-active", section === page));
  $$(".nav a").forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${page.id}`));
  document.title = `${page.dataset.pageTitle || "Site"} | Matheus para Luiza`;
  $("#main-nav").classList.remove("is-open");
  $(".menu-toggle").setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "auto" });
}

function randomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function normalizeAnswer(value) {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9.\/]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function pickGateQuestion() {
  currentGateQuestion = randomItem(gateQuestions);
  $("#gate-question").textContent = currentGateQuestion.question;
  $("#gate-password").value = "";
  $("#gate-feedback").textContent = "";
  $("#gate-feedback").classList.remove("is-ok");
  $("#gate-password").focus();
}

function unlockGate() {
  $("#gate-feedback").textContent = "Acesso liberado. Bem-vinda ao dossie.";
  $("#gate-feedback").classList.add("is-ok");
  document.body.classList.remove("is-locked");
  $("#gate").classList.add("is-unlocked");
  showToast("Login romantico aprovado.");
  launchConfetti();
}

function setupGate() {
  pickGateQuestion();

  $("#gate-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const guess = normalizeAnswer($("#gate-password").value);
    const isCorrect = currentGateQuestion.answers.map(normalizeAnswer).includes(guess);

    if (isCorrect) {
      unlockGate();
      return;
    }

    $("#gate-feedback").textContent = "Senha incorreta. Dica: a resposta esta escondida na historia deles.";
    $("#gate-feedback").classList.remove("is-ok");
    $(".gate-card").classList.remove("shake");
    void $(".gate-card").offsetWidth;
    $(".gate-card").classList.add("shake");
  });

  $("[data-new-gate-question]").addEventListener("click", pickGateQuestion);

  document.addEventListener("keydown", (event) => {
    if (!document.body.classList.contains("is-locked") || event.key !== "Tab") {
      return;
    }

    const focusable = $$("#gate button, #gate input").filter((element) => !element.disabled);
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}

function updateCharm(modeName) {
  const mode = charmModes[modeName];
  const card = $("#charisma-card");
  $("img", card).src = mode.image;
  $("img", card).alt = `Matheus em meme no ${mode.overline}`;
  $(".meme-overline", card).textContent = mode.overline;
  $("h3", card).textContent = mode.title;
  $("p:last-child", card).textContent = mode.copy;
  card.classList.remove("shake");
  void card.offsetWidth;
  card.classList.add("shake");
}

function updateLab(testName) {
  const [title, copy, width] = labStates[testName];
  $("#lab-title").textContent = title;
  $("#lab-copy").textContent = copy;
  $("#quality-bar").style.width = `${width}%`;

  if (testName === "modo") {
    $("#lab-stage").classList.toggle("show-mode");
  }

  showToast(`Teste concluido: ${title}`);
}

function generateRandomMeme() {
  const poster = $("#random-meme");
  $("img", poster).src = randomItem(photos);
  $("h3", poster).textContent = randomItem(memeTexts);
  poster.classList.remove("shake");
  void poster.offsetWidth;
  poster.classList.add("shake");
  launchConfetti();
}

function launchConfetti() {
  const canvas = $("#confetti");
  const context = canvas.getContext("2d");
  const colors = ["#e21b2d", "#ffd447", "#1877f2", "#2fbf71", "#ffffff"];
  const pieces = Array.from({ length: 150 }, () => ({
    x: Math.random() * window.innerWidth,
    y: -20 - Math.random() * 120,
    size: 6 + Math.random() * 8,
    speed: 2 + Math.random() * 5,
    drift: -2 + Math.random() * 4,
    rotation: Math.random() * 360,
    color: randomItem(colors)
  }));
  let frame = 0;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  function draw() {
    context.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((piece) => {
      piece.y += piece.speed;
      piece.x += piece.drift;
      piece.rotation += 8;
      context.save();
      context.translate(piece.x, piece.y);
      context.rotate((piece.rotation * Math.PI) / 180);
      context.fillStyle = piece.color;
      context.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.55);
      context.restore();
    });
    frame += 1;
    if (frame < 150) {
      requestAnimationFrame(draw);
    } else {
      context.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  draw();
}

function moveRunner(button) {
  const maxX = Math.max(0, window.innerWidth - button.offsetWidth - 60);
  const maxY = Math.max(0, window.innerHeight - button.offsetHeight - 60);
  button.style.position = "fixed";
  button.style.left = `${30 + Math.random() * maxX}px`;
  button.style.top = `${80 + Math.random() * Math.max(0, maxY - 80)}px`;
  showToast("Opcao temporariamente indisponivel por excesso de suspense.");
}

window.addEventListener("hashchange", setPageFromHash);
window.addEventListener("DOMContentLoaded", () => {
  setupGate();
  setPageFromHash();

  $(".menu-toggle").addEventListener("click", () => {
    const nav = $("#main-nav");
    const isOpen = nav.classList.toggle("is-open");
    $(".menu-toggle").setAttribute("aria-expanded", String(isOpen));
  });

  $$("[data-rizz]").forEach((button) => {
    button.addEventListener("click", () => {
      showToast("Charme ativado: Matheus agora esta 37% mais irresistivel.");
      launchConfetti();
    });
  });

  $$("[data-charm]").forEach((button) => {
    button.addEventListener("click", () => updateCharm(button.dataset.charm));
  });

  $$("[data-test]").forEach((button) => {
    button.addEventListener("click", () => updateLab(button.dataset.test));
  });

  $("[data-tickle]").addEventListener("click", () => {
    $("#tickle-output strong").textContent = randomItem(tickleProtocols);
  });

  $$("[data-giggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const text = button.textContent.toLowerCase();
      if (text.includes("pausa")) {
        $("#tickle-output strong").textContent = "Pausa respeitada. Matheus ganha ponto por bom senso.";
      } else {
        $("#tickle-output strong").textContent = `${button.textContent}: cocegas liberadas apenas no modo combinado.`;
      }
    });
  });

  $("[data-random-meme]").addEventListener("click", generateRandomMeme);

  $$("[data-radio]").forEach((button) => {
    button.addEventListener("click", () => {
      $("#radio-output").textContent = radioLines[button.dataset.radio];
    });
  });

  $$("[data-yes]").forEach((button) => {
    button.addEventListener("click", () => {
      $("#yes-output").textContent = "Resposta registrada: Matheus acaba de abrir um sorriso em producao.";
      launchConfetti();
    });
  });

  $(".runner").addEventListener("mouseenter", (event) => moveRunner(event.currentTarget));
  $(".runner").addEventListener("click", (event) => moveRunner(event.currentTarget));
});
