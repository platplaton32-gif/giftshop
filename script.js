document.querySelectorAll('.hero-arrow, .catalog-btn, .hero-chat').forEach((btn) => {
  btn.addEventListener('click', () => btn.classList.add('pressed'));
});
