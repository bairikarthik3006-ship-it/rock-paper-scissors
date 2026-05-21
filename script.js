let userScore = 0;
let computerScore = 0;

function playGame(userChoice) {

    let choices = ["Rock", "Paper", "Scissors"];

    let computerChoice =
        choices[Math.floor(Math.random() * 3)];

    document.getElementById("userChoice").innerHTML =
        "👤 You chose: " + userChoice;

    document.getElementById("computerChoice").innerHTML =
        "💻 Computer chose: " + computerChoice;

    let result = "";

    if (userChoice === computerChoice) {

        result = "🤝 Draw Match!";

    }

    else if (
        (userChoice === "Rock" && computerChoice === "Scissors") ||
        (userChoice === "Paper" && computerChoice === "Rock") ||
        (userChoice === "Scissors" && computerChoice === "Paper")
    ) {

        result = "🎉 You Win!";
        userScore++;

    }

    else {

        result = "💻 Computer Wins!";
        computerScore++;

    }

    document.getElementById("result").innerHTML = result;

    document.getElementById("userScore").innerHTML =
        userScore;

    document.getElementById("computerScore").innerHTML =
        computerScore;
}

function resetGame() {

    userScore = 0;
    computerScore = 0;

    document.getElementById("userScore").innerHTML = 0;
    document.getElementById("computerScore").innerHTML = 0;

    document.getElementById("userChoice").innerHTML =
        "You chose: ";

    document.getElementById("computerChoice").innerHTML =
        "Computer chose: ";

    document.getElementById("result").innerHTML =
        "Start Playing!";
}