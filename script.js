let currentOperand = '';
let previousOperand = '';
let operator = null;

const display = document.querySelector('#display');

function appendNumber(number){
    currentOperand += number;
    updateDisplay();
}

function chooseOperator(op){
    if(currentOperand === '')
        return;
    if(previousOperand !== '')
        compute();

    operator = op;
    previousOperand = currentOperand;
    currentOperand = '';
    updateDisplay();
}

function compute(){
    let result;
    const prev = parseFloat(previousOperand);
    const curr = parseFloat(currentOperand);

    if(isNaN(prev) || isNaN(curr))
        return;

    switch (operator){
        case '+':
            result = prev + curr;
            break;
        case '-':
            result = prev - curr;
            break;
        case '*':
            result = prev * curr;
            break;
        case '/':
            result = prev / curr;
            break;
        default:
            return;
    }

    currentOperand = (Math.round(result * 100) / 100).toString();
    operator = null;
    previousOperand = '';
    updateDisplay();
}

function updateDisplay(){
    if(currentOperand !== ''){
        display.textContent = currentOperand;
    }
    else{
        display.textContent = previousOperand;
    }
    
}

function clear(){
    currentOperand = '';
    previousOperand = '';
    operator = null;
    updateDisplay();
}

document.querySelectorAll('.numbersKeys').forEach(button => {
    button.addEventListener('click', () => appendNumber(button.textContent));
})

document.querySelectorAll('.operatorsKeys').forEach(button => {
    button.addEventListener('click', () => chooseOperator(button.textContent));
})

document.querySelector('#equals').addEventListener('click', () => compute());

document.querySelector('#clear').addEventListener('click',() => clear());