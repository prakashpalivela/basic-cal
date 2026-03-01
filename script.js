let current = '0';
let previous = '';
let operator = null;
let shouldResetScreen = false;

const currentDisplay = document.getElementById('current');
const previousDisplay = document.getElementById('previous');

function updateDisplay() {
    currentDisplay.textContent = current;
    if (operator !== null) {
        previousDisplay.textContent = `${previous} ${operator}`;
    } else {
        previousDisplay.textContent = '';
    }
}

function appendNumber(num) {
    if (shouldResetScreen) {
        current = '';
        shouldResetScreen = false;
    }
    if (num === '0' && current === '0') return;
    if (current === '0' && num !== '.') {
        current = num;
    } else {
        current += num;
    }
    updateDisplay();
}

function appendDecimal(dec) {
    if (shouldResetScreen) {
        current = '0';
        shouldResetScreen = false;
    }
    if (current.includes(dec)) return;
    if (current === '0') {
        current = '0' + dec;
    } else {
        current += dec;
    }
    updateDisplay();
}

function appendOperator(op) {
    if (operator !== null && !shouldResetScreen) {
        calculate();
    }
    previous = current;
    operator = op;
    shouldResetScreen = true;
    updateDisplay();
}

function calculate() {
    if (operator === null || shouldResetScreen) return;
    
    let num1 = parseFloat(previous);
    let num2 = parseFloat(current);
    let result;

    switch (operator) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            if (num2 === 0) {
                current = 'Error';
                operator = null;
                updateDisplay();
                return;
            }
            result = num1 / num2;
            break;
        case '%':
            result = num1 % num2;
            break;
        default:
            return;
    }

    result = Math.round(result * 100000000) / 100000000;
    current = result.toString();
    operator = null;
    previousDisplay.textContent = '';
    updateDisplay();
    shouldResetScreen = true;
}

function clearDisplay() {
    current = '0';
    previous = '';
    operator = null;
    shouldResetScreen = false;
    updateDisplay();
}

function deleteLast() {
    if (shouldResetScreen) return;
    if (current.length === 1 || current === 'Error') {
        current = '0';
    } else {
        current = current.slice(0, -1);
    }
    updateDisplay();
}

document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (key >= '0' && key <= '9') {
        appendNumber(key);
    } else if (key === '.') {
        appendDecimal(key);
    } else if (key === '+') {
        appendOperator('+');
    } else if (key === '-') {
        appendOperator('-');
    } else if (key === '*') {
        appendOperator('*');
    } else if (key === '/') {
        event.preventDefault();
        appendOperator('/');
    } else if (key === '%') {
        appendOperator('%');
    } else if (key === 'Enter' || key === '=') {
        calculate();
    } else if (key === 'Escape') {
        clearDisplay();
    } else if (key === 'Backspace') {
        deleteLast();
    }
});