// 1. The questions. "correct" is the position of the right answer (starts at 0)
const questions = [
    { text: "Which language styles a web page?", answers: ["HTML", "CSS", "JavaScript", "C++"], correct: 1 },
    { text: "Which tag makes the biggest heading?", answers: ["<h6>", "<head>", "<h1>", "<title>"], correct: 2 },
    { text: "Which keyword creates a value that can't be reassigned?", answers: ["const", "let", "var", "function"], correct: 0 }
];

// 2. Things we need to remember
const card = document.getElementById("start-screen");
const startBtn = document.getElementById("start-btn");
let current = 0;
let score = 0;
let best = Number(localStorage.getItem("best")) || 0;
document.getElementById("score").textContent = "Best score: " + best;

// 3. Helper: create an element and put it in the card
function add(tag, text) {
    const element = document.createElement(tag);
    element.textContent = text;
    card.appendChild(element);
    return element;
}

// 4. Start (or restart) the quiz
function startQuiz() {
    current = 0;
    score = 0;
    showQuestion();
}

// 5. Show one question with its answer buttons
function showQuestion() {
    card.innerHTML = "";
    const q = questions[current];
    add("p", "Question " + (current + 1) + " of " + questions.length);
    add("h2", q.text);

    q.answers.forEach(function (answer, index) {
        const button = add("button", answer);
        button.className = "answer";
        button.addEventListener("click", function () {
            checkAnswer(index);
        });
    });
}

// 6. Color the answers and count the score
function checkAnswer(chosen) {
    const correct = questions[current].correct;
    const buttons = card.querySelectorAll(".answer");

    buttons.forEach(function (button) {
        button.disabled = true;
    });

    buttons[correct].style.backgroundColor = "#6ee7b7";
    if (chosen === correct) {
        score++;
    } else {
        buttons[chosen].style.backgroundColor = "#fda4af";
    }

    add("button", "Next").addEventListener("click", nextQuestion);
}

// 7. Go to the next question, or finish
function nextQuestion() {
    current++;
    if (current < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

// 8. Show the final score and save the best one
function showResult() {
    if (score > best) {
        best = score;
        localStorage.setItem("best", best);
    }
    card.innerHTML = "";
    add("h2", "You scored " + score + " out of " + questions.length);
    add("p", "Best score: " + best);
    add("button", "Try again").addEventListener("click", startQuiz);
}

startBtn.addEventListener("click", startQuiz);