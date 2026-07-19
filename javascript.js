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