const display = document.getElementById('display');
const historyList = document.getElementById('historyList');

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = '';
}

// Keyboard input support
document.addEventListener('keydown', function (e) {
  const key = e.key;

  // Numbers and operators
  if (!isNaN(key) || ['+', '-', '*', '/', '.'].includes(key)) {
    appendValue(key === '*' ? '×' : key === '/' ? '÷' : key);
  } else if (key === 'Enter' || key === '=') {
    e.preventDefault(); 
    calculate();
  } else if (key === 'Backspace') {
    display.value = display.value.slice(0, -1);
  } else if (key === 'Escape') {
    clearDisplay();
  }
});

function toggleTheme() {
  document.body.classList.toggle('dark');
}

function calculate() {
  if (!display.value) return;

  try {
    const currentInput = display.value;
    
    // Replace visual symbols (÷, ×) with JS operators (/, *)
    let expression = currentInput.replace(/÷/g, '/').replace(/×/g, '*');

  
    const result = new Function(`"use strict"; return (${expression})`)();

    // Check if result is a valid number
    if (result === undefined || isNaN(result)) throw new Error();

    // Update history - use backticks (``) for HTML strings
    const historyItem = document.createElement('li');
    historyItem.textContent = `${currentInput} = ${result}`;
    historyList.prepend(historyItem); // Adds newest to the top

    display.value = result;
  } catch (err) {
    display.value = 'Error';

    setTimeout(() => {
      if (display.value === 'Error') display.value = '';
    }, 1500);
  }
}