const CHOICES = ['rock', 'paper', 'scissors'];
let playerScore = 0;
let computerScore = 0;

// GET random computer choice of rock, paper or scissors
function getComputerChoice() {
  const randomChoiceIdx = Math.floor(Math.random() * 3);

  return CHOICES[randomChoiceIdx];
}

// VALIDATE player choice
function validatePlayerChoice(playerChoice) {
  // ITERATE trough choices and look for valid choice
  for (let choice of CHOICES) {
    if (choice === playerChoice.toLowerCase()) {
      return true;
    }
  }

  alert('You can chose between rock, paper and scissors.');
  return false;
}

// GET player choice
function getPlayerChoice() {
  const playerChoice = prompt('Chose your weapon!');

  if (validatePlayerChoice(playerChoice)) {
    return playerChoice.toLowerCase();
  }
}

// PLAY single round of game
function playRound(playerChoice, computerChoice) {
  if (playerChoice === computerChoice) {
    console.log('This round ended with draw.');
  } else if (
    (playerChoice === 'rock' && computerChoice === 'scissors') ||
    (playerChoice === 'paper' && computerChoice === 'rock') ||
    (playerChoice === 'scissors' && computerChoice === 'paper')
  ) {
    console.log('You have won this round.');
    playerScore++;
  } else {
    console.log('You have lost this round.');
    computerScore++;
  }
}
