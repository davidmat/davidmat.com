const folds = [...document.querySelectorAll('.fold')];
const all = document.querySelector('.all');

const isOpen = (fold) => fold.getAttribute('aria-expanded') === 'true';
const allOpen = () => folds.every(isOpen);

function setOpen(fold, open) {
  fold.setAttribute('aria-expanded', open);
  all.textContent = allOpen() ? 'Show less' : 'Show everything';
}

// The folds are links, not <button>s, because a button can't wrap across lines.
for (const fold of folds) {
  fold.addEventListener('click', (event) => {
    event.preventDefault();
    setOpen(fold, !isOpen(fold));
  });
  fold.addEventListener('keydown', (event) => {
    if (event.key !== ' ') return;
    event.preventDefault();
    fold.click();
  });
}

all.addEventListener('click', () => {
  const open = !allOpen();
  for (const fold of folds) setOpen(fold, open);
});
