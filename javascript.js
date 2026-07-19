console.log("Hello, World!");

// function identique a la variable randomNum 
function randomNum() {
    return Math.random() * (3 - 0) + 0;
}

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
console.log(getComputerChoice());

/*
function getHumanChoice2() {
    let choice = prompt("What's your choice ?");
    let secondPartChoice = choice.substr(1).toLowerCase();
    let firstPartChoice = choice.charAt(0).toUpperCase();
    let formatedChoice = firstPartChoice + secondPartChoice;
    return formatedChoice;
}
console.log(getHumanChoice2()); 
*/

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
console.log(getHumanChoice());