const quizFormHard = document.getElementById("quizForm-Hard");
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
        question: "1. What measurement is a minecraft block in?",
        image: "images/Grass_Measure.png",
        choices: ["Feet", "Yards", "Meters", "Cubic Feet"],
        answer: "Meters"
    },
    {
        question: "2. What is the exact height of Steve?",
        image: "images/Steve_Measure.png",
        choices: ["1.9 m", "1.8 m", "2 m", "1.75 m"],
        answer: "1.8 m"
    },
    {
        question: "3. What is the name of the hidden advancement that unlocks after you apply every effect in the game to yourself?",
        image: "images/Advancement.png",
        choices: ["A Furious Cocktail", "Zombie Doctor", "You Need A Mint", "How Did We Get Here?"],
        answer: "How Did We Get Here?"
    },
    {
        question: "4. How many crafting recipes include iron (Ingots, Nuggets, and Blocks) as a material?",
        image: "images/iron.png",
        choices: ["38", "29", "41", "22"],
        answer: "38"
    },
    {
        question: "5. What is the fastest time to beat Minecraft RSG?",
        image: "images/clock.png",
        choices: ["7:53", "6:39", "7:15", "6:50"],
        answer: "6:39"
    },
    {
        question: "6. What is the hack that cheaters use to bridge at abnormal speeds?",
        image: "images/hacker.jpg",
        choices: ["Kill Aura", "Scaffolding", "Bee Hopping", "Safe Walk"],
        answer: "Scaffolding"
    },
    {
        question: "7. What is the most popular Minecraft server?",
        image: "images/servers.png",
        choices: ["LifeBoat", "Hoplite", "Hypixel", "LifeSteal"],
        answer: "Hypixel"
    },
    {
        question: "8. What is the strongest pvp method before 1.21?",
        image: "images/strong_weapons.png",
        choices: ["Crystals", "The Mace", "Sword Combos", "Axe Crits"],
        answer: "Crystals"
    },
    {
        question: "9. As of the 1.21 update, how many biomes are there in the Overworld",
        image: "images/biomes.jpg",
        choices: ["34", "54", "41", "49"],
        answer: "54"
    },
    {
        question: "10. How many types of zombies are there?",
        image: "images/zombies.png",
        choices: ["4", "10", "5", "7"],
        answer: "10"
    },
    {
        question: "11. What version was the last major update to the The End?",
        image: "images/versions.jpg",
        choices: ["1.9", "1.8", "1.16", "1.12"],
        answer: "1.9"
    },
    {
        question: "12. How much did Notch sell Minecraft for?",
        image: "images/notch.jpg",
        choices: ["50 Million", "15.5 Billion", "2.5 Billion", "750 Million"],
        answer: "2.5 Billion"
    },
    {
        question: "13. Minecraft build limit is Y = 310?",
        image: "images/build_limit.jpg",
        choices: ["True", "False"],
        answer: "False"
    },
    {
        question: "14. In extreme mace pvp, what is the major tool used to pvp well?",
        image: "images/mace_pvp.jpg",
        choices: ["Wind Charges", "Elytra", "Water Bucket", "Shield"],
        answer: "Elytra"
    },
    {
        question: "15. How far can you go on the X and Z axis in the Overworld?",
        image: "images/world.jpg",
        choices: ["30 Million", "100 Thousand", "1 Million", "500 Thousand"],
        answer: "30 Million"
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

quizFormHard.addEventListener("submit", function(event) {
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
        quizFormHard.hidden = true;
        finalResults.hidden = false;

        result.textContent =
            `You scored ${score} out of ${questions.length}!`;
    }
});

restartButton.addEventListener("click", function() {
    currentQuestion = 0;
    score = 0;

    quizFormHard.hidden = false;
    finalResults.hidden = true;

    displayQuestion();
});

displayQuestion();