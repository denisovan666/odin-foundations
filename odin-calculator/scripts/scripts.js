// Will store values of user pressed operands and operators in calculator.
// First operand initial value is 0
const equationElements = {
  firstOperand: '',
  secondOperand: '',
  prevOperator: '',
  currOperator: '',
};

let resultScreen = document.querySelector('.equation');
let operatorValue = document.querySelector('.operator-value');
const calculatorButtons = document.querySelector('.calculator-buttons');
const decimalButton = document.querySelector('.decimal');

// Event listener on all calculator buttons parent element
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
  } else if (target.classList.contains('del')) {
    undoLastInput();
  }

  console.log(equationElements);
  console.log(stateFlags);
});

function getUserOperatorInput(e) {
  // Don't do any equations if user hasn't entered operands.
  if (
    (e.dataset.button === '=' && equationElements.secondOperand === '') ||
    equationElements.firstOperand === ''
  ) {
    return;
  }
  equationElements.currOperator = e.dataset.button;

  calculateResult();

  if (equationElements.currOperator === '=') {
    operatorValue.textContent = '';
  } else {
    operatorValue.textContent = equationElements.currOperator;
  }
}

function getUserNumberInput(e) {
  /* 
    If user presses number input after getting result and before pressing another
    operand, clear result screen and start new equation.
  */
  if (equationElements.currOperator === '=') {
    allClear();
  }
  // If user is inputting first operand.
  if (
    equationElements.currOperator === '' &&
    equationElements.secondOperand === ''
  ) {
    // Uses values of each number button stored in dataset-button.
    equationElements.firstOperand += e.dataset.button;
    resultScreen.textContent = parseFloat(equationElements.firstOperand);

    // If number all ready contains decimal point don't allow to input it any more.
    if (equationElements.firstOperand.includes('.')) {
      decimalButton.classList.remove('number');
    }
  } else {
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

function calculateResult() {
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
    resultScreen.textContent = result;

    /*
        If user presses operator again, use sum value of previous operation
        as new first operand.
      */
    [equationElements.firstOperand, equationElements.secondOperand] = [
      result,
      '',
    ];
  } else {
    resultScreen.textContent = `${parseFloat(equationElements.firstOperand)}`;
  }

  decimalButton.classList.add('number');
}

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

  // Return only two digits after decimal.
  if (result.toString().includes('.')) {
    return result.toFixed(2);
  } else {
    return result;
  }
}

function allClear() {
  for (let el in equationElements) {
    equationElements[el] = '';
  }

  equationElements.firstOperand = '';

  resultScreen.textContent = '0';
  operatorValue.textContent = '';
  decimalButton.classList.add('number');
}

function undoLastInput() {
  // If there is no second operand that means that user is working with first number now
  if (equationElements.secondOperand === '') {
    equationElements.firstOperand = equationElements.firstOperand
      .toString()
      .slice(0, -1);
  } else {
    equationElements.secondOperand = equationElements.secondOperand
      .toString()
      .slice(0, -1);
  }

  resultScreen.textContent = resultScreen.textContent.slice(0, -1);

  if (resultScreen.textContent === '' || resultScreen.textContent === '-') {
    allClear();
    return;
  }
}
