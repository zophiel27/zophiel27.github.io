// The toy golf CMS in the hero: edit the content, publish it, and the game updates.

const form = document.querySelector('.cms');
const game = document.querySelector('.game');
const prize = form.querySelector('output');
const publish = form.querySelector('.publish');

const COURSES = {
  seaside: { title: 'Seaside Links', sky: '#8fdcf2', sun: '#fff3b8', near: '#4da53a', fairway: '#6cc04a', green: '#a2e070', sand: '#f7e3a8' },
  desert: { title: 'Desert Dunes', sky: '#ffd09a', sun: '#fff4d6', near: '#eeb067', fairway: '#86bd4d', green: '#b5e070', sand: '#fbe3b0' },
  alpine: { title: 'Alpine Green', sky: '#c3daff', sun: '#ffffff', near: '#3f8a63', fairway: '#58b06a', green: '#97e094', sand: '#f3e6bf' },
};

let draft = { course: 'seaside', prize: 200 };
let live = { ...draft };

const part = (name) => game.querySelector(`[data-part="${name}"]`);

function drawGame() {
  const course = COURSES[live.course];
  for (const name of ['sky', 'sun', 'near', 'fairway', 'green', 'sand']) part(name).setAttribute('fill', course[name]);
  for (const prop of game.querySelectorAll('[data-prop]')) {
    prop.classList.toggle('away', prop.dataset.prop !== live.course);
  }
  part('title').textContent = course.title;
  countTo(live.prize);
}

// Rolls the prize on the phone up or down to its new value.
const still = window.matchMedia('(prefers-reduced-motion: reduce)');
let shown = live.prize;
let counting = 0;
function countTo(target) {
  cancelAnimationFrame(counting);
  const from = shown;
  const began = performance.now();
  const step = (now) => {
    const t = still.matches ? 1 : Math.min(Math.max((now - began) / 600, 0), 1);
    shown = Math.round(from + (target - from) * (1 - (1 - t) ** 3));
    part('prize').textContent = shown;
    if (t < 1) counting = requestAnimationFrame(step);
  };
  step(began);
}

function drawForm() {
  prize.textContent = draft.prize;
  const changed = draft.course !== live.course || draft.prize !== live.prize;
  publish.disabled = !changed;
  publish.textContent = changed ? 'Publish to game' : 'Live in game';
}

// The ball flies in from the bottom left and lands beside the hole.
function hitBall(delay = 0) {
  if (still.matches) return;
  const frames = [];
  for (let i = 0; i <= 20; i++) {
    const left = 1 - i / 20;
    const x = -120 * left;
    const y = 50 * left - 4 * 150 * left * (1 - left);
    frames.push({ transform: `translate(${x}px, ${y}px)` });
  }
  part('ball').animate(frames, { duration: 1100, delay, fill: 'backwards', easing: 'cubic-bezier(0.3, 0.5, 0.4, 1)' });
}

form.addEventListener('change', (event) => {
  if (event.target.name === 'course') draft.course = event.target.value;
  drawForm();
});

for (const button of form.querySelectorAll('[data-step]')) {
  button.addEventListener('click', () => {
    draft.prize = Math.min(950, Math.max(50, draft.prize + Number(button.dataset.step)));
    drawForm();
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  live = { ...draft };
  drawGame();
  drawForm();
  hitBall();
  if (!still.matches) {
    game.animate(
      [{ transform: 'none' }, { transform: 'scale(1.035) rotate(1deg)' }, { transform: 'none' }],
      { duration: 500, easing: 'ease-in-out' },
    );
  }
});

form.reset();
drawGame();
drawForm();
hitBall(900);
