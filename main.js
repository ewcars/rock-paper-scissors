const btnRock = document.querySelector("#btn-rock")
const btnPaper = document.querySelector("#btn-paper")
const btnScissors = document.querySelector("#btn-scissors")
const divEl = document.querySelector("#div-el")
let humanScore = 0;
let computerScore = 0;

btnRock.addEventListener("click", getRock)
btnPaper.addEventListener("click", getPaper)
btnScissors.addEventListener("click", getScissors)


function getComputerChoice() {
    randomNum = Math.floor(Math.random() * 3)
    if (randomNum == 0) {
        return "rock";
    } else if (randomNum == 1) {
        return "paper";
    } else {
        return "scissors";
    }
}

function getRock() {
    return "rock"
}

function getPaper() {
    return "paper"
}

function getScissors() {
    return "scissors"
}



function playGame() {
    function playRound(humanChoice, computerChoice) {
        humanChoice = humanChoice.toLowerCase()
        if (humanChoice === computerChoice) {
            divEl.textContent = `It's a draw, ${humanChoice} and ${computerChoice} are equal. Score: ${humanScore} - ${computerScore}`;
        } else if (
            (humanChoice === "rock" && computerChoice === "paper") ||
            (humanChoice === "paper" && computerChoice === "scissors") ||
            (humanChoice === "scissors" && computerChoice === "rock")
        ) {
            computerScore++;
            divEl.textContent = `You lost, ${humanChoice} loses to ${computerChoice}. Score: ${humanScore} - ${computerScore}`;
        } else if (
            (humanChoice === "rock" && computerChoice === "scissors") ||
            (humanChoice === "paper" && computerChoice === "rock") ||
            (humanChoice === "scissors" && computerChoice === "paper") 
        ) {
            humanScore++;
            divEl.textContent = `You won, ${humanChoice} beats ${computerChoice}. Score: ${humanScore} - ${computerScore}`;
        }
    }

    /*for (let i = 0; i < 5; i++){
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        if (i == 4) {
            playRound(humanSelection, computerSelection)
            console.log(`Game over! Score: ${humanScore} - ${computerScore}`)
        } else {
            playRound(humanSelection, computerSelection)
        }
    } */
}


playGame()