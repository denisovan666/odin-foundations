const CHOICES = ['rock', 'paper', 'scissors'];

let currRound = 0;
let playerScore = 0;
let computerScore = 0;

// GET random computer choice of rock, paper or scissors
function getComputerChoice() {
  const randomChoiceIdx = Math.floor(Math.random() * 3);

  return CHOICES[randomChoiceIdx];
}

// VALIDATE player choice
function validatePlayerChoice(playerChoice) {
  // IF player choice is valid
  if (playerChoice && CHOICES.includes(playerChoice.toLowerCase())) {
    return true;
  }

  // CASE player made invalid choice
  alert('You can chose between rock, paper and scissors.');
  return false;
}

// GET player choice
function getPlayerChoice() {
  const playerChoice = prompt(`Chose your weapon!${returnGameState()}`);

  if (validatePlayerChoice(playerChoice)) {
    return playerChoice.toLowerCase();
  }
}

// PLAY single round of game
function playRound() {
  let playerChoice = getPlayerChoice();
  let computerChoice = getComputerChoice();

  // If choice have been made
  if (playerChoice) {
    if (playerChoice === computerChoice) {
      currRound++;
      console.log(`This round ended with draw.${returnGameState()}`);
    } else if (
      (playerChoice === 'rock' && computerChoice === 'scissors') ||
      (playerChoice === 'paper' && computerChoice === 'rock') ||
      (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
      currRound++;
      playerScore++;
      console.log(`You have won this round.${returnGameState()}`);
    } else {
      currRound++;
      computerScore++;
      console.log(`You have lost this round.${returnGameState()}`);
    }
  }
}

// PLAY full game of 5 rounds
function playGame() {
  for (currRound; currRound < 5; ) {
    playRound();
  }

  declareWinner();
  restartGame();
}

// RETURN game score and round count
function returnGameState() {
  return `
    Current round: ${currRound + 1}
    Player score: ${playerScore}
    Computer score: ${computerScore}
    `;
}

// ALERT winner of the game
function declareWinner() {
  if (computerScore > playerScore) {
    alert('Computer has won the game, good luck next time!');
  } else if (computerScore < playerScore) {
    alert('Player has won the game, good job!');
  } else {
    alert('Game ended with draw.');
  }
}

// GET user input about new game decision
function restartGame() {
  let doUserWantsToPlayAgain = confirm('Do you want to play again?');

  // RESET game state
  currRound = 0;
  playerScore = 0;
  computerScore = 0;

  if (doUserWantsToPlayAgain) {
    playGame();
  } else {
    alert('You have canceled new game, to paly again reload the page.');
  }
}

// playGame();
