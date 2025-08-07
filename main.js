let humanScore = 0;
let computerScore = 0;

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

function getHumanChoice() {
    return prompt("Whats your weapon of choice");
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

function playGame() {
    function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase()
    if (humanChoice === computerChoice) {
        console.log(`It's a draw, ${humanChoice} and ${computerChoice} are equal`)
    } else if (
        (humanChoice === "rock" && computerChoice === "paper") ||
        (humanChoice === "paper" && computerChoice === "scissors") ||
        (humanChoice === "scissors" && computerChoice === "rock")
    ) {
        computerScore++;
        console.log(`You lost, ${humanChoice} loses to ${computerChoice}. Score: ${humanScore} - ${computerScore}`);
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper") 
    ) {
        humanScore++;
        console.log(`You won, ${humanChoice} beats ${computerChoice}. Score: ${humanScore} - ${computerScore}`)
    }
}


}