const questions = [
  ["What does CPU stand for?", ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing User"], 0],
  ["Which planet is known as the Red Planet?", ["Venus", "Mars", "Jupiter", "Saturn"], 1],
  ["Which symbol starts a comment in Python?", ["//", "<!--", "#", "**"], 2],
  ["What is the capital of India?", ["Mumbai", "Kolkata", "Chennai", "New Delhi"], 3],
  ["Which of these is an input device?", ["Monitor", "Keyboard", "Printer", "Speaker"], 1],
  ["Which number system do computers use internally?", ["Binary", "Decimal", "Octal", "Roman"], 0],
  ["Which is the largest ocean on Earth?", ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"], 2],
  ["What does RAM stand for?", ["Read Access Memory", "Random Access Memory", "Run All Memory", "Rapid Action Machine"], 1],
  ["Which function displays output in Python?", ["input()", "show()", "echo()", "print()"], 3],
  ["How many bits are there in one byte?", ["4", "16", "8", "32"], 2]
];

const startScreen = document.querySelector("#start-screen");
const quizScreen = document.querySelector("#quiz-screen");
const resultScreen = document.querySelector("#result-screen");
const questionCount = document.querySelector("#question-count");
const scoreCount = document.querySelector("#score-count");
const progressBar = document.querySelector("#progress-bar");
const questionText = document.querySelector("#question-text");
const answers = document.querySelector("#answers");

let currentQuestion = 0;
let score = 0;
let locked = false;

function showScreen(screen) {
  document.querySelectorAll(".screen").forEach((item) => item.classList.remove("active"));
  screen.classList.add("active");
}

function startQuiz() {
  currentQuestion = 0;
  score = 0;
  locked = false;
  showScreen(quizScreen);
  renderQuestion();
}

function renderQuestion() {
  locked = false;
  const [question, options] = questions[currentQuestion];
  questionCount.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  scoreCount.textContent = `Score: ${score}`;
  progressBar.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  questionText.textContent = question;
  answers.innerHTML = "";

  options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.innerHTML = `<span class="answer-letter">${String.fromCharCode(65 + index)}</span><span>${option}</span>`;
    button.addEventListener("click", () => selectAnswer(index, button));
    answers.appendChild(button);
  });
}

function selectAnswer(selectedIndex, selectedButton) {
  if (locked) return;
  locked = true;

  const correctIndex = questions[currentQuestion][2];
  const buttons = [...answers.querySelectorAll(".answer-button")];

  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === correctIndex) button.classList.add("correct");
  });

  if (selectedIndex === correctIndex) {
    score += 1;
  } else {
    selectedButton.classList.add("wrong");
  }

  scoreCount.textContent = `Score: ${score}`;

  window.setTimeout(() => {
    currentQuestion += 1;
    if (currentQuestion < questions.length) {
      renderQuestion();
    } else {
      showResult();
    }
  }, 850);
}

function showResult() {
  const resultIcon = document.querySelector("#result-icon");
  const resultTitle = document.querySelector("#result-title");
  const finalScore = document.querySelector("#final-score");
  const resultMessage = document.querySelector("#result-message");

  finalScore.textContent = score;

  if (score === questions.length) {
    resultIcon.textContent = "🏆";
    resultTitle.textContent = "Outstanding!";
    resultMessage.textContent = "A perfect score. You know your stuff!";
  } else if (score >= 8) {
    resultIcon.textContent = "🌟";
    resultTitle.textContent = "Excellent!";
    resultMessage.textContent = "Great work. You are clearly well prepared.";
  } else if (score >= 5) {
    resultIcon.textContent = "👍";
    resultTitle.textContent = "Good Effort!";
    resultMessage.textContent = "A little more practice will help you improve.";
  } else {
    resultIcon.textContent = "📚";
    resultTitle.textContent = "Keep Learning!";
    resultMessage.textContent = "Practice makes progress. Try the quiz again!";
  }

  showScreen(resultScreen);
}

document.querySelector("#start-button").addEventListener("click", startQuiz);
document.querySelector("#restart-button").addEventListener("click", startQuiz);
