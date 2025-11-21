console.log("Hola mundo")


let humanScore = 0;
let computerScore = 0;

// STORES COMPUTER CHOICE
function getComputerChoice(){
    const numRandom = Math.floor(Math.random()*3);
    let computerChoice;
    if (numRandom === 0 ){computerChoice = "rock"
    }else if(numRandom === 1 ){computerChoice = "paper"
    }else computerChoice = "scissors";
    return computerChoice;
}

// STORES HUMAN CHOICE
function getHumanChoice (){
    while (true){
    let humanChoice = prompt("Please select your choice between rock, paper and scissors").toLowerCase();

    if (humanChoice === "rock" || humanChoice === "paper" ||humanChoice === "scissors" ){
    return humanChoice
    }
    console.log("invalid choice, Try again selecting between rock, paper or scissors.")
    }
}

// LOGIC FOR PLAYING ONE SINGLE ROUND
function playRound(humanScore,computerScore){
    let humanChoice = getHumanChoice();
    let computerChoice = getComputerChoice();

    console.log(`Human choice: ${humanChoice}`);
    console.log(`Computer choice: ${computerChoice}`);


    if (humanChoice === computerChoice) {
    console.log("It's a tie!");
    return { humanScore, computerScore };
    }

const humanWins =
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper");

    if (humanWins) {
        console.log("You win this round!");
        humanScore++;
    } else {
        console.log("Computer wins this round!");
        computerScore++;
    }

    return { humanScore, computerScore }
}

    // LOGIC FOR PLAYING ONE SET OF 5 GAMES
function playGame(){


    while (humanScore < 5 && computerScore < 5) {
        const result = playRound(humanScore,computerScore);
        humanScore = result.humanScore;
        computerScore = result.computerScore;

        console.log(`Actual scores: 
        Yours: ${humanScore}
        Computer: ${computerScore}`)}
        console.log("GAME OVER!")
        console.log(`Final scores: 
        Yours: ${humanScore}
        Computer: ${computerScore}`)

            if (humanScore > computerScore) {
        console.log("YOU WIN THE SET OF 5!");
    } else {
        console.log("COMPUTER WINS THE SET OF 5! ");
    }
    }

    playGame();
    
