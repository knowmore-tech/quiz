// script.js

const questions = [
    {
        question: "What has keys but can't open locks?",
        options: ["Piano", "Map", "Computer", "Locksmith"],
        correctIndex: 0,
        explanation: "A piano has keys but cannot open locks."
    },
    {
        question: "I speak without a mouth and hear without ears. I have no body, but I come alive with the wind. What am I?",
        options: ["Echo", "Shadow", "Whisper", "Thought"],
        correctIndex: 0,
        explanation: "An echo is a sound that reflects off surfaces."
    },
    {
        question: "What can travel around the world while staying in a corner?",
        options: ["Stamp", "Letter", "Map", "Globe"],
        correctIndex: 0,
        explanation: "A stamp stays in the corner of an envelope while traveling."
    },
    {
        question: "What gets wetter as it dries?",
        options: ["Towel", "Sponge", "Water", "Rain"],
        correctIndex: 0,
        explanation: "A towel gets wet as it dries something else."
    },
    {
        question: "I have branches, but no fruit, trunk, or leaves. What am I?",
        options: ["Bank", "Tree", "Library", "Road"],
        correctIndex: 0,
        explanation: "A bank has branches but is not a tree."
    }
];

let currentQuestionIndex = 0;
let score = 0;

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const scoreScreen = document.getElementById('score-screen');
const questionElement = document.getElementById('question');
const optionsElement = document.getElementById('options');
const scoreElement = document.getElementById('score');
const nextButton = document.getElementById('next-button');

document.getElementById('start-button').addEventListener('click', startQuiz);
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
});

function startQuiz() {
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    currentQuestionIndex = 0;
    score = 0;
    showQuestion();
}

function showQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    questionElement.innerText = currentQuestion.question;
    optionsElement.innerHTML = '';
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('option-button');
        button.addEventListener('click', () => selectOption(index));
        optionsElement.appendChild(button);
    });
}

function selectOption(selectedIndex) {
    const currentQuestion = questions[currentQuestionIndex];
    if (selectedIndex === currentQuestion.correctIndex) {
        score++;
        alert("Correct!");
    } else {
        alert("Wrong! " + currentQuestion.explanation);
    }
    nextButton.classList.remove('hidden');
}

function showScore() {
    quizScreen.classList.add('hidden');
    scoreScreen.classList.remove('hidden');
    scoreElement.innerText = `Your score: ${score} out of ${questions.length}`;
}

document.getElementById('retry-button').addEventListener('click', () => {
    scoreScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
});