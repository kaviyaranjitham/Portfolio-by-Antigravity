/* ─── NAVBAR SCROLL ──────────────────────────── */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Sticky nav style
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active nav link highlight
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) current = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
});

/* ─── MOBILE HAMBURGER ───────────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinksContainer = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinksContainer.classList.toggle('open');
});

// Close mobile nav on link click
navLinksContainer.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinksContainer.classList.remove('open'));
});

/* ─── TYPEWRITER EFFECT ──────────────────────── */
const phrases = [
  'Full Stack Developer',
  'IoT Enthusiast',
  'Problem Solver',
  'Competitive Programmer',
  'Spring Boot Developer',
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typewriterEl = document.getElementById('typewriter');

function type() {
  const currentPhrase = phrases[phraseIndex];

  if (isDeleting) {
    typewriterEl.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typewriterEl.textContent = currentPhrase.substring(0, charIndex + 1);
    charIndex++;
  }

  let delay = isDeleting ? 60 : 100;

  if (!isDeleting && charIndex === currentPhrase.length) {
    delay = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 400;
  }

  setTimeout(type, delay);
}

type();

/* ─── FLOATING PARTICLES ─────────────────────── */
const particleContainer = document.getElementById('particles');
const PARTICLE_COUNT = 30;
const COLORS = ['#8b5cf6', '#06b6d4', '#ec4899', '#10b981', '#f59e0b'];

function createParticle() {
  const particle = document.createElement('div');
  particle.classList.add('particle');

  const size = Math.random() * 4 + 2;
  const color = COLORS[Math.floor(Math.random() * COLORS.length)];
  const left = Math.random() * 100;
  const duration = Math.random() * 15 + 10;
  const delay = Math.random() * 10;

  particle.style.cssText = `
    width: ${size}px;
    height: ${size}px;
    background: ${color};
    left: ${left}%;
    animation-duration: ${duration}s;
    animation-delay: -${delay}s;
    box-shadow: 0 0 ${size * 2}px ${color};
  `;

  particleContainer.appendChild(particle);
}

for (let i = 0; i < PARTICLE_COUNT; i++) createParticle();

/* ─── SCROLL REVEAL ──────────────────────────── */
const revealElements = document.querySelectorAll(
  '.glass-card, .section-header, .timeline-item, .achievement-card, .cert-card'
);

revealElements.forEach((el, i) => {
  el.classList.add('reveal');
  // Stagger siblings
  const siblings = el.parentElement.querySelectorAll('.reveal');
  const idx = Array.from(siblings).indexOf(el);
  if (idx === 1) el.classList.add('reveal-delay-1');
  if (idx === 2) el.classList.add('reveal-delay-2');
  if (idx === 3) el.classList.add('reveal-delay-3');
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

/* ─── CGPA BAR ANIMATION ─────────────────────── */
const barFills = document.querySelectorAll('.bar-fill');
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = entry.target;
      const width = target.style.width;
      target.style.width = '0';
      requestAnimationFrame(() => {
        setTimeout(() => { target.style.width = width; }, 100);
      });
      barObserver.unobserve(target);
    }
  });
}, { threshold: 0.5 });

barFills.forEach(bar => barObserver.observe(bar));

/* ─── CONTACT FORM ───────────────────────────── */
function handleSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('submit-btn');
  const status = document.getElementById('form-status');

  btn.textContent = 'Sending…';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = '✓ Message Sent!';
    status.textContent = 'Thanks for reaching out! I\'ll get back to you soon.';
    status.style.color = '#10b981';
    e.target.reset();

    setTimeout(() => {
      btn.textContent = 'Send Message 🚀';
      btn.disabled = false;
      status.textContent = '';
    }, 4000);
  }, 1200);
}

/* ─── SMOOTH ANCHOR SCROLL ───────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ─── SKILL CHIP HOVER RIPPLE ────────────────── */
document.querySelectorAll('.skill-chip').forEach(chip => {
  chip.addEventListener('mouseenter', function () {
    this.style.transform = 'translateY(-3px) scale(1.04)';
  });
  chip.addEventListener('mouseleave', function () {
    this.style.transform = '';
  });
});

/* ─── STATS COUNTER ANIMATION ────────────────── */
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 1500;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.floor(eased * target);
    el.textContent = value + suffix;
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target + suffix;
  };
  requestAnimationFrame(step);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.stat-number');
      nums.forEach(num => {
        const text = num.textContent.trim();
        if (text.includes('+')) animateCounter(num, parseInt(text), '+');
        else if (text.includes('.')) {
          // Float like 8.06
          let start = 0;
          const target = parseFloat(text);
          const duration = 1500;
          const step = (timestamp) => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            num.textContent = (eased * target).toFixed(2);
            if (progress < 1) requestAnimationFrame(step);
            else num.textContent = target.toFixed(2);
          };
          requestAnimationFrame(step);
        } else {
          animateCounter(num, parseInt(text));
        }
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

/* ─── CURSOR GLOW ────────────────────────────── */
const cursorGlow = document.createElement('div');
cursorGlow.style.cssText = `
  position: fixed;
  width: 300px;
  height: 300px;
  pointer-events: none;
  z-index: 0;
  background: radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%);
  transform: translate(-50%, -50%);
  transition: opacity 0.3s ease;
  border-radius: 50%;
`;
document.body.appendChild(cursorGlow);

document.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top = e.clientY + 'px';
});

/* ─── PROJECT CARD TILT ──────────────────────── */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotateX = -(y / rect.height) * 6;
    const rotateY = (x / rect.width) * 6;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

console.log('%c👩‍💻 Kaviya S — Portfolio', 'font-size:20px; font-weight:bold; color:#8b5cf6;');
console.log('%c Built with ❤️ using HTML, CSS & Vanilla JS', 'font-size:13px; color:#06b6d4;');
