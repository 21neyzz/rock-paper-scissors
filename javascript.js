console.log("Welcome to the Neyzz's Game..");

function getComputerChoice() {

    let randomNum = Math.random() * (3 - 0) + 0;

    if (randomNum < 1) {
        return "Rock";
    }
    else if (randomNum < 2 && randomNum >= 1) {
        return "Paper";
    }
    else {
        return "Scissors";
    }

}

function getHumanChoice() {
    let choice = prompt("What's your choice ?").toLowerCase();
    if (choice === "paper" || choice === "feuille") {
        return "Paper";
    }
    else if (choice === "rock" || choice === "pierre") {
        return "Rock";
    }
    else if (choice === "scissors" || choice === "ciseaux") {
        return "Scissors";
    }
    else {
        return "Not a valid choice.";
    }
}

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        return logs.textContent = `And it's a tie! Both played ${humanChoice}.`;
    }
    else if (humanChoice === "Paper") {
        if (computerChoice === "Scissors") {
            computerScore = ++computerScore;
            computerScoreRef.textContent = computerScore;
            return logs.textContent = `You lose.. ${computerChoice} beats the ${humanChoice}.`;
        }
        else {
            humanScore = ++humanScore;
            humanScoreRef.textContent = humanScore;
            return logs.textContent = `You WIN! ${humanChoice} beats the ${computerChoice}.`;
        }
    }
    else if (humanChoice === "Rock") {
        if (computerChoice === "Paper") {
            computerScore = ++computerScore;
            computerScoreRef.textContent = computerScore;
            return logs.textContent = `You lose.. ${computerChoice} beats the ${humanChoice}.`;
        }
        else {
            humanScore = ++humanScore;
            humanScoreRef.textContent = humanScore;
            return logs.textContent = `You WIN! ${humanChoice} beats the ${computerChoice}.`;
        }
    }
    else if (humanChoice === "Scissors") {
        if (computerChoice === "Rock") {
            computerScore = ++computerScore;
            computerScoreRef.textContent = computerScore;
            return logs.textContent = `You lose.. ${computerChoice} beats the ${humanChoice}.`;
        }
        else {
            humanScore = ++humanScore;
            humanScoreRef.textContent = humanScore;
            return logs.textContent = `You WIN! ${humanChoice} beats the ${computerChoice}.`;
        }
    }
}

function capitalizeFirstLetter(str) {
    return str.at(0).toUpperCase() + str.slice(1);
}


let computerScore = 0;
let humanScore = 0;
const humanScoreRef = document.querySelector(".humanScore");
const computerScoreRef = document.querySelector(".computerScore");
const logs = document.querySelector(".logs");

/*
function score() {
    return `You ${humanScore}-${computerScore} Computer`;
}
*/

/*
function playGame() {
    playRound(humanChoice, computerChoice);
    console.log(score());

    humanChoice = getHumanChoice();
    computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
    console.log(score());

    humanChoice = getHumanChoice();
    computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
    console.log(score());

    humanChoice = getHumanChoice();
    computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
    console.log(score());

    humanChoice = getHumanChoice();
    computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
    console.log(score());

    if (humanScore > computerScore) {
        return console.log("You WIN the Neyzz's game!");
    }
    else if (humanScore < computerScore) {
        return console.log("You lose the Neyzz's game..");
    }
    else {
        return console.log("Nobody wins, it was a great game.")
    }
}
*/

const container = document.querySelector("#buttonContainer");
container.addEventListener("click", (event) => {
    const humanChoice = capitalizeFirstLetter(event.target.id);
    //console.log(humanChoice);

    const computerChoice = getComputerChoice();
    //console.log(computerChoice);

    if (humanScore < 5 && computerScore < 5) {
        playRound(humanChoice, computerChoice);
        if (humanScore > 4 || computerScore > 4) {
            if (humanScore === 5) {
                logs.textContent = "YOU WON THE GAME!";
            }
            else {
                logs.textContent = "You lost the game..";
            }
        }
    }
    else {
        humanScore = 0;
        computerScore = 0;
        humanScoreRef.textContent = humanScore;
        computerScoreRef.textContent = computerScore;
        playRound(humanChoice, computerChoice);
    };
});


const restartButton = document.querySelector(".restartButton");
restartButton.addEventListener("click", (event) => {
    humanScore = 0;
    computerScore = 0;
    humanScoreRef.textContent = humanScore;
    computerScoreRef.textContent = computerScore;

    logs.textContent = "...";
})