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
        return console.log("And it's a tie! Both played " + humanChoice + ".");
    }
    else if (humanChoice === "Paper") {
        if (computerChoice === "Scissors") {
            computerScore = ++computerScore;
            return console.log(`You lose.. ${computerChoice} beats the ${humanChoice}.`);
        }
        else {
            humanScore = ++humanScore;
            return console.log(`You WIN! ${humanChoice} beats the ${computerChoice}.`);
        }
    }
    else if (humanChoice === "Rock") {
        if (computerChoice === "Paper") {
            computerScore = ++computerScore;
            return console.log(`You lose.. ${computerChoice} beats the ${humanChoice}.`);
        }
        else {
            humanScore = ++humanScore;
            return console.log(`You WIN! ${humanChoice} beats the ${computerChoice}.`);
        }
    }
    else if (humanChoice === "Scissors") {
        if (computerChoice === "Rock") {
            computerScore = ++computerScore;
            return console.log(`You lose.. ${computerChoice} beats the ${humanChoice}.`);
        }
        else {
            humanScore = ++humanScore;
            return console.log(`You WIN! ${humanChoice} beats the ${computerChoice}.`);
        }
    }
}

function capitalizeFirstLetter(str) {
    return str.at(0).toUpperCase() + str.slice(1);
}

let humanScore = 0;
let computerScore = 0;
function score() {
    return `You ${humanScore}-${computerScore} Computer`;
}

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

const container = document.querySelector("#container");
container.addEventListener("click", (event) => {
    const humanChoice = capitalizeFirstLetter(event.target.id);
    console.log(humanChoice);

    const computerChoice = getComputerChoice();
    console.log(computerChoice)

    playRound(humanChoice, computerChoice);
});