const questionCategory = document.querySelector(".question-category");
const questionText = document.querySelector(".question-text");
const optionsList = document.querySelector(".options-list");
const extraNoteEl = document.querySelector(".extra-note");
const nextBtn = document.querySelector(".next-btn");

let currentIndex = 0;

function renderQuestion(question) {
  answered = false;
  questionCategory.textContent = question.category || "";
  questionText.textContent = question.question;
  optionsList.innerHTML = "";
  extraNoteEl.textContent = "";

  question.options.forEach((option) => {
    const li = document.createElement("li");
    const button = document.createElement("button");
    const small = document.createElement("small");

    button.textContent = option;
    button.classList.add("option-btn");
    small.classList.add("option-explanation");

    li.appendChild(button);
    li.appendChild(small);
    optionsList.appendChild(li);
  });
}
let answered = false;

optionsList.addEventListener("click", (e) => {
  if (e.target.tagName !== "BUTTON") return;
  if (answered) return;

  answered = true;

  const clickedButton = e.target;
  const clickedLi = clickedButton.parentElement;
  const clickedIndex = [...optionsList.children].indexOf(clickedLi);
  const currentQuestion = questions[currentIndex];

  [...optionsList.children].forEach((li, index) => {
    const button = li.querySelector("button");
    const small = li.querySelector("small");

    button.classList.remove("correct", "incorrect");
    small.textContent = currentQuestion.optionExplanations[index];

    if (index === currentQuestion.correctIndex) {
      button.classList.add("correct");
    } else if (index === clickedIndex) {
      button.classList.add("incorrect");
    }
  });

  extraNoteEl.textContent = currentQuestion.extraNote || "";
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % questions.length;
  renderQuestion(questions[currentIndex]);
});

renderQuestion(questions[currentIndex]);
