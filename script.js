let display = document.getElementById('display');
let historyList = document.getElementById('history-list');
let expression = '';
let history = [];

function appendToDisplay(value) {
    expression += value;
    updateDisplay();
}

function clearDisplay() {
    expression = '';
    updateDisplay();
}

function updateDisplay() {
    display.textContent = expression || '0';
}

function calculate() {
    try {
        const result = eval(expression);
        history.push(`${expression} = ${result}`);
        expression = result.toString();
        updateDisplay();
        updateHistory();
    } catch (error) {
        display.textContent = 'Error';
        expression = '';
        setTimeout(clearDisplay, 1000);
    }
}

function updateHistory() {
    historyList.innerHTML = history.map(item => `<p class="text-sm">${item}</p>`).join('');
}

document.addEventListener('keydown', (event) => {
    const key = event.key;
    if (/[0-9]/.test(key)) {
        appendToDisplay(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        appendToDisplay(key);
    } else if (key === '.') {
        appendToDisplay('.');
    } else if (key === 'Enter') {
        event.preventDefault();
        calculate();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearDisplay();
    } else if (key === '(' || key === ')') {
        appendToDisplay(key);
    } else if (key === 'Backspace') {
        expression = expression.slice(0, -1);
        updateDisplay();
    }
});