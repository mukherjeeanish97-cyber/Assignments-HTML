// Lab 4 - Prompt Quizzer
// Web Development I

// Questions and their correct answers are stored in an array.
const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "Paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "Mars"
    },
    {
        question: "How many sides does a triangle have?",
        answer: "3"
    },
    {
        question: "Which language is mainly used to add interactivity to web pages?",
        answer: "JavaScript"
    },
    {
        question: "What does HTML stand for?",
        answer: "HyperText Markup Language"
    }
];

// This function runs the quiz and checks each answer.
function runQuiz() {
    let score = 0;

    console.log("Welcome to Prompt Quizzer!");
    console.log("Answer the following " + quizQuestions.length + " questions.");

    // Ask the questions one by one.
    for (let i = 0; i < quizQuestions.length; i++) {
        const userAnswer = prompt(quizQuestions[i].question);

        // Stop the quiz if the user presses Cancel.
        if (userAnswer === null) {
            alert("Quiz cancelled. Your score is " + score + " out of " + quizQuestions.length + ".");
            return;
        }

        // Remove extra spaces and ignore capital/small letter differences.
        const answer = userAnswer.trim().toLowerCase();
        const correctAnswer = quizQuestions[i].answer.toLowerCase();

        if (answer === correctAnswer) {
            score++;
            alert("Correct! Good job.");
        } else {
            alert("That is not correct. The right answer is: " + quizQuestions[i].answer);
        }
    }

    // Show the final result after all questions are completed.
    alert("Quiz completed! Your final score is " + score + " out of " + quizQuestions.length + ".");
    console.log("Final score: " + score + "/" + quizQuestions.length);
}

// Start the quiz.
runQuiz();
