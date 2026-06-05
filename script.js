
let humanScore = 0;
let computerScore = 0;

const button_1 = document.querySelector("#first");
const button_2 = document.querySelector("#second");
const button_3 = document.querySelector("#third");
const humanScoreBoard = document.querySelector("#humanScore");
const computerScoreBoard = document.querySelector("#computerScore");
const humanChoiceBoard = document.querySelector("#humanChoice");
const computerChoiceBoard = document.querySelector("#computerChoice");
const outcome = document.querySelector("#outcome");
const result = document.createElement("h1");
const div = document.querySelector("div");


function getComputerChoice() {
    rand_num = Math.random() * 100;
    if (rand_num < 33.33)
         return "Rock";
    else if (rand_num > 33.33 && rand_num < 66.66)
         return "Scissors";
    else return "Paper";
}

function updateScoreboard () {
    humanScoreBoard.textContent = `Human: ${humanScore}`;
    computerScoreBoard.textContent = `Computer: ${computerScore}`;
};


function playRound(humanChoice, computerChoice) {
    if (humanChoice == "Rock" && computerChoice == "Rock") {
        humanChoiceBoard.textContent = "Human: " + humanChoice;
        computerChoiceBoard.textContent = "Computer: " + computerChoice;
        outcome.textContent = "It's a tie!";
    }
    else if (humanChoice == "Paper" && computerChoice == "Paper") {
        humanChoiceBoard.textContent = "Human: " + humanChoice;
        computerChoiceBoard.textContent = "Computer: " + computerChoice;
        outcome.textContent = "It's a tie!";
    }
    else if (humanChoice == "Scissors" && computerChoice == "Scissors") {
        humanChoiceBoard.textContent = "Human: " + humanChoice;
        computerChoiceBoard.textContent = "Computer: " + computerChoice;
        outcome.textContent = "It's a tie!";
    }
    else if (humanChoice == "Rock" && computerChoice == "Paper") {
        humanChoiceBoard.textContent = "Human: " + humanChoice;
        computerChoiceBoard.textContent = "Computer: " + computerChoice;
        outcome.textContent = "The computer wins!";
        computerScore++;
    }
    else if (humanChoice == "Rock" && computerChoice == "Scissors") {
        humanChoiceBoard.textContent = "Human: " + humanChoice;
        computerChoiceBoard.textContent = "Computer: " + computerChoice;
        outcome.textContent = "The human wins!";
        humanScore++;
    }
    else if (humanChoice == "Paper" && computerChoice == "Rock") {
        humanChoiceBoard.textContent = "Human: " + humanChoice;
        computerChoiceBoard.textContent = "Computer: " + computerChoice;
        outcome.textContent = "The human wins!";
        humanScore++;
    }
    else if (humanChoice == "Paper" && computerChoice == "Scissors") {
        humanChoiceBoard.textContent = "Human: " + humanChoice;
        computerChoiceBoard.textContent = "Computer: " + computerChoice;
        outcome.textContent = "The computer wins!";
        computerScore++;
    }
    else if (humanChoice == "Scissors" && computerChoice == "Rock") {
        humanChoiceBoard.textContent = "Human: " + humanChoice;
        computerChoiceBoard.textContent = "Computer: " + computerChoice;
        outcome.textContent = "The computer wins!";
        computerScore++;
    }
    else {
        humanChoiceBoard.textContent = "Human: " + humanChoice;
        computerChoiceBoard.textContent = "Computer: " + computerChoice;
        outcome.textContent = "The human wins!";
        humanScore++;
    }

    updateScoreboard();

    if (humanScore == 5) {
        result.textContent = "The human has won!";
        div.appendChild(result);
        disableButtons();
    }
    else if (computerScore == 5) {
        result.textContent = "The computer has won!";
        div.appendChild(result);
        disableButtons();
    }

}

function disableButtons() {
    button_1.disabled = true;
    button_2.disabled = true;
    button_3.disabled = true;
}

button_1.addEventListener("click", () => playRound("Rock", getComputerChoice()));
button_2.addEventListener("click", () => playRound("Paper", getComputerChoice()));
button_3.addEventListener("click", () => playRound("Scissors", getComputerChoice()));

updateScoreboard();