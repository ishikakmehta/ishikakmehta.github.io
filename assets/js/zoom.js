const dialog = document.querySelector('dialog');
const view = dialog.querySelector('.viewport');
const image = view.querySelector('img');
const levels = [1, 1.5, 2, 3, 4, 6, 8];
let level = 0;

function scale(next, x = view.clientWidth / 2, y = view.clientHeight / 2) {
  const left = (view.scrollLeft + x) / image.clientWidth;
  const top = (view.scrollTop + y) / image.clientHeight;

  level = Math.min(levels.length - 1, Math.max(0, next));
  image.style.width = level ? `${levels[level] * 100}%` : '';
  image.style.height = level ? 'auto' : '';
  image.style.cursor = level ? 'zoom-out' : 'zoom-in';

  dialog.querySelector('[data-scale="-1"]').disabled = !level;
  dialog.querySelector('[data-scale="1"]').disabled = level === levels.length - 1;
  view.scrollTo(level ? left * image.clientWidth - x : 0, level ? top * image.clientHeight - y : 0);
}

document.querySelectorAll('.zoom').forEach((button) => {
  button.onclick = () => {
    const source = button.querySelector('img');
    image.src = source.src;
    image.alt = source.alt;
    dialog.showModal();
    scale(0);
  };
});

dialog.querySelectorAll('[data-scale]').forEach((button) => {
  button.onclick = () => scale(level + Number(button.dataset.scale));
});

dialog.querySelector('[data-fit]').onclick = () => scale(0);
dialog.querySelector('[data-close]').onclick = () => dialog.close();
dialog.onclick = (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
};

image.onclick = (event) => {
  if (level) {
    scale(0);
    return;
  }

  const width = view.clientWidth;
  const height = view.clientHeight;
  const ratio = Math.min(width / image.naturalWidth, height / image.naturalHeight);
  const x = event.offsetX;
  const y = event.offsetY;
  const focusX = (x - (width - image.naturalWidth * ratio) / 2) / (image.naturalWidth * ratio);
  const focusY = (y - (height - image.naturalHeight * ratio) / 2) / (image.naturalHeight * ratio);

  scale(width < 650 ? 4 : 1);
  view.scrollTo(focusX * image.clientWidth - x, focusY * image.clientHeight - y);
};
