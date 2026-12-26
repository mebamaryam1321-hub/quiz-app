// 1. DATA: each question is an object. "correct" is the index (starts at 0).
const questions = [
  { text: "What does HTML stand for?",
    answers: ["HyperText Markup Language", "High Tech Modern Language", "Home Tool Markup Language"],
    correct: 0 },
  { text: "Which CSS property changes text color?",
    answers: ["font-color", "color", "text-style"],
    correct: 1 },
  { text: "Which keyword declares a variable that cannot be reassigned?",
    answers: ["let", "var", "const"],
    correct: 2 },
  { text: "Which HTML tag creates a link?",
    answers: ["<link>", "<a>", "<href>"],
    correct: 1 },
  { text: "Which method selects an element by its id?",
    answers: ["getElementById()", "querySelectorAll()", "createElement()"],
    correct: 0 }
];

const TIME_LIMIT = 15;

// 2. ELEMENTS: a short helper so we don't repeat document.getElementById
const $ = (id) => document.getElementById(id);

// 3. STATE: values that change while playing
let current = 0;
let score = 0;
let timeLeft = TIME_LIMIT;
let timerId = null;

// localStorage keeps the best score after the page is closed
let best = Number(localStorage.getItem("quizBest")) || 0;
$("best-score").textContent = best;

// 4. FUNCTIONS
function showScreen(id) {
  ["start-screen", "question-screen", "result-screen"].forEach((screen) => {
    $(screen).classList.toggle("hidden", screen !== id);
  });
}

function startQuiz() {
  current = 0;
  score = 0;
  showScreen("question-screen");
  showQuestion();
}

function showQuestion() {
  const q = questions[current];

  $("counter").textContent = `Question ${current + 1} of ${questions.length}`;
  $("progress-bar").style.width = `${(current / questions.length) * 100}%`;
  $("question").textContent = q.text;
  $("feedback").textContent = "";
  $("next-btn").classList.add("hidden");
  $("answers").innerHTML = ""; // remove the old buttons

  q.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.textContent = answer; // textContent shows "<a>" as text
    button.addEventListener("click", () => checkAnswer(index));
    $("answers").appendChild(button);
  });

  startTimer();
}

function startTimer() {
  clearInterval(timerId);
  timeLeft = TIME_LIMIT;
  $("timer").textContent = `${timeLeft}s left`;

  timerId = setInterval(() => {
    timeLeft--;
    $("timer").textContent = `${timeLeft}s left`;
    if (timeLeft === 0) checkAnswer(null); // null means no answer
  }, 1000);
}

function checkAnswer(chosen) {
  clearInterval(timerId);
  const q = questions[current];

  document.querySelectorAll(".answer").forEach((button, index) => {
    button.disabled = true; // only one try
    if (index === q.correct) button.classList.add("correct");
    else if (index === chosen) button.classList.add("wrong");
  });

  if (chosen === q.correct) {
    score++;
    $("feedback").textContent = "Correct!";
  } else if (chosen === null) {
    $("feedback").textContent = "Time is up. The right answer is highlighted.";
  } else {
    $("feedback").textContent = "Not quite. The right answer is highlighted.";
  }

  const isLast = current === questions.length - 1;
  $("next-btn").textContent = isLast ? "See result" : "Next question";
  $("next-btn").classList.remove("hidden");
}

function nextQuestion() {
  current++;
  if (current < questions.length) showQuestion();
  else showResult();
}

function showResult() {
  showScreen("result-screen");
  $("final-score").textContent = `You scored ${score} out of ${questions.length}.`;

  const percent = (score / questions.length) * 100;
  if (percent === 100) $("message").textContent = "Perfect score!";
  else if (percent >= 60) $("message").textContent = "Good work. Try for full marks.";
  else $("message").textContent = "Keep practicing and play again.";

  if (score > best) {
    best = score;
    localStorage.setItem("quizBest", best);
    $("best-score").textContent = best;
  }
}

// 5. EVENTS: connect buttons to functions
$("start-btn").addEventListener("click", startQuiz);
$("next-btn").addEventListener("click", nextQuestion);
$("restart-btn").addEventListener("click", startQuiz);