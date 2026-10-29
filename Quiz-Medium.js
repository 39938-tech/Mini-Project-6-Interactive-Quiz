const quizFormMedium = document.getElementById("quizForm-Medium");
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
        question: "1. What dimensions do enderman spawn?",
        image: "images/Enderman.png",
        choices: ["Overworld", "The Nether", "The End", "All of the Above"],
        answer: "All of the Above"
    },
    {
        question: "2. What is the highest level of sharpness?",
        image: "images/Sharpness_Book.png",
        choices: ["4", "7", "5", "6"],
        answer: "5"
    },
    {
        question: "3. How many health points does the Warden have?",
        image: "images/Warden.png",
        choices: ["500", "200", "1000", "300"],
        answer: "500"
    },
    {
        question: "4. Who was the number one Minecraft player until 2022?",
        image: "images/Minecraft_Pros.png",
        choices: ["Dream", "Technoblade", "Clownpierce", "Marlo"],
        answer: "Technoblade"
    },
    {
        question: "5. What is the main ingredient to brew a strength potion?",
        image: "images/Strength.png",
        choices: ["Golden Carrot", "Ghast Tear", "Pufferfish", "Blaze Powder"],
        answer: "Blaze Powder"
    },
    {
        question: "6. What is the strongest weapon?",
        image: "images/Weapons.png",
        choices: ["The Mace", "Netherite Sword", "A Stick", "A Netherite Spear"],
        answer: "A Netherite Spear"
    },
    {
        question: "7. Where is the only place to find the Elytra?",
        image: "images/Elytra.jpg",
        choices: ["A Bastion", "An Ancient City", "End City Ship", "The Trial Chambers"],
        answer: "End City Ship"
    },
    {
        question: "8. When near a Ocean Monument, what effect is given to you?",
        image: "images/Ocean_Monument.jpg",
        choices: ["Strength", "Mining Fatigue", "Water Breathing", "Dolphin's Grace"],
        answer: "Mining Fatigue"
    },
    {
        question: "9. How much hunger points does a steak restore?",
        image: "images/Steak.jpg",
        choices: ["8", "4", "10", "12"],
        answer: "8"
    },
    {
        question: "10. How many main structures can be found in the Nether?",
        image: "images/Nether.jpg",
        choices: ["5", "3", "4", "2"],
        answer: "4"
    },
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

quizFormMedium.addEventListener("submit", function(event) {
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
        quizFormMedium.hidden = true;
        finalResults.hidden = false;

        result.textContent =
            `You scored ${score} out of ${questions.length}!`;
    }
});

restartButton.addEventListener("click", function() {
    currentQuestion = 0;
    score = 0;

    quizFormMedium.hidden = false;
    finalResults.hidden = true;

    displayQuestion();
});

displayQuestion();