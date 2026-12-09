/* WEBLITEX — main.js (redesign v2)
   Mobile menu + contact form confirmation only. No frameworks. */

document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  if (menuToggle && mobileMenu) {
    function closeMenu() {
      mobileMenu.classList.remove('active');
      menuToggle.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
    menuToggle.addEventListener('click', (e) => {
      e.preventDefault();
      const isOpen = mobileMenu.classList.toggle('active');
      menuToggle.classList.toggle('active', isOpen);
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    mobileMenu.querySelectorAll('.m-link').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
    document.addEventListener('click', (e) => {
      if (!mobileMenu.contains(e.target) && !menuToggle.contains(e.target)) closeMenu();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  // Contact form: show a confirmation line on submit
  const form = document.getElementById('contactForm');
  const ok = document.getElementById('formMessage');
  const btn = document.getElementById('submitBtn');
  if (form && ok) {
    form.addEventListener('submit', () => {
      ok.classList.add('show');
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Sending…';
        setTimeout(() => {
          btn.disabled = false;
          btn.textContent = 'Send Message';
        }, 4000);
      }
    });
  }

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

/* Content protection (images/logo/text) — see protect.js */
(function () {
  var s = document.createElement('script');
  s.src = 'protect.js?v=20261209b';
  s.defer = true;
  document.head.appendChild(s);
})();
