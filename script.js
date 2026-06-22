const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const questionNumberEl = document.getElementById("question-number");
const progressFillEl = document.getElementById("progress-fill");
const answeredCountEl = document.getElementById("answered-count");
const navToggleBtn = document.getElementById("nav-toggle-btn");
const navPanelEl = document.getElementById("nav-panel");
const navGridEl = document.getElementById("nav-grid");
const levelBadgeEl = document.getElementById("level-badge");
const typeBadgeEl = document.getElementById("type-badge");
const questionTextEl = document.getElementById("question-text");
const hintBtn = document.getElementById("hint-btn");
const hintBoxEl = document.getElementById("hint-box");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const finishBtn = document.getElementById("finish-btn");
const scoreTextEl = document.getElementById("score-text");
const reviewListEl = document.getElementById("review-list");
const restartBtn = document.getElementById("restart-btn");

const LEVEL_LABELS = {
  dasar: "🟢 Dasar",
  menengah: "🟠 Menengah",
  lanjutan: "🔴 Lanjutan"
};

const TYPE_LABELS = {
  teori: "📖 Teori",
  kuantitatif: "🔢 Kuantitatif"
};

let currentIndex = 0;
let answers = [];

function startQuiz() {
  currentIndex = 0;
  answers = new Array(QUIZ_DATA.length).fill(null);
  quizScreen.classList.remove("hidden");
  resultScreen.classList.add("hidden");
  navPanelEl.classList.add("hidden");
  buildNavGrid();
  renderQuestion();
}

function buildNavGrid() {
  navGridEl.innerHTML = "";
  QUIZ_DATA.forEach((item, index) => {
    const btn = document.createElement("button");
    btn.className = "nav-item";
    btn.textContent = index + 1;
    btn.title = `${item.level} · ${TYPE_LABELS[item.type] || item.type}`;
    btn.addEventListener("click", () => goToQuestion(index));
    navGridEl.appendChild(btn);
  });
}

function refreshNavGrid() {
  Array.from(navGridEl.children).forEach((btn, index) => {
    btn.classList.remove("current", "correct", "wrong", "unanswered");
    const answer = answers[index];
    if (answer) {
      btn.classList.add(answer.isCorrect ? "correct" : "wrong");
    } else {
      btn.classList.add("unanswered");
    }
    if (index === currentIndex) {
      btn.classList.add("current");
    }
  });
  answeredCountEl.textContent = answers.filter(Boolean).length;
}

function goToQuestion(index) {
  currentIndex = index;
  navPanelEl.classList.add("hidden");
  renderQuestion();
}

navToggleBtn.addEventListener("click", () => {
  navPanelEl.classList.toggle("hidden");
  if (!navPanelEl.classList.contains("hidden")) {
    refreshNavGrid();
  }
});

function renderQuestion() {
  const total = QUIZ_DATA.length;
  const item = QUIZ_DATA[currentIndex];
  const existingAnswer = answers[currentIndex];

  questionNumberEl.textContent = `Soal ${currentIndex + 1} / ${total}`;
  const answeredCount = answers.filter(Boolean).length;
  progressFillEl.style.width = `${(answeredCount / total) * 100}%`;
  refreshNavGrid();

  levelBadgeEl.textContent = LEVEL_LABELS[item.level] || item.level;
  typeBadgeEl.textContent = TYPE_LABELS[item.type] || item.type;

  questionTextEl.textContent = item.question;

  hintBoxEl.textContent = item.hint || "";
  if (existingAnswer) {
    hintBoxEl.classList.remove("hidden");
    hintBtn.classList.add("hidden");
  } else {
    hintBoxEl.classList.add("hidden");
    hintBtn.classList.remove("hidden");
    hintBtn.disabled = false;
    hintBtn.textContent = "💡 Tampilkan Hint";
  }

  optionsEl.innerHTML = "";
  item.options.forEach((optionText, index) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.textContent = optionText;

    if (existingAnswer) {
      btn.disabled = true;
      if (index === item.correctIndex) {
        btn.classList.add("correct");
      } else if (index === existingAnswer.selectedIndex) {
        btn.classList.add("incorrect");
      }
    } else {
      btn.addEventListener("click", () => selectAnswer(index));
    }
    optionsEl.appendChild(btn);
  });

  if (existingAnswer) {
    feedbackEl.classList.remove("hidden");
    feedbackEl.innerHTML = `<strong>${existingAnswer.isCorrect ? "✅ Benar!" : "❌ Kurang tepat."}</strong>${item.explanation}`;
  } else {
    feedbackEl.classList.add("hidden");
    feedbackEl.innerHTML = "";
  }

  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === total - 1;
}

hintBtn.addEventListener("click", () => {
  hintBoxEl.classList.remove("hidden");
  hintBtn.disabled = true;
  hintBtn.textContent = "💡 Hint ditampilkan";
});

function selectAnswer(selectedIndex) {
  const item = QUIZ_DATA[currentIndex];
  const isCorrect = selectedIndex === item.correctIndex;
  answers[currentIndex] = { selectedIndex, isCorrect };
  renderQuestion();
}

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
  }
});

nextBtn.addEventListener("click", () => {
  if (currentIndex < QUIZ_DATA.length - 1) {
    currentIndex++;
    renderQuestion();
  }
});

finishBtn.addEventListener("click", showResult);

function showResult() {
  progressFillEl.style.width = `${(answers.filter(Boolean).length / QUIZ_DATA.length) * 100}%`;
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  const total = QUIZ_DATA.length;
  const score = answers.filter((a) => a && a.isCorrect).length;
  const answeredCount = answers.filter(Boolean).length;
  scoreTextEl.textContent = `Skor kamu: ${score} / ${total} (${Math.round((score / total) * 100)}%) — terjawab ${answeredCount}/${total} soal`;

  reviewListEl.innerHTML = "";
  QUIZ_DATA.forEach((item, index) => {
    const userAnswer = answers[index];
    const div = document.createElement("div");
    div.className = "review-item";

    const correctText = item.options[item.correctIndex];

    if (!userAnswer) {
      div.innerHTML = `
        <div class="q">${index + 1}. [${item.level}] ${item.question}</div>
        <div class="answer-line wrong">Belum dijawab</div>
        <div class="answer-line right">Jawaban benar: ${correctText}</div>
        <div class="explanation">${item.explanation}</div>
      `;
      reviewListEl.appendChild(div);
      return;
    }

    const userText = item.options[userAnswer.selectedIndex];
    div.innerHTML = `
      <div class="q">${index + 1}. [${item.level}] ${item.question}</div>
      <div class="answer-line ${userAnswer.isCorrect ? "right" : "wrong"}">
        Jawabanmu: ${userText} ${userAnswer.isCorrect ? "(Benar)" : "(Salah)"}
      </div>
      ${userAnswer.isCorrect ? "" : `<div class="answer-line right">Jawaban benar: ${correctText}</div>`}
      <div class="explanation">${item.explanation}</div>
    `;
    reviewListEl.appendChild(div);
  });
}

restartBtn.addEventListener("click", startQuiz);

startQuiz();
