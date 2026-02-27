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
    div.textContent = `You: ${humanScore} - Me: ${computerScore}`;
    updates = document.createElement("div");

    if (computerScore === 5 ||humanScore === 5) {
        if (humanScore === 5) {
            let winMessage = document.createElement("div");
            winMessage.textContent = "congrats you win!";
            div.appendChild(winMessage);
            return;
        }
        else {
            let winMessage = document.createElement("div");
            winMessage.textContent = "sorry you lose!";
            div.appendChild(winMessage);
            return; 
        }
    }
    humanChoice = humanChoice.toLowerCase();
    displayComputerChoice(computerChoice);
    result = compareChoices(humanChoice, computerChoice);
    incrementScore(result);
    
    
    updates.textContent = result;
    div.appendChild(updates);
    body.appendChild(div);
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
    comp = document.createElement("div");
    comp.textContent =("Computer chose: " + computerSelection);
    div.appendChild(comp);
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


// Plays a 5-round game
// function playGame() {
//     playRound(getHumanchoice(), getComputerChoice());
//     printWinner();
// }

// Create selection buttons
body = document.querySelector("body");
rock = document.createElement("button");
paper = document.createElement("button");
scissors = document.createElement("button");
rock.textContent = "Rock";
paper.textContent = "paper";
scissors.textContent = "scissors";
body.append(rock, paper, scissors);
div = document.createElement("div");

rock.addEventListener("click", () => {
    let humanChoice = "rock";
    let computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
});

paper.addEventListener("click", () => {
    let humanChoice = "paper";
    let computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
});

scissors.addEventListener("click", () => {
    let humanChoice = "scissors";
    let computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
});