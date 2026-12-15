// Hotel Vistara White Palace — main.js
// Paste the booking page address between the quotes. It applies to every page.
// While empty, the Book Now buttons open the Contact page.
var BOOKING_URL = 'https://booking.tpms24x7.com/home?Token=book_446e22b9-b591-420f-9afa-1fa14e78d218';

document.addEventListener('DOMContentLoaded', function () {

  if (BOOKING_URL) {
    document.querySelectorAll('[data-book]').forEach(function (a) {
      a.href = BOOKING_URL;
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }

  // Sticky header shadow on scroll
  var header = document.getElementById('siteHeader');
  function onScroll() {
    if (window.scrollY > 40) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  // Mobile nav drawer
  var mobileNav = document.getElementById('mobileNav');
  var navToggle = document.getElementById('navToggle');
  var navClose = document.getElementById('navClose');

  function openNav() { mobileNav.classList.add('is-open'); document.body.style.overflow = 'hidden'; }
  function closeNav() { mobileNav.classList.remove('is-open'); document.body.style.overflow = ''; }

  if (navToggle) navToggle.addEventListener('click', openNav);
  if (navClose) navClose.addEventListener('click', closeNav);
  mobileNav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeNav);
  });

  // Reveal on scroll
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Hero image slider
  var slides = document.querySelectorAll('.hero-slide');
  var dots = document.querySelectorAll('#heroDots button');
  var captions = ['Grand Opening — Bengaluru', 'Reception & Lounge', 'Rooms & Suites'];
  var heroCaption = document.getElementById('heroCaption');
  var current = 0;
  var slideTimer;

  function goToSlide(i) {
    slides.forEach(function (s) { s.classList.remove('is-active'); });
    dots.forEach(function (d) { d.classList.remove('is-active'); });
    slides[i].classList.add('is-active');
    dots[i].classList.add('is-active');
    if (heroCaption) heroCaption.textContent = captions[i] || captions[0];
    current = i;
  }

  function nextSlide() { goToSlide((current + 1) % slides.length); }

  if (slides.length) {
    slideTimer = setInterval(nextSlide, 6000);
    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        clearInterval(slideTimer);
        goToSlide(parseInt(dot.getAttribute('data-slide'), 10));
        slideTimer = setInterval(nextSlide, 6000);
      });
    });
  }

  // Footer year
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Enquiry bar (quick availability) — opens the booking page; the chosen dates are not passed on
  var enquiryBar = document.getElementById('enquiryBar');
  if (enquiryBar) {
    enquiryBar.addEventListener('submit', function (e) {
      e.preventDefault();
      if (BOOKING_URL) window.open(BOOKING_URL, '_blank', 'noopener');
      else document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Contact form — front-end only until connected to email/CRM backend
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = contactForm.querySelector('button[type="submit"]');
      var original = btn.textContent;
      btn.textContent = 'Thank You — We Will Be In Touch';
      btn.disabled = true;
      setTimeout(function () {
        btn.textContent = original;
        btn.disabled = false;
        contactForm.reset();
      }, 3200);
    });
  }
});
