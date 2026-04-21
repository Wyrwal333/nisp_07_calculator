const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.textContent;

    if (value === 'C') {
      display.value = '';
    } else if (value === '=') {
      try {
        display.value = eval(display.value); // ⚠️ uproszczenie, nie do produkcji
      } catch {
        display.value = 'Error';
      }
    } else {
      display.value += value;
    }
  });
});
