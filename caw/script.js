let score = 0;

const answers = {
    1: "a",
    2: "a",
    3: "a"
};

const answered = {};

function checkAnswer(question, answer) {

    if (answered[question]) {
        return;
    }

    answered[question] = true;

    if (answers[question] === answer) {
        score++;
        alert("Correct answer!");
    } else {
        alert("Incorrect answer. Review the cybersecurity tips.");
    }

    document.getElementById("score").innerText =
        "Score: " + score + " / 3";
}

function resetQuiz() {

    score = 0;

    for (let question in answered) {
        delete answered[question];
    }

    document.getElementById("score").innerText =
        "Score: 0 / 3";
}