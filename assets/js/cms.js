// The toy CMS in the hero: edit the content, publish it, and the game updates.

const form = document.querySelector('.cms');
const game = document.querySelector('.game');
const reward = form.querySelector('output');
const publish = form.querySelector('.publish');

const EVENTS = {
  treasure: { title: 'Treasure Cove', sky: '#8fdcf2', sun: '#fff3b8', far: '#5bb9cf', near: '#f5cf7a', ground: '#e0a94e', ink: '#1a1712' },
  ice: { title: 'Frozen Peak', sky: '#b9d3ff', sun: '#ffffff', far: '#7fa4e6', near: '#f4f8ff', ground: '#cddcf7', ink: '#1a1712' },
  lava: { title: 'Lava Climb', sky: '#54213f', sun: '#ff9a3d', far: '#7c2d4a', near: '#3a1730', ground: '#ff6a2b', ink: '#ffffff' },
};

let draft = { event: 'treasure', reward: 200 };
let live = { ...draft };

const part = (name) => game.querySelector(`[data-part="${name}"]`);

function drawGame() {
  const event = EVENTS[live.event];
  for (const name of ['sky', 'sun', 'far', 'near', 'ground']) part(name).setAttribute('fill', event[name]);
  for (const prop of game.querySelectorAll('[data-prop]')) {
    prop.style.display = prop.dataset.prop === live.event ? '' : 'none';
  }
  part('title').textContent = event.title;
  part('title').setAttribute('fill', event.ink);
  part('reward').textContent = live.reward;
}

function drawForm() {
  reward.textContent = draft.reward;
  const changed = draft.event !== live.event || draft.reward !== live.reward;
  publish.disabled = !changed;
  publish.textContent = changed ? 'Publish to game' : 'Live in game';
}

form.addEventListener('change', (event) => {
  if (event.target.name === 'event') draft.event = event.target.value;
  drawForm();
});

for (const button of form.querySelectorAll('[data-step]')) {
  button.addEventListener('click', () => {
    draft.reward = Math.min(950, Math.max(50, draft.reward + Number(button.dataset.step)));
    drawForm();
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  live = { ...draft };
  drawGame();
  drawForm();
  game.classList.remove('updated');
  void game.offsetWidth; // restart the animation
  game.classList.add('updated');
});

form.reset();
drawGame();
drawForm();
