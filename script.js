const display = document.getElementById('result');
const historyDisplay = document.getElementById('history-display');
const historyList = document.getElementById('history-list');

// Keyboard Support (Bonus)
document.addEventListener('keydown', (e) => {
    if (e.key >= 0 && e.key <= 9) appendNumber(e.key);
    if (['+', '-', '*', '/'].includes(e.key)) appendOperator(e.key);
    if (e.key === 'Enter' || e.key === '=') calculate();
    if (e.key === 'Backspace') deleteLast();
    if (e.key === 'Escape') clearDisplay();
});

function appendNumber(num) {
    if (display.value === '0') display.value = num;
    else display.value += num;
}

function appendOperator(op) {
    const last = display.value.slice(-1);
    if (['+', '-', '*', '/'].includes(last)) {
        display.value = display.value.slice(0, -1) + op;
    } else if (display.value !== "") {
        display.value += op;
    }
}

function clearDisplay() {
    display.value = '';
    historyDisplay.innerText = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let expression = display.value;
        let result = eval(expression);
        
        // Update Displays
        historyDisplay.innerText = expression;
        display.value = result;

        // Add to History List (Bonus)
        let li = document.createElement('li');
        li.innerText = `${expression} = ${result}`;
        historyList.prepend(li);
    } catch {
        display.value = "Error";
    }
}