const buttonCount = 10;
const columns = 2;

const grid = document.querySelector('.counter-grid');
grid.style.gridTemplateColumns = `repeat(${columns}, 1fr)`;

const clickSound = new Audio('click.wav');
clickSound.preload = 'auto';

function playSound() {
  clickSound.currentTime = 0;
  clickSound.play().catch(error => {
    console.warn('Could not play sound:', error);
  });
}

const counters = [];

for (let i = 0; i < buttonCount; i++) {
  const button = document.createElement('button');
  button.className = 'button is-dark is-fullwidth is-large';
  button.textContent = '0';

  let pressTimer;
  let longPressTriggered = false;

  function decreaseCounter() {
    button.textContent = Math.max(0, Number(button.textContent) - 1);
  }

  button.addEventListener('click', () => {
    if (longPressTriggered) {
      longPressTriggered = false;
      return;
    }

    button.textContent = Number(button.textContent) + 1;
    playSound();
  });

  button.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;

    longPressTriggered = false;

    pressTimer = setTimeout(() => {
      longPressTriggered = true;
      decreaseCounter();
    }, 500);
  });

  button.addEventListener('pointerup', () => {
    clearTimeout(pressTimer);
  });

  button.addEventListener('pointerleave', () => {
    clearTimeout(pressTimer);
  });

  button.addEventListener('pointercancel', () => {
    clearTimeout(pressTimer);
  });

  button.addEventListener('contextmenu', (event) => {
    event.preventDefault();

    if (event.pointerType !== 'touch') {
      decreaseCounter();
    }
  });

  grid.appendChild(button);
  counters.push(button);
}

document.querySelector('#reset').addEventListener('click', () => {
  if (confirm('Zresetować wszystkie?')) {
    counters.forEach((counter) => counter.textContent = '0');
  }
});
