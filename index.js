const formCard = document.querySelector(".card");
const cardQuestions = document.querySelector(".cardQuestions");

const questions = [
    {question: "What does console.log() do?", answer: "It prints messages to the console."},

    {question: "How do you write a single-line comment in JavaScript?", answer: "Use // before the comment."},

    {question: "What is the result of 2 + '2'?", answer: "The result is '22' (number turns in to string)."},

    {question: "Which keyword is used to declare a variable?", answer: "var, let, or const."},

    {question: "How do you show an alert popup in JavaScript?", answer: "Use alert('message');"}
]

let currentCard = 0;

formCard.addEventListener("submit", event => {
    event.preventDefault();
    formCard.innerHTML = "";
    showQuestion();
});

function showQuestion() {
    const q = questions[currentCard];

    const questionHeader = document.createElement("h6");
    questionHeader.textContent = `${currentCard + 1} / ${questions.length}`;
    questionHeader.classList.add("questionHeader");
    formCard.appendChild(questionHeader);

    const questionText = document.createElement("p");
    questionText.textContent = q.question;
    questionText.classList.add("cardQuestions");
    formCard.appendChild(questionText);

    const showAnswerButton = document.createElement("button");
    showAnswerButton.type = "button";
    showAnswerButton.textContent = "Show Answer";
    showAnswerButton.classList.add("showBtn");
    formCard.appendChild(showAnswerButton);

    showAnswerButton.addEventListener("click", event => {
        event.preventDefault();
        formCard.innerHTML = "";
        showAnswer(q);
    })
}


 function showAnswer(q) {
    // displaying question object array
    const answerCard = document.createElement("div");
    answerCard.classList.add(".card");
    const answerHeader = document.createElement("h6");
    answerHeader.textContent = "Answer:";
    answerHeader.classList.add("questionHeader");
    answerCard.appendChild(answerHeader);

    const answerText = document.createElement("p");
    answerText.textContent = q.answer;
    answerText.classList.add("cardAnswer");
    answerCard.appendChild(answerText);

    // button container
    const buttonContainer = document.createElement("div");
    buttonContainer.classList.add("navigation");
    answerCard.appendChild(buttonContainer);

    // previous button

    const previousButton  = document.createElement("button");
    previousButton.type = "button";
    previousButton.innerHTML = `<i class="bi bi-chevron-bar-left">Previous`;
    previousButton.classList.add("prevBtn");
    buttonContainer.appendChild(previousButton);

    previousButton.addEventListener("click", event => {
        event.preventDefault();
        if(currentCard > 0) {
            currentCard--;
            formCard.innerHTML = "";
            showQuestion();
        }
    });

    buttonContainer.appendChild(previousButton);


    // next button
    const nextButton = document.createElement("button");
    nextButton.type = "button";
    nextButton.innerHTML = `Next <i class="bi bi-chevron-bar-right"></i>`;
    nextButton.classList.add("nextBtn");
    buttonContainer.appendChild(nextButton);

    nextButton.addEventListener("click", event => {
        event.preventDefault();
        if(currentCard < questions.length -1){
            currentCard++;
            formCard.innerHTML = "";
            showQuestion();
        }

        else if (currentCard === questions.length -1) {
            formCard.innerHTML = "";
            const endMessage = document.createElement("p");
            endMessage.textContent = "You've reached the end of the flashcards!";
            endMessage.classList.add("endMessage");
            formCard.appendChild(endMessage);
        }
    })

    formCard.appendChild(answerCard);


}
 