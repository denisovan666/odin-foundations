const stateFlags = {
  isFirstOperand: false,
  isSecondOperand: false,
  isPressedOperator: false,
  isPressedEqual: false,
  isFirstNegative: false,
  isSecondNegative: false,
};

// Will store values of user pressed numbers in calculator.
const numbers = [null, null];

const screen = document.querySelector('.calculator-screen');
const buttons = document.querySelectorAll('.button');

function operate(operator, a, b) {
  switch (operator) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '/':
      return a / b;
    case '*':
      return a * b;
    default:
      return 'Error';
  }
}

console.log(operate('+', 2, 3));
