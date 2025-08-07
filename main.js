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

