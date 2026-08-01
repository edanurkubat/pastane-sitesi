// js/modules/scrollAnimation.js
// Intersection Observer API kullanarak, ekrana giren [data-reveal] elementlerine
// "revealed" class'ı ekler. Kütüphane gerektirmeyen, performanslı bir yöntemdir.

export function initScrollAnimation() {
  const revealElements = document.querySelectorAll('.reveal');
  if (!revealElements.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target); // bir kez animasyon oynasın, tekrar tekrar tetiklenmesin
        }
      });
    },
    {
      threshold: 0.15, // element %15 görünür olunca tetiklen
      rootMargin: '0px 0px -60px 0px'
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}