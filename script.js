/* ==========================================
   TYPING EFFECT (Hero Section)
   ========================================== */
const roles = [
  'AI Engineer',
  'Agent Architecture Specialist',
  'Speech Engineering Expert',
  'Automation Innovator',
];

const typedTextEl = document.querySelector('.typed-text');
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingDelay = 100;

function typeEffect() {
  const currentRole = roles[roleIndex];

  if (isDeleting) {
    typedTextEl.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedTextEl.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
  }

  let delay = isDeleting ? typingDelay / 2 : typingDelay;

  if (!isDeleting && charIndex === currentRole.length) {
    delay = 2000; // pause at end
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 500;
  }

  setTimeout(typeEffect, delay);
}

document.addEventListener('DOMContentLoaded', () => {
  if (typedTextEl) {
    setTimeout(typeEffect, 500);
  }
});

/* ==========================================
   MOBILE NAV TOGGLE
   ========================================== */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('active');
});

// Close nav on link click (mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

/* ==========================================
   ACTIVE NAV LINK ON SCROLL
   ========================================== */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

function updateActiveNav() {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navItems.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveNav);

/* ==========================================
   SCROLL REVEAL ANIMATIONS
   ========================================== */
function isInViewport(el) {
  const rect = el.getBoundingClientRect();
  return rect.top <= window.innerHeight - 80;
}

function revealOnScroll() {
  document.querySelectorAll('.fade-in').forEach(el => {
    if (isInViewport(el)) {
      el.classList.add('visible');
    }
  });
}

// Add fade-in class to relevant elements
document.addEventListener('DOMContentLoaded', () => {
  const elementsToAnimate = document.querySelectorAll(
    '.about-grid, .skills-grid, .projects-grid, .contact-grid, .hero-content'
  );

  elementsToAnimate.forEach(el => {
    if (!el.classList.contains('fade-in')) {
      el.classList.add('fade-in');
    }
  });

  revealOnScroll();
});

window.addEventListener('scroll', revealOnScroll);

/* ==========================================
   COUNTER ANIMATION (About Stats)
   ========================================== */
function animateCounters() {
  const counters = document.querySelectorAll('.stat-number');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    const current = parseInt(counter.textContent);
    if (current < target) {
      const increment = Math.ceil(target / 60);
      counter.textContent = Math.min(current + increment, target);
    }
  });
}

let countersAnimated = false;

function checkCounters() {
  const statsSection = document.querySelector('.about-stats');
  if (!countersAnimated && statsSection && isInViewport(statsSection)) {
    countersAnimated = true;
    const interval = setInterval(() => {
      animateCounters();
      const done = Array.from(document.querySelectorAll('.stat-number'))
        .every(c => parseInt(c.textContent) >= parseInt(c.getAttribute('data-target')));
      if (done) clearInterval(interval);
    }, 30);
  }
}

window.addEventListener('scroll', checkCounters);
document.addEventListener('DOMContentLoaded', checkCounters);

/* ==========================================
   SKILL BAR ANIMATION
   ========================================== */
let skillBarsAnimated = false;

function animateSkillBars() {
  if (skillBarsAnimated) return;
  const skillSection = document.querySelector('.skills-grid');
  if (!skillSection || !isInViewport(skillSection)) return;

  skillBarsAnimated = true;
  document.querySelectorAll('.skill-bar-fill').forEach(bar => {
    const percent = bar.getAttribute('data-percent');
    bar.style.width = percent + '%';
  });
}

window.addEventListener('scroll', animateSkillBars);
document.addEventListener('DOMContentLoaded', animateSkillBars);

/* ==========================================
   CONTACT FORM (Client-side validation + placeholder handler)
   ========================================== */
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      alert('Please fill in all required fields.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    // Simulate sending the message
    const btn = contactForm.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;

    setTimeout(() => {
      alert('Thank you! Your message has been sent successfully. I\'ll get back to you soon.');
      contactForm.reset();
      btn.innerHTML = originalText;
      btn.disabled = false;
    }, 1500);
  });
}