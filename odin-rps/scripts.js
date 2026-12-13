const CHOICES = ['rock', 'paper', 'scissors'];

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

  return false;
}

// GET player choice
function getPlayerChoice() {
  const playerChoice = prompt('Chose your weapon!');

  if (validatePlayerChoice(playerChoice)) {
    return playerChoice;
  }
}
