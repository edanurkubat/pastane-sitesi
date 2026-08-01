/* js/modules/backToTop.js */
// Belirli bir scroll değerinden sonra "yukarı çık" butonunu gösterir.

export function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  const SCROLL_THRESHOLD = 400;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > SCROLL_THRESHOLD);
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}