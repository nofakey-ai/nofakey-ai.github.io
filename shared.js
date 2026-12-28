// Mobile Menu Toggle
var navToggle = document.getElementById('navToggle');
var mobileMenu = document.getElementById('mobileMenu');
if (navToggle && mobileMenu) {
  navToggle.addEventListener('click', function () {
    var open = mobileMenu.classList.toggle('open');
    navToggle.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  mobileMenu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      mobileMenu.classList.remove('open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Navbar Scroll Shadow
var navEl = document.querySelector('nav');
if (navEl) {
  window.addEventListener('scroll', function () {
    if (window.scrollY > 36) navEl.classList.add('scrolled');
    else navEl.classList.remove('scrolled');
  });
}

// Scroll Reveal Animations
var revealEls = document.querySelectorAll('.reveal, .step, .blog-card, .contact-item, .about-visual');
if ('IntersectionObserver' in window && revealEls.length) {
  revealEls.forEach(function (el) { el.classList.add('reveal'); });
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealEls.forEach(function (el) { obs.observe(el); });
} else {
  revealEls.forEach(function (el) { el.classList.add('visible'); });
}
