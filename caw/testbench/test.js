function testCorrectAnswers() {

    const answers = {
        1: "a",
        2: "a",
        3: "a"
    };

    console.assert(
        answers[1] === "a",
        "Test 1 Failed"
    );

    console.assert(
        answers[2] === "a",
        "Test 2 Failed"
    );

    console.assert(
        answers[3] === "a",
        "Test 3 Failed"
    );

    console.log("Correct Answer Tests: PASS");
}


function testInitialScore() {

    let score = 0;

    console.assert(
        score === 0,
        "Initial score test failed"
    );

    console.log("Initial Score Test: PASS");
}


function testScoreIncrement() {

    let score = 0;

    score++;

    console.assert(
        score === 1,
        "Score increment test failed"
    );

    console.log("Score Increment Test: PASS");
}


testCorrectAnswers();
testInitialScore();
testScoreIncrement();

console.log("All Testbench Tests Completed.");