const CHOICES = ['rock', 'paper', 'scissors'];

// Games state variables
let currRound = 0;
let playerScore = 0;
let computerScore = 0;
let isGameOn = false;

// Ui variables
let resetGameBtn = document.getElementById('reset-btn');
let computerChoiceUi = document.getElementById('computer-choice');
// Node to announcement text who has won this round/game
let currentRoundState = document.getElementById('current-round-state');

// Event attached to start button to start game
document.getElementById('start-btn').addEventListener('click', startGame);
resetGameBtn.addEventListener('click', resetGame);
// Select all buttons for player choice
document.querySelectorAll('.player-choice').forEach((btn) => {
  btn.addEventListener('click', playRound);
});

function updateGameUi(roundWinner = '') {
  let currRoundUi = document.getElementById('current-round');
  let playerScoreUi = document.getElementById('player-score');
  let computerScoreUi = document.getElementById('computer-score');

  currRoundUi.textContent = currRound;
  playerScoreUi.textContent = playerScore;
  computerScoreUi.textContent = computerScore;

  if (isGameOn) {
    switch (roundWinner) {
      case 'player':
        currentRoundState.textContent = 'Player won this round.';
        break;
      case 'computer':
        currentRoundState.textContent = 'Computer won this round.';
        break;
      default:
        currentRoundState.textContent = 'Round ended with draw.';
    }
  } else if (!isGameOn && currRound === 5) {
    if (playerScore > computerScore) {
      currentRoundState.textContent = 'You have won this game.';
    } else if (playerScore < computerScore) {
      currentRoundState.textContent = 'Computer has won this game.';
    } else {
      currentRoundState.textContent = 'Game ended with draw.';
    }

    resetGameBtn.hidden = false;
  }
}

function resetGame() {
  currRound = 0;
  playerScore = 0;
  computerScore = 0;
  isGameOn = true;

  updateGameUi();
  currentRoundState.textContent = '';
  computerChoiceUi.textContent = '';
}

// Change ui of game and start game
function startGame() {
  let startContainer = document.getElementById('start-container');
  let gameContainer = document.getElementById('game-container');

  startContainer.style.display = 'none';
  gameContainer.style.display = 'flex';

  isGameOn = true;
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
  if (playerChoice && isGameOn) {
    // Conditionals to determine winner of current round
    if (playerChoice === computerChoice) {
      currRound++;
      updateGameUi('draw');
    } else if (
      (playerChoice === 'rock' && computerChoice === 'scissors') ||
      (playerChoice === 'paper' && computerChoice === 'rock') ||
      (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
      currRound++;
      playerScore++;
      updateGameUi('player');
    } else {
      currRound++;
      computerScore++;
      updateGameUi('computer');
    }

    computerChoiceUi.textContent = `Computer choose: ${computerChoice}`;
  }

  if (currRound === 5) {
    isGameOn = false;
    updateGameUi();
  }
}
