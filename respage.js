// ===== Hamburger Menu Toggle =====

const burgerBtn = document.querySelector('.menu-burger');
const menu = document.querySelector('.menu-list');
burgerBtn.addEventListener('click', () => {
  burgerBtn.classList.toggle('active');
  menu.classList.toggle('active');
});

// ==== Close menu on mobile after selecting item ====
document.querySelectorAll('.menu-link').forEach(link => {
  link.addEventListener('click', () => {
    burgerBtn.classList.remove('active');
    menu.classList.remove('active');
  });
});

// ===== Frosted Navbar Scroll Behavior =====

const frostedbar = document.querySelector('.frostedbar');
const sections = document.querySelectorAll('section');
const menuLinks = document.querySelectorAll('.menu-link');

window.addEventListener('scroll', () => {
  // Responsive nav background on scroll
  frostedbar.classList.toggle('scrolled', window.scrollY > 37);

  // Section highlight logic
  let currentSection = '';
  sections.forEach(sec => {
    const secTop = sec.offsetTop;
    const secHeight = sec.clientHeight;
    if (pageYOffset >= (secTop - 176)) {
      currentSection = sec.getAttribute('id');
    }
  });
  menuLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
});

// ==== Smooth Scroll for local links ====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e){
    e.preventDefault();
    const destinationId = this.getAttribute('href');
    const destinationEl = document.querySelector(destinationId);
    if (destinationEl) {
      window.scrollTo({
        top: destinationEl.offsetTop - 71,
        behavior: 'smooth'
      });
    }
  });
});
