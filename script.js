/* ============================================================
   PORTFOLIO — script.js (v3 · Modern Editorial)
   ============================================================ */

/* ─── 1. Nav scroll state ─── */
const nav = document.getElementById('nav');

const handleNavScroll = () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
};

window.addEventListener('scroll', handleNavScroll, { passive: true });
handleNavScroll();

/* ─── 2. Mobile menu ─── */
const burger     = document.getElementById('navBurger');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen     = false;

const toggleMenu = (force) => {
  menuOpen = force !== undefined ? force : !menuOpen;
  burger.classList.toggle('active', menuOpen);
  mobileMenu.classList.toggle('open', menuOpen);
  burger.setAttribute('aria-expanded', String(menuOpen));
  mobileMenu.setAttribute('aria-hidden', String(!menuOpen));
  document.body.style.overflow = menuOpen ? 'hidden' : '';
};

burger.addEventListener('click', () => toggleMenu());

mobileMenu.querySelectorAll('.mobile-menu__link').forEach(link => {
  link.addEventListener('click', () => toggleMenu(false));
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menuOpen) toggleMenu(false);
});

/* ─── 3. Scroll reveal (IntersectionObserver) ─── */
const revealTargets = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealTargets.forEach(el => revealObserver.observe(el));

/* ─── 4. Skill bar animation ─── */
const skillBars = document.querySelectorAll('.skill-row__fill');

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        skillObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.4 }
);

skillBars.forEach(bar => skillObserver.observe(bar));

/* ─── 5. Active nav link on scroll ─── */
const sections  = document.querySelectorAll('section[id], .contact[id]');
const navLinks  = document.querySelectorAll('.nav__link');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === `#${entry.target.id}`
          );
        });
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);

sections.forEach(s => sectionObserver.observe(s));

/* ─── 6. Contact form ─── */
const contactForm = document.getElementById('contactForm');
const submitBtn   = document.getElementById('submitBtn');
const feedback    = document.getElementById('formFeedback');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(contactForm));
    const required = ['name', 'email', 'subject', 'message'];
    const empty = required.find(k => !data[k]?.trim());

    if (empty) {
      showFeedback('Por favor rellena todos los campos.', 'error');
      return;
    }

    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRx.test(data.email)) {
      showFeedback('Introduce un email válido.', 'error');
      return;
    }

    submitBtn.disabled  = true;
    submitBtn.textContent = 'Enviando…';

    await new Promise(r => setTimeout(r, 1200));

    submitBtn.disabled  = false;
    submitBtn.textContent = 'Enviar mensaje ↗';
    contactForm.reset();
    showFeedback('¡Mensaje enviado! Te respondo pronto.', 'success');
  });
}

function showFeedback(msg, type) {
  feedback.textContent = msg;
  feedback.className   = `form-feedback ${type}`;
  setTimeout(() => {
    feedback.textContent = '';
    feedback.className   = 'form-feedback';
  }, 5000);
}

/* ─── 7. Smooth scroll for anchor links ─── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* ─── 8. Subtle tilt on project images ─── */
if (window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.proj__image').forEach(img => {
    img.addEventListener('mousemove', (e) => {
      const { left, top, width, height } = img.getBoundingClientRect();
      const x = ((e.clientX - left) / width  - 0.5) * 5;
      const y = ((e.clientY - top)  / height - 0.5) * -5;
      img.style.transform = `perspective(800px) rotateX(${y}deg) rotateY(${x}deg)`;
    });
    img.addEventListener('mouseleave', () => {
      img.style.transform = '';
    });
  });
}
