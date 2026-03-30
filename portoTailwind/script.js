// Navbar Fixed on Scroll
window.onscroll = function () {
  const header = document.querySelector('header');
  const fixedNav = header.offsetTop;
  const toTop = document.querySelector('#to-top');

  if (window.pageYOffset > fixedNav) {
    header.classList.add('navbar-fixed');
    toTop.classList.remove('hidden');
    toTop.classList.add('flex');
  } else {
    header.classList.remove('navbar-fixed');
    toTop.classList.remove('flex');
    toTop.classList.add('hidden');
  }
};

// Hamburger Menu Toggle
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('#nav-menu');

function openMenu() {
  navMenu.classList.remove('hidden');
  hamburger.classList.add('is-open');
}

function closeMenu() {
  navMenu.classList.add('hidden');
  hamburger.classList.remove('is-open');
}

hamburger.addEventListener('click', function () {
  if (navMenu.classList.contains('hidden')) {
    openMenu();
  } else {
    closeMenu();
  }
});

// Close menu on nav link click (mobile)
const navLinks = document.querySelectorAll('#nav-menu a');
navLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    if (window.innerWidth < 1024) {
      closeMenu();
    }
  });
});

// Close menu on outside click
document.addEventListener('click', function (e) {
  if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
    if (!navMenu.classList.contains('hidden') && window.innerWidth < 1024) {
      closeMenu();
    }
  }
});

// Skill Bar Animation with IntersectionObserver
function animateSkillBars() {
  const skillBars = document.querySelectorAll('.skill-bar');

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const targetWidth = bar.getAttribute('data-width');
        const card = bar.closest('.skill-card');
        const percentEl = card.querySelector('.skill-percent');
        const targetNum = parseInt(percentEl.getAttribute('data-target'));

        // Animate bar width
        setTimeout(function () {
          bar.style.width = targetWidth;
        }, 200);

        // Animate counter
        let current = 0;
        const increment = targetNum / 60;
        const timer = setInterval(function () {
          current += increment;
          if (current >= targetNum) {
            current = targetNum;
            clearInterval(timer);
          }
          percentEl.textContent = Math.floor(current) + '%';
        }, 20);

        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });

  skillBars.forEach(function (bar) {
    observer.observe(bar);
  });
}

document.addEventListener('DOMContentLoaded', function () {
  animateSkillBars();
});
