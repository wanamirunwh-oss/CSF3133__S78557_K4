let gameStarted = false;
let playerName = "";
let wins = 0;
let losses = 0;
let draws = 0;
let roundCount = 0;
let results = [];

const choiceImages = {
    rock: "rocks.png",
    paper: "papers.png",
    scissors: "scissors.png"
};

function startGame() {
    const nameInput = document.getElementById("playerName").value.trim();

    if (nameInput === "") {
        alert("Please enter your name.");
        return;
    }

    playerName = nameInput;
    gameStarted = true;

    document.getElementById("welcomeMsg").innerHTML = "Welcome, " + playerName + "!";
    document.getElementById("startTime").innerHTML = "Game started at: " + Date();
}

function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}

function playRound(playerChoice) {
    if (!gameStarted) {
        alert("Click Start Game first.");
        return;
    }

    const computerChoice = getComputerChoice();
    roundCount++;

    document.getElementById("playerImg").src = choiceImages[playerChoice];
    document.getElementById("computerImg").src = choiceImages[computerChoice];

    let outcome = "";
    let statusLabel = "";
    let color = "";

    if (playerChoice === computerChoice) {
        outcome = "Draw";
        statusLabel = "Draw";
        color = "grey";
        draws++;
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "scissors" && computerChoice === "paper") ||
        (playerChoice === "paper" && computerChoice === "rock")
    ) {
        outcome = "Win";
        statusLabel = "Win";
        color = "green";
        wins++;
    } else {
        outcome = "Lose";
        statusLabel = "Lose";
        color = "red";
        losses++;
    }

    const resultEl = document.getElementById("result");
    resultEl.innerHTML = "Round " + roundCount + ": " + outcome + " (" + playerChoice + " vs " + computerChoice + ")";
    resultEl.style.color = color;

    document.getElementById("wins").innerHTML = wins;
    document.getElementById("losses").innerHTML = losses;
    document.getElementById("draws").innerHTML = draws;

    results.push(statusLabel);
    const historyBody = document.getElementById("historyBody");
    historyBody.innerHTML +=
        "<tr>" +
            "<td>" + roundCount + "</td>" +
            "<td>" + playerChoice + "</td>" +
            "<td>" + computerChoice + "</td>" +
            "<td style='color:" + color + "; font-weight:bold;'>" + outcome + "</td>" +
        "</tr>";
}

function showSummary() {
    let winCount = 0;
    for (let i = 0; i < results.length; i++) {
        if (results[i] === "Win") {
            winCount++;
        }
    }

    const totalRounds = results.length;
    const percentage = totalRounds > 0 ? Math.round((winCount / totalRounds) * 100) : 0;

    document.getElementById("summary").innerHTML =
        "You played " + totalRounds + " rounds and won " + percentage + "%.";
}

function resetGame() {
    gameStarted = false;
    playerName = "";
    wins = 0;
    losses = 0;
    draws = 0;
    roundCount = 0;
    results = [];

    document.getElementById("playerName").value = "";
    document.getElementById("welcomeMsg").innerHTML = "";
    document.getElementById("playerImg").src = choiceImages.rock;
    document.getElementById("computerImg").src = choiceImages.rock;

    document.getElementById("wins").innerHTML = 0;
    document.getElementById("losses").innerHTML = 0;
    document.getElementById("draws").innerHTML = 0;
    document.getElementById("historyBody").innerHTML = "";
    document.getElementById("result").innerHTML = "";
    document.getElementById("result").style.color = "";
    document.getElementById("summary").innerHTML = "";
}
