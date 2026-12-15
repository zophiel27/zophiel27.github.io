// Opens project screenshots in a viewer. Without JavaScript the links open the image itself.

const viewer = document.querySelector('#viewer');
const image = viewer.querySelector('img');
const caption = viewer.querySelector('p');

let shots = [];
let current = 0;

function show(index) {
  current = (index + shots.length) % shots.length;
  const link = shots[current];
  const { alt } = link.querySelector('img');
  image.src = link.href;
  image.alt = alt;
  caption.textContent = `${alt} (${current + 1} of ${shots.length})`;
}

for (const gallery of document.querySelectorAll('.shots, .phones')) {
  const links = [...gallery.querySelectorAll('a')];
  links.forEach((link, index) => {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      shots = links;
      show(index);
      viewer.showModal();
    });
  });
}

viewer.querySelector('#previous').addEventListener('click', () => show(current - 1));
viewer.querySelector('#next').addEventListener('click', () => show(current + 1));
viewer.querySelector('#close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', (event) => {
  if (event.target === viewer) viewer.close();
});
viewer.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') show(current - 1);
  if (event.key === 'ArrowRight') show(current + 1);
});
