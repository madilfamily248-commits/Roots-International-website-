/* Roots International Schools — Interactive Features */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initScrollEffects();
  initCounters();
  initCampusTabs();
  initAdmissionForm();
  initRevealAnimations();
});

/* ----- Sticky Header & Mobile Nav ----- */
function initNavigation() {
  const header = document.getElementById('header');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav__link');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  });

  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    navToggle.classList.toggle('active');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.classList.remove('active');
    });
  });

  // Active link on scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });
}

/* ----- Smooth scroll offset ----- */
function initScrollEffects() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/* ----- Animated Counters ----- */
function initCounters() {
  const stats = document.querySelectorAll('.hero__stat strong[data-count]');
  let animated = false;

  const animateCounters = () => {
    if (animated) return;
    const heroStats = document.querySelector('.hero__stats');
    if (!heroStats) return;

    const rect = heroStats.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      animated = true;
      stats.forEach(stat => {
        const target = parseInt(stat.dataset.count, 10);
        const duration = 2000;
        const start = performance.now();

        const update = (now) => {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(eased * target);
          stat.textContent = current.toLocaleString() + (target >= 1000 ? '+' : '');
          if (progress < 1) requestAnimationFrame(update);
        };
        requestAnimationFrame(update);
      });
    }
  };

  window.addEventListener('scroll', animateCounters);
  animateCounters();
}

/* ----- Campus City Tabs ----- */
function initCampusTabs() {
  const tabs = document.querySelectorAll('.city-tab');
  const panels = document.querySelectorAll('.campus-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const city = tab.dataset.city;
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.querySelector(`[data-panel="${city}"]`)?.classList.add('active');
    });
  });
}

/* ----- Admission Form ----- */
function initAdmissionForm() {
  const form = document.getElementById('admissionForm');
  const note = document.getElementById('formNote');

  form?.addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('studentName');

    note.textContent = `Thank you, ${name}! Your inquiry has been received. Our admissions team will contact you within 2 business days.`;
    note.className = 'form-note success';
    form.reset();

    setTimeout(() => {
      note.textContent = '';
      note.className = 'form-note';
    }, 8000);
  });
}

/* ----- Scroll Reveal ----- */
function initRevealAnimations() {
  const revealElements = document.querySelectorAll(
    '.feature-card, .programme-card, .innovation-card, .news-card, .scholarship-card, .club-item'
  );

  revealElements.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach(el => observer.observe(el));
}
