const questions = [
  {
    question: "What does HTML stand for?",
    choices: [
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
      "Hyperlinks and Text Markup Language",
      "High Text Machine Language"
    ],
    answer: 0
  },
  {
    question: "Which language styles web pages?",
    choices: ["HTML", "CSS", "Python", "Java"],
    answer: 1
  },
  {
    question: "Which is a JavaScript framework?",
    choices: ["React", "Django", "Laravel", "Flask"],
    answer: 0
  }
];

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 10;
let timer;

const questionContainer = document.getElementById("question-container");
const questionText = document.getElementById("question-text");
const choicesList = document.getElementById("choices-list");
const nextBtn = document.getElementById("next-btn");

const resultContainer = document.getElementById("result-container");
const scoreDisplay = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");

const progress = document.getElementById("progress");
const timerDisplay = document.getElementById("timer");

function startQuiz() {
  questionContainer.classList.remove("hidden");
  showQuestion();
}

function startTimer() {

  clearInterval(timer);

  timeLeft = 10;

  timerDisplay.innerText = "Time: " + timeLeft;

  timer = setInterval(() => {

    timeLeft--;

    timerDisplay.innerText = "Time: " + timeLeft;

    if(timeLeft === 0){
      clearInterval(timer);
      nextBtn.classList.remove("hidden");
    }

  },1000);
}

function updateProgress(){

  const percent = (currentQuestionIndex / questions.length) * 100;

  progress.style.width = percent + "%";

}

function showQuestion() {

  updateProgress();

  startTimer();

  const currentQuestion = questions[currentQuestionIndex];

  questionText.innerText = currentQuestion.question;

  questionText.classList.add("fade");

  choicesList.innerHTML = "";

  currentQuestion.choices.forEach((choice, index) => {

    const li = document.createElement("li");

    li.innerText = choice;

    li.classList.add("fade");

    li.addEventListener("click", () => selectAnswer(index));

    choicesList.appendChild(li);

  });

  nextBtn.classList.add("hidden");

}

function selectAnswer(index) {

  clearInterval(timer);

  const correct = questions[currentQuestionIndex].answer;

  const options = choicesList.children;

  for (let i = 0; i < options.length; i++) {

    options[i].style.pointerEvents = "none";

    if (i === correct) {
      options[i].classList.add("correct");
    }

    if (i === index && i !== correct) {
      options[i].classList.add("wrong");
    }

  }

  if (index === correct) {
    score++;
  }

  nextBtn.classList.remove("hidden");

}

nextBtn.addEventListener("click", () => {

  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {

    showQuestion();

  } else {

    showResult();

  }

});

function showResult() {

  clearInterval(timer);

  progress.style.width = "100%";

  questionContainer.classList.add("hidden");
  resultContainer.classList.remove("hidden");

  const percent = Math.round((score / questions.length) * 100);

  scoreDisplay.innerText = `${score} / ${questions.length} (${percent}%)`;

}

restartBtn.addEventListener("click", () => {

  currentQuestionIndex = 0;
  score = 0;

  resultContainer.classList.add("hidden");
  questionContainer.classList.remove("hidden");

  showQuestion();

});

startQuiz();