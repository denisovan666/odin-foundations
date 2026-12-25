const stateFlags = {
  isFirstOperand: false,
  isSecondOperand: false,
  isPressedOperator: false,
  isPressedEqual: false,
  isNumberNegative: false,
};

// Will store values of user pressed numbers in calculator.
const numbers = [null, null];

const screen = document.querySelector('.calculator-screen');
const buttons = document.querySelectorAll('.button');

const calculator = {
  add(a, b) {
    return a + b;
  },
  subtract(a, b) {
    return a - b;
  },
  divide(a, b) {
    return a / b;
  },
  multiply(a, b) {
    return a * b;
  },
};
