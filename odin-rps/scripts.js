const CHOICES = ['rock', 'paper', 'scissors'];

// Games state variables
let currRound = 0;
let playerScore = 0;
let computerScore = 0;
let isGameOn = false;

document.getElementById('start-btn').addEventListener('click', startGame);
// Select all buttons for player choice
document.querySelectorAll('.player-choice').forEach((btn) => {
  btn.addEventListener('click', playRound);
});

// Change ui of game and start game
function startGame() {
  let startContainer = document.getElementById('start-container');
  let gameContainer = document.getElementById('game-container');

  startContainer.style.display = 'none';
  gameContainer.style.display = 'flex';
}

// Get random computer choice of rock, paper or scissors from CHOICES array
function getComputerChoice() {
  const randomChoiceIdx = Math.floor(Math.random() * 3);

  return CHOICES[randomChoiceIdx];
}

// Validates player input before sending it to getPlayerChoice function
function validatePlayerChoice(playerChoice) {
  // If player made one of available choices return true
  if (playerChoice && CHOICES.includes(playerChoice.toLowerCase().trim())) {
    return true;
  }
  alert('You can chose between rock, paper and scissors.');
  return false;
}

function getPlayerChoice(e) {
  const playerChoice = e.target.id; // Button click event target id value

  if (validatePlayerChoice(playerChoice)) {
    return playerChoice.toLowerCase().trim();
  }
}

// Plays single round of rps game
function playRound(e) {
  let playerChoice = getPlayerChoice(e);
  let computerChoice = getComputerChoice();

  // If player didn't cancel prompt continue with execution
  if (playerChoice) {
    // Conditionals to determine winner of current round
    if (playerChoice === computerChoice) {
      currRound++;
    } else if (
      (playerChoice === 'rock' && computerChoice === 'scissors') ||
      (playerChoice === 'paper' && computerChoice === 'rock') ||
      (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
      currRound++;
      playerScore++;
    } else {
      currRound++;
      computerScore++;
    }
  }
}

/* Executes 5 round of rps game inside of for loop,
after declares winner of game inside of alert window and
offers player an option to reset game */
function playGame() {
  for (currRound; currRound < 5; ) {
    playRound();
  }

  declareWinner();
  restartGame();
}

function declareWinner() {
  if (computerScore > playerScore) {
    alert('Computer has won the game, good luck next time!');
  } else if (computerScore < playerScore) {
    alert('Player has won the game, good job!');
  } else {
    alert('Game ended with draw.');
  }
}

function restartGame() {
  let doUserWantsToPlayAgain = confirm('Do you want to play again?');

  currRound = 0;
  playerScore = 0;
  computerScore = 0;

  if (doUserWantsToPlayAgain) {
    playGame();
  } else {
    alert('You have canceled new game, to paly again reload the page.');
  }
}
