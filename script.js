const questions = [
  {
    question: "What type of language is JavaScript?",
    answers: [
      { text: "Markup language", correct: false },
      { text: "Styling language", correct: false },
      { text: "Programming language", correct: true },
      { text: "Database language", correct: false },
    ],
  },
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "Hyper Text Makeup Language", correct: false },
      { text: "Hyper Text Markup Language", correct: true },
      { text: "High Text Markup Language", correct: false },
      { text: "Hyper Tool Markup Language", correct: false },
    ],
  },
  {
    question: "What is CSS mainly used for?",
    answers: [
      { text: "Writing logic", correct: false },
      { text: "Creating Database", correct: false },
      { text: "Styling and Layout", correct: true },
      { text: "Running Servers", correct: false },
    ],
  },
  {
    question: "Which keyword is used to declare a variable in JavaScript?",
    answers: [
      { text: "Var", correct: false },
      { text: "let", correct: false },
      { text: "const", correct: false },
      { text: "All of these", correct: true },
    ],
  },
];
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-button");

let currentQuestionIndex = 0;
let score = 0;
function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  showQuestion();
}
function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + "." + currentQuestion.question;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerButtons.appendChild(button);
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener("click", selectAnswer);
  });
}
function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}
function selectAnswer(e) {
  const selectBtn = e.target;
  const isCorrect = selectBtn.dataset.correct === "true";
  if (isCorrect) {
    selectBtn.classList.add("correct");
    score++

  } else {
    selectBtn.classList.add("incorrect");
  }
  Array.from(answerButtons.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });
  nextButton.style.display = "block";
}

  function showScore(){
     resetState()
     questionElement.innerHTML = `You score ${score} out of ${questions.length}!`;
     nextButton.innerHTML = "Play Again"
     nextButton.style.display = "block";
  }



function handleNextQuestion(){
  currentQuestionIndex++
  if(currentQuestionIndex < questions.length){
showQuestion()
  }
  else{
      showScore()
  }
}


 nextButton.addEventListener("click",()=>{
  if(currentQuestionIndex < questions.length){
    handleNextQuestion()

  }else{
    startQuiz()
  }
 })

startQuiz();
