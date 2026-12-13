const CHOICES = ['rock', 'paper', 'scissors'];

let roundCount = 0;
let playerScore = 0;
let computerScore = 0;

// GET random computer choice of rock, paper or scissors
function getComputerChoice() {
  const randomChoiceIdx = Math.floor(Math.random() * 3);

  return CHOICES[randomChoiceIdx];
}

// VALIDATE player choice
function validatePlayerChoice(playerChoice) {
  const alertMsg = 'You can chose between rock, paper and scissors.';

  if (!playerChoice) {
    alert(alertMsg);
    return false;
  }

  // ITERATE trough choices and look for valid choice
  for (let choice of CHOICES) {
    if (choice === playerChoice.toLowerCase()) {
      return true;
    }
  }

  // IF player made invalid choice
  alert(alertMsg);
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
      roundCount++;
      console.log(`This round ended with draw.${returnGameState()}`);
    } else if (
      (playerChoice === 'rock' && computerChoice === 'scissors') ||
      (playerChoice === 'paper' && computerChoice === 'rock') ||
      (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
      roundCount++;
      playerScore++;
      console.log(`You have won this round.${returnGameState()}`);
    } else {
      roundCount++;
      computerScore++;
      console.log(`You have lost this round.${returnGameState()}`);
    }
  }
}

// PLAY full game of 5 rounds
function playGame() {
  for (roundCount; roundCount < 5; ) {
    playRound();
  }

  declareWinner();
}

// RETURN game score and round count
function returnGameState() {
  return `
    Current round: ${roundCount + 1}
    Player score: ${playerScore}
    Computer score: ${computerScore}
    `;
}

// DECLARE winner of the game
function declareWinner() {
  if (computerScore > playerScore) {
    alert('Computer has won the game, good luck next time!');
  } else if (computerScore < playerScore) {
    alert('Player has won the game, good job!');
  } else {
    alert('Game ended with draw.');
  }
}

playGame();
