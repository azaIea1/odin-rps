function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    let x = Math.floor(Math.random() * 3);
    return choices[x];
}

function equalsIgnoreCase(a, b) {
    return a.toLowerCase() === b.toLowerCase();
}

function getHumanChoice() {
    let humanChoice = prompt("Enter your choice (rock, paper, or scissors)");

    while (!(equalsIgnoreCase(humanChoice, "rock") || equalsIgnoreCase(humanChoice, "paper") || equalsIgnoreCase(humanChoice, "scissors"))) {
        console.log("Invalid input. Please enter rock, paper, or scissors.");
        humanChoice = prompt("Enter your choice (rock, paper, or scissors)");
    }
    return humanChoice;
}

function playRound(human, computer) {
    console.log("You chose: " + human);
    console.log("Computer chose: " + computer);

    if (equalsIgnoreCase(human, computer)) {
        console.log("It's a tie! 🤝");
        return "tie";
    } else if (
        (equalsIgnoreCase(human, "rock") && computer === "scissors") ||
        (equalsIgnoreCase(human, "paper") && computer === "rock") ||
        (equalsIgnoreCase(human, "scissors") && computer === "paper")
    ) {
        console.log("You win this round! 🎉");
        return "human";
    } else {
        console.log("You lost this round! 😔");
        return "computer";
    }
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    for (let i = 1; i <= 5; i++) {
        console.log("Round " + i + " ---------------------");
        const human = getHumanChoice();
        const computer = getComputerChoice();

        const result = playRound(human, computer);

        if (result === "human") {
            humanScore++;
        } else if (result === "computer") {
            computerScore++;
        }

        console.log(`Current Score — You: ${humanScore}, Computer: ${computerScore}`);
        console.log("----------------------------------");
    }

    console.log("Game Over! 🏁");
    console.log(`Final Score — You: ${humanScore}, Computer: ${computerScore}`);

    if (humanScore > computerScore) {
        console.log("You won the game!");
    } else if (humanScore < computerScore) {
        console.log("Computer wins the game!");
    } else {
        console.log("It's an overall tie!");
    }
}

playGame();