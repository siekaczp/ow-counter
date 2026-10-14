const buttonCount = 10;
const columns = 2;

const grid = document.querySelector('.counter-grid');
grid.style.gridTemplateColumns = `repeat(${columns}, 1fr)`;

const counters = [];

for (let i = 0; i < buttonCount; i++) {
  const button = document.createElement('button');
  button.className = 'button is-dark is-fullwidth is-large';
  button.textContent = '0';

  button.addEventListener('click', () => {
    button.textContent = Number(button.textContent) + 1;
  });

  grid.appendChild(button);
  counters.push(button);
}

document.querySelector('#reset').addEventListener('click', () => {
  if (confirm('Zresetować wszystkie?')) {
    counters.forEach((counter) => counter.textContent = '0');
  }
});
