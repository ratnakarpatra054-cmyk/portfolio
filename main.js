/**
 * Ratnakar Patra — Portfolio JavaScript
 * Secure Vanilla JS: uses textContent / createElement only (no innerHTML with user data)
 * TODO(security): Connect contact form to a backend BFF over HTTPS with CSRF tokens and server-side validation
 */

'use strict';

/* ──────────────────────────────────────────────────────────
   1. NAVBAR — scroll behaviour + mobile menu
────────────────────────────────────────────────────────── */
(function initNavbar() {
  const navbar        = document.getElementById('navbar');
  const mobileBtn     = document.getElementById('mobile-menu-btn');
  const navLinks      = document.getElementById('nav-links');
  const allNavLinks   = navLinks.querySelectorAll('.nav-link');
  const sections      = document.querySelectorAll('section[id]');

  /* Scroll: add shadow + highlight active link */
  function onScroll() {
    if (window.scrollY > 10) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    /* Active nav link highlighting */
    let currentId = '';
    sections.forEach(section => {
      const top = section.offsetTop - 100;
      if (window.scrollY >= top) currentId = section.id;
    });
    allNavLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === '#' + currentId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    /* Scroll-to-top button */
    const scrollBtn = document.getElementById('scroll-top-btn');
    if (scrollBtn) {
      if (window.scrollY > 400) {
        scrollBtn.classList.add('visible');
      } else {
        scrollBtn.classList.remove('visible');
      }
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  /* Mobile menu toggle */
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      mobileBtn.classList.toggle('open', isOpen);
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
    });

    /* Close on link click */
    allNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileBtn.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });

    /* Close on outside click */
    document.addEventListener('click', e => {
      if (!navbar.contains(e.target)) {
        navLinks.classList.remove('open');
        mobileBtn.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* Scroll-to-top button */
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();


/* ──────────────────────────────────────────────────────────
   2. TYPED ROLE TEXT ANIMATION
────────────────────────────────────────────────────────── */
(function initTyped() {
  const el = document.getElementById('typed-role');
  if (!el) return;

  const roles = [
    'Data Scientist',
    'ML Engineer',
    'AI Enthusiast',
    'Python Developer',
    'Data Storyteller'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const TYPING_SPEED   = 90;
  const DELETING_SPEED = 50;
  const PAUSE_AFTER    = 2200;
  const PAUSE_BEFORE   = 400;

  function type() {
    const current = roles[roleIndex];

    if (isDeleting) {
      charIndex--;
    } else {
      charIndex++;
    }

    /* Safe: use textContent — no user data involved */
    el.textContent = current.substring(0, charIndex);

    let delay = isDeleting ? DELETING_SPEED : TYPING_SPEED;

    if (!isDeleting && charIndex === current.length) {
      delay = PAUSE_AFTER;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = PAUSE_BEFORE;
    }

    setTimeout(type, delay);
  }

  type();
})();


/* ──────────────────────────────────────────────────────────
   3. SCROLL-REVEAL ANIMATION
────────────────────────────────────────────────────────── */
(function initReveal() {
  const elements = document.querySelectorAll(
    '.section-header, .about-text, .about-highlights, .highlight-card, ' +
    '.skill-item, .tech-tag, .timeline-item, .project-card, ' +
    '.edu-card, .cert-card, .blog-card, .contact-info, .contact-form, ' +
    '.profile-card'
  );

  elements.forEach(el => el.classList.add('reveal'));

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          /* Stagger siblings slightly */
          const delay = (i % 4) * 80;
          setTimeout(() => entry.target.classList.add('visible'), delay);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    elements.forEach(el => observer.observe(el));
  } else {
    /* Fallback: show all immediately */
    elements.forEach(el => el.classList.add('visible'));
  }
})();


/* ──────────────────────────────────────────────────────────
   4. SKILLS TABS
────────────────────────────────────────────────────────── */
(function initSkillTabs() {
  const tabs   = document.querySelectorAll('.skill-tab');
  const panels = document.querySelectorAll('.skills-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      panels.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const panel = document.getElementById('panel-' + target);
      if (panel) {
        panel.classList.add('active');
        /* Trigger skill bar animation by forcing reflow */
        panel.querySelectorAll('.skill-fill').forEach(fill => {
          fill.style.width = '0';
          void fill.offsetWidth; /* reflow */
          fill.style.width = fill.parentElement.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  /* Animate bars for the initially active panel */
  const activePanel = document.querySelector('.skills-panel.active');
  if (activePanel) {
    activePanel.querySelectorAll('.skill-fill').forEach(fill => {
      fill.style.width = fill.style.getPropertyValue('--width');
    });
  }
})();


/* ──────────────────────────────────────────────────────────
   5. PROJECT FILTERS
────────────────────────────────────────────────────────── */
(function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projects   = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      projects.forEach(card => {
        const category = card.dataset.category;
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
})();


/* ──────────────────────────────────────────────────────────
   6. CONTACT FORM — client-side validation only
   TODO(security): Submit to a backend BFF over HTTPS with
   CSRF tokens, rate limiting, and server-side sanitization.
────────────────────────────────────────────────────────── */
(function initContactForm() {
  const form       = document.getElementById('contact-form');
  if (!form) return;

  const nameInput  = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const subjectInput = document.getElementById('contact-subject');
  const msgInput   = document.getElementById('contact-message');
  const submitBtn  = document.getElementById('form-submit-btn');
  const btnText    = document.getElementById('btn-text');
  const successEl  = document.getElementById('form-success');

  /* Allowed character sets (allowlist approach to input validation) */
  const NAME_REGEX    = /^[A-Za-z\u00C0-\u024F\s'\-]{2,100}$/;
  const EMAIL_REGEX   = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/;
  const SUBJECT_REGEX = /^[\w\s.,!?\-'"()\u00C0-\u024F]{2,200}$/;

  function showError(fieldId, message) {
    const errorEl = document.getElementById(fieldId + '-error');
    const inputEl = document.getElementById('contact-' + fieldId);
    if (errorEl) errorEl.textContent = message; /* safe: textContent */
    if (inputEl) inputEl.classList.add('error');
  }

  function clearError(fieldId) {
    const errorEl = document.getElementById(fieldId + '-error');
    const inputEl = document.getElementById('contact-' + fieldId);
    if (errorEl) errorEl.textContent = '';
    if (inputEl) inputEl.classList.remove('error');
  }

  /* Live validation on blur */
  nameInput.addEventListener('blur', () => {
    const val = nameInput.value.trim();
    if (!val) {
      showError('name', 'Name is required.');
    } else if (!NAME_REGEX.test(val)) {
      showError('name', 'Please enter a valid name (letters, spaces, hyphens).');
    } else {
      clearError('name');
    }
  });

  emailInput.addEventListener('blur', () => {
    const val = emailInput.value.trim();
    if (!val) {
      showError('email', 'Email address is required.');
    } else if (!EMAIL_REGEX.test(val)) {
      showError('email', 'Please enter a valid email address.');
    } else {
      clearError('email');
    }
  });

  subjectInput.addEventListener('blur', () => {
    const val = subjectInput.value.trim();
    if (!val) {
      showError('subject', 'Subject is required.');
    } else if (!SUBJECT_REGEX.test(val)) {
      showError('subject', 'Subject contains invalid characters.');
    } else {
      clearError('subject');
    }
  });

  msgInput.addEventListener('blur', () => {
    const val = msgInput.value.trim();
    if (!val) {
      showError('message', 'Message is required.');
    } else if (val.length < 10) {
      showError('message', 'Message must be at least 10 characters.');
    } else {
      clearError('message');
    }
  });

  form.addEventListener('submit', e => {
    e.preventDefault();

    /* Re-validate all fields on submit */
    let valid = true;

    const nameVal    = nameInput.value.trim();
    const emailVal   = emailInput.value.trim();
    const subjectVal = subjectInput.value.trim();
    const msgVal     = msgInput.value.trim();

    if (!nameVal || !NAME_REGEX.test(nameVal)) {
      showError('name', nameVal ? 'Please enter a valid name.' : 'Name is required.');
      valid = false;
    } else clearError('name');

    if (!emailVal || !EMAIL_REGEX.test(emailVal)) {
      showError('email', emailVal ? 'Please enter a valid email address.' : 'Email is required.');
      valid = false;
    } else clearError('email');

    if (!subjectVal || !SUBJECT_REGEX.test(subjectVal)) {
      showError('subject', subjectVal ? 'Subject contains invalid characters.' : 'Subject is required.');
      valid = false;
    } else clearError('subject');

    if (!msgVal || msgVal.length < 10) {
      showError('message', msgVal ? 'Message must be at least 10 characters.' : 'Message is required.');
      valid = false;
    } else clearError('message');

    if (!valid) return;

    /* Simulate submission (replace with real BFF HTTPS call) */
    submitBtn.disabled = true;
    if (btnText) btnText.textContent = 'Sending…';

    setTimeout(() => {
      /* Reset form safely */
      form.reset();
      submitBtn.disabled = false;
      if (btnText) btnText.textContent = 'Send Message';
      /* Show success message — textContent is safe */
      if (successEl) {
        successEl.textContent = '✓ Message sent! I\'ll get back to you within 24 hours.';
        setTimeout(() => { successEl.textContent = ''; }, 6000);
      }
    }, 1800);
  });
})();


/* ──────────────────────────────────────────────────────────
   7. FOOTER YEAR
────────────────────────────────────────────────────────── */
(function setFooterYear() {
  const el = document.getElementById('footer-year');
  if (el) el.textContent = new Date().getFullYear();
})();


/* ──────────────────────────────────────────────────────────
   8. LUCIDE ICONS INIT
────────────────────────────────────────────────────────── */
(function initIcons() {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
})();


/* ──────────────────────────────────────────────────────────
   9. SMOOTH SCROLL POLYFILL for Safari
────────────────────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


/* ──────────────────────────────────────────────────────────
   10. STAT COUNTER ANIMATION
────────────────────────────────────────────────────────── */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  if (!counters.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el   = entry.target;
      const text = el.textContent;
      const num  = parseInt(text, 10);
      if (isNaN(num)) return;
      const suffix = text.replace(String(num), '');

      let start = 0;
      const duration = 1200;
      const step = Math.ceil(num / (duration / 16));

      function tick() {
        start += step;
        if (start >= num) {
          el.textContent = num + suffix; /* safe: textContent */
          return;
        }
        el.textContent = start + suffix;
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();
