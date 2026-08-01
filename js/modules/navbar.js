/* js/modules/navbar.js */
// Sticky header davranışı ve mobil hamburger menü kontrolü.

export function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggleBtn = document.getElementById('navbar-toggle');
  const nav = document.getElementById('navbar-nav');

  if (!navbar) return;

  // --- Sticky header: scroll'a göre class ekle/çıkar ---
  const SCROLL_THRESHOLD = 40;

  const handleScroll = () => {
    if (window.scrollY > SCROLL_THRESHOLD) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // sayfa yenilendiğinde mevcut konumu da kontrol et

  // --- Mobil hamburger menü ---
  if (toggleBtn && nav) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggleBtn.classList.toggle('active', isOpen);
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Bir linke tıklanınca menüyü otomatik kapat (mobilde)
    nav.querySelectorAll('.navbar__link').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        toggleBtn.classList.remove('active');
        toggleBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }
}