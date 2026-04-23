function checkAnswer(correctAnswer, correctDefinition, nextPage) {
    const userAnswer = document.getElementById("answer").value.toLowerCase();
    const feedback = document.getElementById("feedback");

    let total = localStorage.getItem("total") || 0;
    let correct = localStorage.getItem("correct") || 0;

    total++;

    if (userAnswer === correctAnswer.toLowerCase()) {
        feedback.textContent = "Correct!";
        feedback.className = "correct";
        correct++;
    } else {
        feedback.textContent = "Incorrect! Correct definition: " + correctDefinition;
        feedback.className = "incorrect";
    }

    localStorage.setItem("total", total);
    localStorage.setItem("correct", correct);

    feedback.style.display = "block";

    // Move to next page after 2 seconds
    setTimeout(() => {
        window.location.href = nextPage;
    }, 2000);
}

function showScore() {
    const total = localStorage.getItem("total") || 0;
    const correct = localStorage.getItem("correct") || 0;

    document.getElementById("finalScore").textContent =
        `Final Score: ${correct} / ${total}`;
}

function resetQuiz() {
    localStorage.clear();
} 