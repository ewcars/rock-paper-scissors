const btnRock = document.querySelector("#btn-rock")
const btnPaper = document.querySelector("#btn-paper")
const btnScissors = document.querySelector("#btn-scissors")
const divEl = document.querySelector("#div-el")
const sectionEl = document.querySelector("#section")
let humanScore = 0;
let computerScore = 0;

btnRock.addEventListener("click", function(){
    playRound(btnRock.value, getComputerChoice())
})
btnPaper.addEventListener("click", function(){
    playRound(btnPaper.value, getComputerChoice())
})
btnScissors.addEventListener("click", function(){
    playRound(btnScissors.value, getComputerChoice())
})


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



    function playRound(humanChoice, computerChoice) {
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
        if (humanScore >= 5) {
            sectionEl.innerHTML = `<div id="div-el">You WON!!! Score: ${humanScore} - ${computerScore}</div>`
        } else if (computerScore >= 5) {
            sectionEl.innerHTML = `<div id="div-el">You LOST!!! Score: ${humanScore} - ${computerScore}</div>`
        }
    }
     

