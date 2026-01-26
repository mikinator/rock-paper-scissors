let humanScore = 0;
let computerScore = 0;

// Generates computer's random choice
function getComputerChoice() {
    let computerChoiceNumber = Math.floor(Math.random() * 3);
    if (computerChoiceNumber === 0)
        return "rock";
    if (computerChoiceNumber === 1)
        return "paper";
    if (computerChoiceNumber === 2)
        return "scissors";
}

// Prompts human player for their choice
function getHumanchoice() {
    let humanChoice = prompt("Make your move");
    return humanChoice;
}

// Plays a round of the game
function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    displayComputerChoice(computerChoice);
    result = compareChoices(humanChoice, computerChoice);
    incrementScore(result);
    console.log(result);
}

// Determines outcome of a round based on human and computer choices
function compareChoices(humanChoice, computerChoice) {
    // Handle rounds when user chooses "rock"
    if (humanChoice === "rock" && computerChoice === "rock")
        return result = "We have a tie☹️";
    if (humanChoice === "rock" && computerChoice === "paper")
       return result = "You lose! 😂";
    if (humanChoice === "rock" && computerChoice === "scissors")
        return result = "You win! 🎊";

    // Handle rounds when user chooses "paper"
    if (humanChoice === "paper" && computerChoice === "rock")
        return result = "You win! 🎊";
    if (humanChoice === "paper" && computerChoice === "paper")
        return result = "We have a tie☹️";
    if (humanChoice === "paper" && computerChoice === "scissors")
        return result = "You lose! 😂";

    // Handle rounds when user chooses "scissors"
    if (humanChoice === "scissors" && computerChoice === "rock")
        return result = "You lose! 😂";
    if (humanChoice === "scissors" && computerChoice === "paper")
        return result = "You win! 🎊";
    if (humanChoice === "scissors" && computerChoice === "scissors")
        return result = "We have a tie☹️";
}

// Display computer's choice
function displayComputerChoice(computerSelection) {
    console.log("Computer chose: " + computerSelection);
}

// Increment winner's score
function incrementScore(result) {
    if (result === "You win! 🎊") {
        humanScore++;
    } else if (result === "You lose! 😂") {
        computerScore++;
    }
}

// Print overall game winner
function printWinner() {
    if (humanScore > computerScore)
        console.log("You win the game");
    if (computerScore > humanScore)
        console.log("I win!");
    else
        console.log("This game is a tie")
}

// Plays a 5-round game
function playGame() {
    for (i = 0; i < 5; i++) {
        playRound(getHumanchoice(), getComputerChoice());
    }
    printWinner();
}

playGame();