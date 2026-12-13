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
  const playerChoice = prompt('Chose your weapon!');

  if (validatePlayerChoice(playerChoice)) {
    return playerChoice.toLowerCase();
  }
}

// PLAY single round of game
function playRound() {
  let playerChoice = getPlayerChoice();
  let computerChoice = getComputerChoice();

  // If player exited prompt without entering value
  if (!playerChoice) {
    return;
  } else if (playerChoice === computerChoice) {
    roundCount++;
    console.log(`This round ended with draw.`);
  } else if (
    (playerChoice === 'rock' && computerChoice === 'scissors') ||
    (playerChoice === 'paper' && computerChoice === 'rock') ||
    (playerChoice === 'scissors' && computerChoice === 'paper')
  ) {
    roundCount++;
    playerScore++;
    console.log(`You have won this round.`);
  } else {
    roundCount++;
    computerScore++;
    console.log(`You have lost this round.`);
  }
}

// PLAY full game of 5 rounds
function playGame() {
  for (roundCount; roundCount < 5; ) {
    playRound();
  }
}
