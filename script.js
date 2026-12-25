async function advanceScene(current, next) {
  current.inert = true;
  current.classList.add('fade-out');
  await Promise.allSettled(current.getAnimations().map(animation => animation.finished));

  current.hidden = true;
  next.hidden = false;
  const nextButton = next.querySelector('button');
  if (nextButton) nextButton.focus();
}

const intro = document.querySelector('.intro');
const intro1 = document.querySelector('.intro-1');
const intro2 = document.querySelector('.intro-2');
const gifting = document.querySelector('.gifting');

document.querySelector('.continue').addEventListener('click', () => {
  advanceScene(intro1, intro2);
});

document.querySelector('.start-gifting').addEventListener('click', () => {
  advanceScene(intro, gifting);
});

const outro = document.querySelector('.outro');

document.querySelectorAll('.gift').forEach(gift => {
  const modal = document.getElementById(gift.getAttribute('aria-controls'));

  gift.addEventListener('click', () => {
    if (!gift.classList.contains('opened')) {
      gift.classList.add('opened');
      if (!document.querySelector('.gift:not(.opened)')) {
        modal.addEventListener('close', () => outro.showModal(), { once: true });
      }
    }

    modal.showModal();
  });
});

document.querySelectorAll('.modals dialog').forEach(modal => {
  modal.addEventListener('click', event => {
    // The form fills the card, so only a backdrop click targets the dialog itself.
    if (event.target === modal) modal.close();
  });
});
