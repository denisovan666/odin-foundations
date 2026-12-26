const stateFlags = {
  isFirstOperand: true,
  isSecondOperand: false,
  isDecimalPressed: false,
  isPressedEqual: false,
  isFirstNegative: false,
  isSecondNegative: false,
};

// Will store values of user pressed operands and operators in calculator.
// First operand initial value is 0
const equationElements = {
  firstOperand: '',
  secondOperand: '',
  prevOperator: '',
  currOperator: '',
};

let resultScreen = document.querySelector('.result');
const calculatorButtons = document.querySelector('.calculator-buttons');
const decimalButton = document.querySelector('.decimal');

// Event listener on all calculator button parent element
calculatorButtons.addEventListener('click', (e) => {
  const target = e.target;

  if (
    resultScreen.textContent === 'Infinity' ||
    resultScreen.textContent === 'Error'
  ) {
    allClear();
  }

  if (target.classList.contains('number')) {
    getUserNumberInput(target);
  } else if (target.classList.contains('operator')) {
    getUserOperatorInput(target);
  } else if (target.classList.contains('ac')) {
    allClear();
  }
});

function operate(operator, a, b) {
  let result;

  a = parseFloat(a);
  b = parseFloat(b);

  if ((a === 0 || b === 0) && (operator === '/' || operator === '*')) {
    return 'Infinity';
  }

  switch (operator) {
    case '+':
      result = a + b;
      break;
    case '-':
      result = a - b;
      break;
    case '/':
      result = a / b;
      break;
    case '*':
      result = a * b;
      break;
    default:
      return 'Error';
  }

  if (result.toString().includes('.')) {
    return result.toFixed(2);
  } else {
    return result;
  }
}

function getUserOperatorInput(e) {
  // Don't do any equations if user hasn't entered second operand.
  if (
    (e.dataset.button === '=' && !equationElements.secondOperand) ||
    !equationElements.firstOperand
  ) {
    return;
  }

  stateFlags.isSecondOperand = true;
  stateFlags.isFirstOperand = false;
  equationElements.currOperator = e.dataset.button;

  calculateResult(e);
}

function getUserNumberInput(e) {
  if (equationElements.currOperator === '=') {
    allClear();
  }
  if (stateFlags.isFirstOperand) {
    // If user is inputting first operand.
    // Uses values of each operand button stored in dataset-button.
    equationElements.firstOperand += e.dataset.button;
    resultScreen.textContent = equationElements.firstOperand;

    if (equationElements.firstOperand.includes('.')) {
      decimalButton.classList.remove('number');
    }
  } else if (stateFlags.isSecondOperand) {
    equationElements.secondOperand += e.dataset.button;
    resultScreen.textContent = equationElements.secondOperand;

    if (equationElements.secondOperand.includes('.')) {
      decimalButton.classList.remove('number');
    }
  }

  /*
    If user has pressed operator for first time and now makes second operand
    input, then place current operator in place of previous operator and clear
    current operator. So when user inputs two numbers and clicks operator for 
    second or more time we first evaluate result of previous equation.
  */
  if (equationElements.currOperator !== '') {
    [equationElements.prevOperator, equationElements.currOperator] = [
      equationElements.currOperator,
      '',
    ];
  }
}

function allClear() {
  for (let el in equationElements) {
    equationElements[el] = '';
  }

  for (let flag in stateFlags) {
    flag === 'isFirstOperand'
      ? (stateFlags[flag] = true)
      : (stateFlags[flag] = false);
  }

  resultScreen.textContent = '0';
  decimalButton.classList.add('number');
}

function calculateResult(e) {
  /* 
    If user presses operator after he has finished with second number input,
    calculate the operation on two previous operands.
  */
  if (equationElements.secondOperand !== '') {
    const result = operate(
      equationElements.prevOperator,
      equationElements.firstOperand,
      equationElements.secondOperand,
    );

    // Concat new operator to end of result if curr operator isn equal sign.
    if (e.dataset.button !== '=') {
      resultScreen.textContent = result + ' ' + equationElements.currOperator;
    } else {
      resultScreen.textContent = result;
    }
    /*
        If user presses operator again, use sum value of previous operation
        as new first operand.
      */
    [equationElements.firstOperand, equationElements.secondOperand] = [
      result,
      '',
    ];
  } else {
    resultScreen.textContent = `${equationElements.firstOperand} ${equationElements.currOperator}`;
  }

  decimalButton.classList.add('number');
}
