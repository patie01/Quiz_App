const questions = [
{
    question: "What does HTML stand for?",
    answers: [
        { text: "Hyper Text Markup Language", correct: true },
        { text: "Home Tool Markup Language", correct: false },
        { text: "Hyperlinks Text Markup Language", correct: false },
        { text: "Hyper Transfer Markup Language", correct: false }
    ]
},
{
    question: "Which language is used for styling web pages?",
    answers: [
        { text: "HTML", correct: false },
        { text: "CSS", correct: true },
        { text: "Python", correct: false },
        { text: "Java", correct: false }
    ]
},
{
    question: "Which language makes websites interactive?",
    answers: [
        { text: "CSS", correct: false },
        { text: "HTML", correct: false },
        { text: "JavaScript", correct: true },
        { text: "SQL", correct: false }
    ]
}
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answers");
const nextButton = document.getElementById("next-btn");

const quiz = document.getElementById("quiz");
const result = document.getElementById("result");
const scoreElement = document.getElementById("score");
const restartButton = document.getElementById("restart-btn");

let currentQuestionIndex = 0;
let score = 0;

function showQuestion() {

    answerButtons.innerHTML = "";
nextButton.style.display = "none";

    let currentQuestion = questions[currentQuestionIndex];

    questionElement.innerText = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {

        const button = document.createElement("button");

        button.innerText = answer.text;
        button.classList.add("btn");

        button.addEventListener("click", () => {

    const buttons = document.querySelectorAll(".btn");

    buttons.forEach(btn => {
        btn.disabled = true;
    });

    if(answer.correct){
        button.classList.add("correct");
        score++;
    } else {
        button.classList.add("wrong");

        currentQuestion.answers.forEach((ans, index) => {
            if(ans.correct){
                buttons[index].classList.add("correct");
            }
        });
    }

    nextButton.style.display = "block";
});

        answerButtons.appendChild(button);
    });
}

nextButton.addEventListener("click", () => {

    currentQuestionIndex++;

    if(currentQuestionIndex < questions.length){
        showQuestion();
    } else {
        showResult();
    }
});

function showResult(){

    quiz.classList.add("hide");
    result.classList.remove("hide");

    scoreElement.innerText =
        score + " / " + questions.length;
}

restartButton.addEventListener("click", () => {

    currentQuestionIndex = 0;
    score = 0;

    result.classList.add("hide");
    quiz.classList.remove("hide");

    showQuestion();
});

showQuestion();