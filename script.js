
// script.js
const display = document.getElementById('resultado');
const botones = document.querySelectorAll('button[data-val]');
const btnIgual = document.getElementById('equals');
const btnClear = document.getElementById('clear');

// Añadir dígitos y operadores
botones.forEach(b => {
  b.addEventListener('click', () => {
    const val = b.getAttribute('data-val');
    const last = display.value.slice(-1);
    const operators = ['+', '-', '*', '/'];

    // Evitar operadores consecutivos o comenzar con operador (excepto '-')
    if (operators.includes(val)) {
      if (display.value === '' && val !== '-') return;
      if (operators.includes(last)) return;
    }

    display.value += val;
  });
});

// Calcular resultado
btnIgual.addEventListener('click', () => {
  if (!display.value) return;
  try {
    const cleaned = display.value.replace(/×/g, '*').replace(/÷/g, '/');
    // Evaluación básica con eval (suficiente para operaciones simples)
    const res = eval(cleaned);
    display.value = String(res);
  } catch (e) {
    display.value = 'Error';
  }
});

// Limpiar
btnClear.addEventListener('click', () => {
  display.value = '';
  display.placeholder = '0';
});

// Soporte de teclado
document.addEventListener('keydown', (e) => {
  const allowed = '0123456789+-*/.';
  if (allowed.includes(e.key)) {
    const last = display.value.slice(-1);
    const operators = ['+', '-', '*', '/'];
    if (operators.includes(e.key) && (display.value === '' && e.key !== '-')) {
      e.preventDefault();
      return;
    }
    if (operators.includes(e.key) && operators.includes(last)) {
      e.preventDefault();
      return;
    }
    display.value += e.key;
  } else if (e.key === 'Enter') {
    e.preventDefault();
    btnIgual.click();
  } else if (e.key === 'Backspace') {
    e.preventDefault();
    display.value = display.value.slice(0, -1);
  } else if (e.key.toLowerCase() === 'c') {
    e.preventDefault();
    btnClear.click();
  }
});
