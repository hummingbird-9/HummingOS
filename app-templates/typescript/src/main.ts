import { greet, formatCount } from './greet';

const output = document.getElementById('output');
const button = document.getElementById('count') as HTMLButtonElement | null;
if (output) output.textContent = greet('HummingOS');

let count = 0;
button?.addEventListener('click', () => {
  count += 1;
  if (button) button.textContent = formatCount(count);
});
