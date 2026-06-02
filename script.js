let currentLevel = 0;
let xp = 0;
let lives = 5;

const questionText = document.getElementById("questionText");
const inputArea = document.getElementById("inputArea");
const feedback = document.getElementById("feedback");
const xpText = document.getElementById("xp");
const lifeBox = document.getElementById("lifeBox");
const levelText = document.getElementById("levelText");
const finishScreen = document.getElementById("finishScreen");

const triangleShape = document.getElementById("triangleShape");
const circleShape = document.getElementById("circleShape");
const rectangleShape = document.getElementById("rectangleShape");
const pentagonShape = document.getElementById("pentagonShape");
const quadShape = document.getElementById("quadShape");

const triangleLeft = document.getElementById("triangleLeft");
const triangleBottom = document.getElementById("triangleBottom");
const triangleHyp = document.getElementById("triangleHyp");

const circleRadius = document.getElementById("circleRadius");

const dots = document.getElementById("dots");

function createDots() {
  dots.innerHTML = "";

  levels.forEach((_, index) => {
    const dot = document.createElement("div");
    dot.classList.add("dot");

    if (index === currentLevel) {
      dot.classList.add("active");
    }

    dots.appendChild(dot);
  });
}

function hideAllShapes() {
  triangleShape.style.display = "none";
  circleShape.style.display = "none";

  if (rectangleShape) rectangleShape.style.display = "none";
  if (pentagonShape) pentagonShape.style.display = "none";
  if (quadShape) quadShape.style.display = "none";
}

function loadLevel() {
  if (currentLevel >= levels.length) {
    document.querySelector(".game-card").style.display = "none";
    document.querySelector(".progress-wrapper").style.display = "none";
    finishScreen.classList.remove("hidden");
    return;
  }

  const level = levels[currentLevel];

  feedback.innerHTML = "";
  inputArea.innerHTML = "";

  hideAllShapes();

  questionText.innerHTML = level.question;

  levelText.innerHTML = `關卡 ${currentLevel + 1} / ${levels.length}`;

  // 題目輸入框
  level.inputs.forEach((item, i) => {
    const wrap = document.createElement("div");
    wrap.classList.add("input-wrap");

    wrap.innerHTML = `
      <label>${item.label}</label>
      <input type="text" id="answer-${i}" />
    `;

    inputArea.appendChild(wrap);
  });

  // 題型圖形切換
  switch (level.type) {
    case "triangle":
      triangleShape.style.display = "block";
      triangleLeft.innerHTML = level.triangle.left;
      triangleBottom.innerHTML = level.triangle.bottom;
      triangleHyp.innerHTML = level.triangle.hyp;
      break;

    case "circle":
      circleShape.style.display = "block";
      circleRadius.innerHTML = `r = ${level.circle.radius}`;
      break;

    default:
      break;
  }

  createDots();
  updateXP();
  updateLives();
}

function normalizeText(text) {
  return text
    .trim()
    .replace(/\s/g, "")
    .replace(/²/g, "^2")
    .toLowerCase();
}

function checkAnswers() {
  const level = levels[currentLevel];
  let correct = true;

  const userAnswers = [];

  for (let i = 0; i < level.inputs.length; i++) {
    const value = document.getElementById(`answer-${i}`).value;
    userAnswers.push(normalizeText(value));
  }

  for (let i = 0; i < level.inputs.length; i++) {
    const validAnswers = level.inputs[i].answers.map(a =>
      normalizeText(a)
    );

    if (!validAnswers.includes(userAnswers[i])) {
      correct = false;
    }
  }

  if (correct) {
    xp += level.xp;

    feedback.innerHTML = "✅ 答對了！";
    feedback.style.color = "green";

    currentLevel++;

    setTimeout(() => {
      loadLevel();
    }, 900);

  } else {
    lives--;

    feedback.innerHTML = "❌ 再試一次";
    feedback.style.color = "red";

    updateLives();

    if (lives <= 0) {
      feedback.innerHTML = "💀 生命值歸零，重新開始";

      setTimeout(() => {
        restartGame();
      }, 1200);
    }
  }
}

function updateXP() {
  xpText.innerHTML = xp;
}

function updateLives() {
  let hearts = "";

  for (let i = 0; i < lives; i++) {
    hearts += "❤️";
  }

  lifeBox.innerHTML = hearts;
}

function restartGame() {
  currentLevel = 0;
  xp = 0;
  lives = 5;

  loadLevel();
}

loadLevel();

/* =========================
   PWA
========================= */
if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("service-worker.js")
    .catch(err => console.log(err));
}