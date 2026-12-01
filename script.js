"use strict";

// --------------------------------------------------
// 1. QUIZ DATA
// --------------------------------------------------

/*
 * Each question contains:
 * - standard: The category or learning standard.
 * - question: The actual question text.
 * - options: An array containing possible answers.
 * - answer: The index of the correct answer.
 */

const questions = [
    {
        standard: "Standard 1 - JavaScript Basics",
        question: "Which keyword is used to declare a constant in JavaScript?",
        options: ["var", "let", "const", "static"],
        answer: 2
    },
    {
        standard: "Standard 1 - JavaScript Basics",
        question: "What is the output of typeof 'Hello'?",
        options: ["string", "text", "character", "object"],
        answer: 0
    },
    {
        standard: "Standard 2 - Variables",
        question: "Which of the following is a valid JavaScript variable name?",
        options: [
            "2variable",
            "my-variable",
            "myVariable",
            "my variable"
        ],
        answer: 2
    },
    {
        standard: "Standard 2 - Variables",
        question: "Which operator is used to compare both value and type?",
        options: ["=", "==", "===", "!="],
        answer: 2
    },
    {
        standard: "Standard 3 - Functions",
        question: "Which keyword is used to define a function?",
        options: ["function", "method", "define", "func"],
        answer: 0
    },
    {
        standard: "Standard 3 - Functions",
        question: "What does a function return if no return statement is provided?",
        options: ["null", "0", "false", "undefined"],
        answer: 3
    }
];


// --------------------------------------------------
// 2. QUIZ STATE
// --------------------------------------------------

// these variables keep track of the user's progress.
let currentQuestionIndex = 0;

// Stores the user's selected answer for each question.
// The array index corresponds to the question index.
const userAnswers = new Array(questions.length).fill(null);


// --------------------------------------------------
// 3. DOM REFERENCES
// --------------------------------------------------

const qPanel = document.getElementById("qPanel");
const card = document.getElementById("card");

const qStd = document.getElementById("qStd");
const qText = document.getElementById("qText");
const optionsContainer = document.getElementById("options");


// --------------------------------------------------
// 4. QUESTION RENDERING
// --------------------------------------------------

function displayQuestion(index) {

    // Retrieve the question object.
    const question = questions[index];

    // Update the standard/category and question text.
    qStd.textContent = question.standard;
    qText.textContent = question.question;

    // Remove options belonging to the previous question.
    optionsContainer.replaceChildren();

    // Generate an answer button for each option.
    question.options.forEach((option, optionIndex) => {

        const button = document.createElement("button");
        button.textContent = option;
        button.type = "button";
        button.classList.add("answer-option");

        // Restore the user's previous selection, if applicable.
        if (userAnswers[index] === optionIndex) {
            button.classList.add("selected");
        }

        // Handle answer selection.
        button.addEventListener("click", () => {
            selectAnswer(index, optionIndex);
        });

        optionsContainer.appendChild(button);
    });

    // Update the navigation controls.
    updateNavigation();

}


// --------------------------------------------------
// 5. ANSWER SELECTION
// --------------------------------------------------

function selectAnswer(questionIndex, answerIndex) {

    // Save the answer.
    userAnswers[questionIndex] = answerIndex;

    // Update the appearance of the answer buttons.
    const buttons = optionsContainer.querySelectorAll("button");

    buttons.forEach((button, index) => {
        button.classList.toggle("selected", index === answerIndex);
    });

}


// --------------------------------------------------
// 6. NAVIGATION CONTROLS
// --------------------------------------------------

// Create navigation container.
const navigation = document.createElement("div");
navigation.id = "quizNavigation";

// Create Previous button.
const previousButton = document.createElement("button");

previousButton.textContent = "Previous";
previousButton.type = "button";
previousButton.addEventListener("click", previousQuestion);

// Create Next button.
const nextButton = document.createElement("button");

nextButton.textContent = "Next";
nextButton.type = "button";
nextButton.addEventListener("click", nextQuestion);

// Add buttons to navigation container.
navigation.append(previousButton, nextButton);

// Add navigation to the existing card.
card.appendChild(navigation);


function nextQuestion() {

    // Prevent moving forward without selecting an answer.
    if (userAnswers[currentQuestionIndex] === null) {
        alert("Please select an answer before continuing.");
        return;
    }

    // Check whether this is the last question.
    if (currentQuestionIndex < questions.length - 1) {

        currentQuestionIndex++;

        displayQuestion(currentQuestionIndex);

    } else {

        // All questions have been completed.
        finishQuiz();

    }

}


function previousQuestion() {

    if (currentQuestionIndex > 0) {

        currentQuestionIndex--;

        displayQuestion(currentQuestionIndex);

    }

}


function updateNavigation() {

    // Disable Previous on the first question.
    previousButton.disabled = currentQuestionIndex === 0;

    // Change Next to Finish on the last question.
    if (currentQuestionIndex === questions.length - 1) {
        nextButton.textContent = "Finish";
    } else {
        nextButton.textContent = "Next";
    }

}


// --------------------------------------------------
// 7. QUIZ COMPLETION
// --------------------------------------------------

function finishQuiz() {

    let score = 0;

    // Calculate the user's score.
    questions.forEach((question, index) => {

        if (userAnswers[index] === question.answer) {
            score++;
        }

    });

    // Calculate percentage.
    const percentage = Math.round(
        (score / questions.length) * 100
    );

    // Clear the existing question content.
    card.replaceChildren();

    // Create completion heading.
    const heading = document.createElement("h2");
    heading.textContent = "Exam Completed!";

    // Create score display.
    const scoreDisplay = document.createElement("p");
    scoreDisplay.textContent =
        `You scored ${score} out of ${questions.length}.`;

    // Create percentage display.
    const percentageDisplay = document.createElement("p");
    percentageDisplay.textContent =
        `Your final percentage is ${percentage}%.`;

    // Create restart button.
    const restartButton = document.createElement("button");
    restartButton.textContent = "Restart Exam";
    restartButton.type = "button";

    restartButton.addEventListener("click", restartQuiz);

    // Add completion elements to the card.
    card.append(
        heading,
        scoreDisplay,
        percentageDisplay,
        restartButton
    );

}


// --------------------------------------------------
// 8. RESTART FUNCTIONALITY
// --------------------------------------------------

function restartQuiz() {

    currentQuestionIndex = 0;

    // Clear all previously selected answers.
    userAnswers.fill(null);

    // Restore the original question layout.
    card.replaceChildren(qStd, qText, optionsContainer, navigation);

    // Display the first question.
    displayQuestion(currentQuestionIndex);

}


// --------------------------------------------------
// 9. INITIALIZE QUIZ
// --------------------------------------------------

if (questions.length > 0) {

    displayQuestion(currentQuestionIndex);

} else {

    qText.textContent = "No questions are currently available.";

}
