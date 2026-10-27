
const quizFormEasy = document.getElementById("quizForm-Easy");
const result = document.getElementById("result");

// Correct answers
const answers = {
    q1: "One stick + Two diamonds",
    q2: "64",
    q3: "The Ender Dragon",
    q4: "Netherite",
    q5: "True"
};

// Check answers when the form is submitted
quizFormEasy.addEventListener("submit", function(event) {
    event.preventDefault();

    let score = 0;
    const totalQuestions = Object.keys(answers).length;

    // Check each question
    for (const question in answers) {
        const selectedAnswer = quizFormEasy.querySelector(
            `input[name="${question}"]:checked`
        );

        if (selectedAnswer && selectedAnswer.value === answers[question]) {
            score++;
        }
    }

    // Display the final score
    result.textContent =
        `You scored ${score} out of ${totalQuestions}!`;
});
