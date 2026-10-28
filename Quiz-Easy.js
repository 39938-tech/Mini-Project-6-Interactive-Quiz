const quizFormEasy = document.getElementById("quizForm-Easy");
const questionText = document.getElementById("questionText");
const answerChoices = document.getElementById("answerChoices");
const feedback = document.getElementById("feedback");

const submitButton = document.getElementById("submitButton");
const nextButton = document.getElementById("nextButton");

const finalResults = document.getElementById("finalResults");
const result = document.getElementById("result");
const restartButton = document.getElementById("restartButton");

const questions = [
    {
        question: "1. How do you craft a diamond sword?",
        image: "images/Diamond_Sword.png",
        choices: ["Two sticks + Two diamonds", "One stick + One diamond", "One stick + Two diamonds", "Two sticks + One diamond"],
        answer: "One stick + Two diamonds"
    },
    {
        question: "2. What is a normal Minecraft stack size?",
        image: "images/Grass_Block.png",
        choices: ["64", "16", "32", "48"],
        answer: "64"
    },
    {
        question: "3. What is the final boss of Minecraft?",
        image: "images/Minecraft_Bosses.png",
        choices: ["The Elder Guardian", "The Wither", "The Warden", "The Ender Dragon"],
        answer: "The Ender Dragon"
    },
    {
        question: "4. What is the strongest material in Minecraft?",
        image: "images/Minecraft_Ores.png",
        choices: ["Gold", "Netherite", "Diamond", "Iron"],
        answer: "Netherite"
    },
    {
        question: "5. Minecraft is the most sold game in the world.",
        image: "images/Minecraft_Home.jpg",
        choices: ["True", "False"],
        answer: "True"
    }
];

let currentQuestion = 0;
let score = 0;

function displayQuestion() {
    const question = questions[currentQuestion];

    questionText.textContent = question.question;
    answerChoices.innerHTML = "";

    let questionImage = document.getElementById("questionImage");

    if (!questionImage) {
        questionImage = document.createElement("img");
        questionImage.id = "questionImage";
        questionImage.className = "question-image";

        questionText.insertAdjacentElement("afterend", questionImage);
    }

    if (question.image) {
        questionImage.src = question.image;
        questionImage.alt = "Image related to the current question";
        questionImage.hidden = false;
    } else {
        questionImage.hidden = true;
    }


    question.choices.forEach(function(choice, index) {
        const label = document.createElement("label");
        const radio = document.createElement("input");

        radio.type = "radio";
        radio.name = "answer";
        radio.value = choice;
        radio.id = `answer${index}`;

        label.htmlFor = radio.id;
        label.appendChild(radio);
        label.appendChild(document.createTextNode(" " + choice));

        answerChoices.appendChild(label);
    });

    feedback.textContent = "";
    feedback.className = "";

    submitButton.hidden = false;
    submitButton.disabled = false;
    nextButton.hidden = true;
}

quizFormEasy.addEventListener("submit", function(event) {
    event.preventDefault();

    const selectedAnswer = answerChoices.querySelector(
        'input[name="answer"]:checked'
    );

    if (!selectedAnswer) {
        feedback.textContent = "Please select an answer first.";
        feedback.className = "incorrect";
        return;
    }

    const correctAnswer = questions[currentQuestion].answer;

    if (selectedAnswer.value === correctAnswer) {
        score++;

        feedback.textContent = "Correct! Great job!";
        feedback.className = "correct";
    } else {
        feedback.textContent =
            `Incorrect! The correct answer is: ${correctAnswer}`;
        feedback.className = "incorrect";
    }

    const radioButtons = answerChoices.querySelectorAll(
        'input[name="answer"]'
    );

    radioButtons.forEach(function(radio) {
        radio.disabled = true;
    });

    submitButton.hidden = true;
    nextButton.hidden = false;

    if (currentQuestion === questions.length - 1) {
        nextButton.textContent = "View Final Score";
    } else {
        nextButton.textContent = "Next Question";
    }
});

nextButton.addEventListener("click", function() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        displayQuestion();
    } else {
        quizFormEasy.hidden = true;
        finalResults.hidden = false;

        result.textContent =
            `You scored ${score} out of ${questions.length}!`;
    }
});

restartButton.addEventListener("click", function() {
    currentQuestion = 0;
    score = 0;

    quizFormEasy.hidden = false;
    finalResults.hidden = true;

    displayQuestion();
});

displayQuestion();