const display = document.getElementById('display');
let currentInput = '';
let operator = null;
let previousInput = '';
let resetDisplay = false;

function formatDisplay(value) {
    if (!value) return '';
    // Prevent long floating points like 0.1 + 0.2 = 0.30000000000000004
    if (value.includes('.')) {
        let parts = value.split('.');
        if(parts[1].length > 6) {
           return parseFloat(value).toFixed(6).replace(/\.?0+$/, '');
        }
    }
    return value;
}

function updateDisplay() {
    display.value = currentInput || previousInput || '0';
    
    // Add brief flash animation for typing feedback
    display.style.transform = 'scale(0.98)';
    setTimeout(() => {
        display.style.transform = 'scale(1)';
    }, 50);
}

function appendNumber(number) {
    if (resetDisplay) {
        currentInput = '';
        resetDisplay = false;
    }
    
    // Prevent multiple decimals
    if (number === '.' && currentInput.includes('.')) return;
    
    // Prevent too many numbers
    if (currentInput.replace('.', '').length >= 10) return;
    
    // Handle initial zero
    if (currentInput === '0' && number !== '.') {
        currentInput = number;
    } else {
        currentInput += number;
    }
    
    updateDisplay();
}

function appendOperator(op) {
    if (currentInput === '' && previousInput === '') return;
    
    if (currentInput !== '' && previousInput !== '') {
        calculate();
    }
    
    operator = op;
    if (currentInput !== '') {
        previousInput = currentInput;
    }
    currentInput = '';
    resetDisplay = false;
}

function calculate() {
    if (currentInput === '' || previousInput === '' || !operator) return;
    
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    
    if (isNaN(prev) || isNaN(current)) return;
    
    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                alert("¡No puedes dividir entre 0, fresita! 🍓");
                clearDisplay();
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }
    
    currentInput = String(result);
    currentInput = formatDisplay(currentInput);
    
    operator = null;
    previousInput = '';
    resetDisplay = true;
    updateDisplay();
}

function clearDisplay() {
    currentInput = '';
    previousInput = '';
    operator = null;
    resetDisplay = false;
    updateDisplay();
}

function deleteLast() {
    if (resetDisplay) {
        clearDisplay();
        return;
    }
    
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
}

// Keyboard support
document.addEventListener('keydown', (event) => {
    const key = event.key;
    
    if (/[0-9.]/.test(key)) {
        appendNumber(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        appendOperator(key);
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault(); // Prevent form submission if any
        calculate();
    } else if (key === 'Backspace') {
        deleteLast();
    } else if (key === 'Escape') {
        clearDisplay();
    }
});
