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
let equationScreen = document.querySelector('.equation');
const calculatorButtons = document.querySelector('.calculator-buttons');

// Event listener on all calculator button parent element
calculatorButtons.addEventListener('click', (e) => {
  const target = e.target;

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
    resultScreen.textContent = 'Infinity';
    return;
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

  return result;
}

function getUserOperatorInput(e) {
  stateFlags.isSecondOperand = true;
  stateFlags.isFirstOperand = false;
  equationElements.currOperator = e.dataset.button;

  /* 
      If user presses operator after he has finished with second number input,
      calculate the operation on two previous operands.
    */
  if (equationElements.secondOperand !== '') {
    resultScreen.textContent = operate(
      equationElements.prevOperator,
      equationElements.firstOperand,
      equationElements.secondOperand,
    );

    if (resultScreen.textContent === 'Infinity') {
      allClear();
    }

    /*
        If user presses operator again, use sum value of previous operation
        as new first operand.
      */
    [equationElements.firstOperand, equationElements.secondOperand] = [
      resultScreen.textContent,
      '',
    ];
  } else {
    resultScreen.textContent = `${equationElements.firstOperand} ${equationElements.currOperator}`;
  }

  equationScreen.textContent += ' ' + e.dataset.button + ' ';
  console.log(equationElements);
}

function getUserNumberInput(e) {
  // If user is inputting first operand.
  if (stateFlags.isFirstOperand) {
    // Uses values of each operand button stored in dataset-button.
    equationElements.firstOperand += e.dataset.button;
    resultScreen.textContent = equationElements.firstOperand;
    equationScreen.textContent = equationElements.firstOperand;
  } else if (stateFlags.isSecondOperand) {
    equationElements.secondOperand += e.dataset.button;
    resultScreen.textContent = equationElements.secondOperand;
    equationScreen.textContent += resultScreen.textContent;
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
  equationScreen.textContent = '';
}
