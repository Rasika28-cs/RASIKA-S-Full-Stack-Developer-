/* ═══════════════════════════════════════════════════════
   ALEX MORGAN — PORTFOLIO SCRIPT
   Features:
     - Custom cursor tracking
     - Sticky navbar with scroll detection
     - Active nav link highlighting
     - Mobile menu toggle
     - Dark/light theme toggle (persisted in localStorage)
     - Typewriter hero title animation
     - Scroll-reveal animations (IntersectionObserver)
     - Skill bar fill animations on scroll
     - Skill category filter
     - Contact form validation + simulated success
     - Back-to-top button
     - Footer year auto-update
═══════════════════════════════════════════════════════ */

"use strict";

/* ── Utility: DOM selector shortcuts ─────────────────── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ══════════════════════════════════════════════════════
   1. CUSTOM CURSOR
══════════════════════════════════════════════════════ */
(function initCursor() {
  const dot  = $('#cursorDot');
  const ring = $('#cursorRing');
  if (!dot || !ring) return;

  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;

  // Snap dot instantly, lag ring
  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Grow ring on interactive elements
  const interactives = 'a, button, .skill-card, .project-card, .contact-item';
  document.addEventListener('mouseover', e => {
    if (e.target.closest(interactives)) {
      dot.style.width  = '12px';
      dot.style.height = '12px';
    }
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(interactives)) {
      dot.style.width  = '8px';
      dot.style.height = '8px';
    }
  });
})();

/* ══════════════════════════════════════════════════════
   2. NAVBAR — sticky, active highlight, mobile menu
══════════════════════════════════════════════════════ */
(function initNavbar() {
  const navbar    = $('#navbar');
  const hamburger = $('#hamburger');
  const mobileMenu = $('#mobileMenu');
  const navLinks  = $$('.nav-link');
  const sections  = $$('section[id]');

  if (!navbar) return;

  /* Scroll → add/remove .scrolled class */
  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 30);

    /* Back-to-top visibility */
    const btt = $('#backToTop');
    if (btt) btt.classList.toggle('visible', window.scrollY > 400);

    /* Active nav link based on scroll position */
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 100;
      if (window.scrollY >= top) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  /* Mobile hamburger toggle */
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const open = hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', open);
    });

    // Close menu when a link is clicked
    $$('.mob-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      });
    });
  }

  /* Smooth scroll for ALL anchor links */
  document.addEventListener('click', e => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    const target = $(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
  });
})();

/* ══════════════════════════════════════════════════════
   3. THEME TOGGLE (dark / light)
══════════════════════════════════════════════════════ */
(function initTheme() {
  const btn  = $('#themeToggle');
  const html = document.documentElement;

  // Restore saved preference
  const saved = localStorage.getItem('portfolio-theme') || 'dark';
  html.setAttribute('data-theme', saved);

  if (!btn) return;
  btn.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
  });
})();

/* ══════════════════════════════════════════════════════
   4. TYPEWRITER — hero title cycling
══════════════════════════════════════════════════════ */
(function initTypewriter() {
  const el = $('#typingTitle');
  if (!el) return;

  const phrases = [
    'Full Stack Developer',
    'React Specialist',
    'Node.js Engineer',
    'UI/UX Enthusiast',
    'Open Source Contributor',
  ];

  let phraseIdx = 0;
  let charIdx   = 0;
  let deleting  = false;
  let delay     = 120;

  function type() {
    const current = phrases[phraseIdx];

    if (deleting) {
      el.textContent = current.substring(0, charIdx - 1);
      charIdx--;
      delay = 60;
    } else {
      el.textContent = current.substring(0, charIdx + 1);
      charIdx++;
      delay = 120;
    }

    if (!deleting && charIdx === current.length) {
      // Pause at end of phrase
      delay = 2000;
      deleting = true;
    } else if (deleting && charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      delay = 400;
    }

    setTimeout(type, delay);
  }

  // Start after a short delay
  setTimeout(type, 800);
})();

/* ══════════════════════════════════════════════════════
   5. SCROLL REVEAL (IntersectionObserver)
══════════════════════════════════════════════════════ */
(function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Don't unobserve — keeps it visible
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  $$('.reveal').forEach(el => observer.observe(el));
})();

/* ══════════════════════════════════════════════════════
   6. SKILL BARS — animate on scroll into view
══════════════════════════════════════════════════════ */
(function initSkillBars() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fill = entry.target.querySelector('.skill-fill');
          if (fill) {
            const pct = fill.getAttribute('data-pct') || '0';
            // Small delay to let the CSS transition kick in visually
            setTimeout(() => { fill.style.width = pct + '%'; }, 200);
          }
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  $$('.skill-card').forEach(card => observer.observe(card));
})();

/* ══════════════════════════════════════════════════════
   7. SKILLS FILTER — category buttons
══════════════════════════════════════════════════════ */
(function initSkillFilter() {
  const buttons = $$('.skill-cat');
  const cards   = $$('.skill-card');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-cat');

      // Toggle active button
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Show / hide cards with a small transition
      cards.forEach(card => {
        const cardCat = card.getAttribute('data-cat');
        const visible = cat === 'all' || cardCat === cat;

        if (visible) {
          card.classList.remove('hidden');
          // Re-trigger reveal if not yet visible
          card.classList.add('visible');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
})();

/* ══════════════════════════════════════════════════════
   8. CONTACT FORM — validation + simulated send
══════════════════════════════════════════════════════ */
(function initContactForm() {
  const form       = $('#contactForm');
  const submitBtn  = $('#submitBtn');
  const successMsg = $('#formSuccess');
  if (!form) return;

  /* Simple email regex */
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setError(inputId, errorId, message) {
    const input = $('#' + inputId);
    const error = $('#' + errorId);
    if (!input || !error) return false;
    if (message) {
      input.classList.add('error');
      error.textContent = message;
      return false;
    } else {
      input.classList.remove('error');
      error.textContent = '';
      return true;
    }
  }

  function validateForm() {
    const name    = $('#name').value.trim();
    const email   = $('#email').value.trim();
    const message = $('#message').value.trim();
    let valid = true;

    // Name
    if (!name) {
      setError('name', 'nameError', 'Please enter your name.');
      valid = false;
    } else {
      setError('name', 'nameError', '');
    }

    // Email
    if (!email) {
      setError('email', 'emailError', 'Please enter your email.');
      valid = false;
    } else if (!emailRe.test(email)) {
      setError('email', 'emailError', 'Please enter a valid email address.');
      valid = false;
    } else {
      setError('email', 'emailError', '');
    }

    // Message
    if (!message) {
      setError('message', 'messageError', 'Please enter a message.');
      valid = false;
    } else if (message.length < 10) {
      setError('message', 'messageError', 'Message must be at least 10 characters.');
      valid = false;
    } else {
      setError('message', 'messageError', '');
    }

    return valid;
  }

  // Live validation on blur
  ['name','email','message'].forEach(id => {
    const el = $('#' + id);
    if (el) el.addEventListener('blur', validateForm);
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validateForm()) return;

    // Simulate async send
    const btnText    = submitBtn.querySelector('.btn-text');
    const btnSending = submitBtn.querySelector('.btn-sending');
    const btnArrow   = submitBtn.querySelector('.btn-arrow');

    submitBtn.disabled = true;
    btnText.classList.add('hidden');
    btnSending.classList.remove('hidden');
    if (btnArrow) btnArrow.style.display = 'none';

    setTimeout(() => {
      submitBtn.disabled = false;
      btnText.classList.remove('hidden');
      btnSending.classList.add('hidden');
      if (btnArrow) btnArrow.style.display = '';

      successMsg.classList.remove('hidden');
      form.reset();

      // Hide success message after 5 seconds
      setTimeout(() => successMsg.classList.add('hidden'), 5000);
    }, 1800);
  });
})();

/* ══════════════════════════════════════════════════════
   9. BACK TO TOP
══════════════════════════════════════════════════════ */
(function initBackToTop() {
  const btn = $('#backToTop');
  if (!btn) return;
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ══════════════════════════════════════════════════════
   10. FOOTER YEAR — auto-update copyright year
══════════════════════════════════════════════════════ */
(function initFooterYear() {
  const el = $('#footerYear');
  if (el) el.textContent = new Date().getFullYear();
})();

/* ══════════════════════════════════════════════════════
   11. PROJECT CARDS — tilt effect on hover (desktop)
══════════════════════════════════════════════════════ */
(function initCardTilt() {
  if (window.innerWidth < 768) return; // skip on mobile

  $$('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `
        translateY(-6px)
        rotateX(${(-y * 6).toFixed(2)}deg)
        rotateY(${(x * 6).toFixed(2)}deg)
      `;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s ease';
      setTimeout(() => { card.style.transition = ''; }, 500);
    });
  });
})();

/* ══════════════════════════════════════════════════════
   12. SECTION PROGRESS — accent color active nav
══════════════════════════════════════════════════════ */
/* Already handled inside initNavbar scroll listener above */

/* ══════════════════════════════════════════════════════
   INIT LOG
══════════════════════════════════════════════════════ */
console.log('%c Alex Morgan Portfolio ', 'background:#00d4aa;color:#0a0a0f;font-family:monospace;font-weight:700;padding:4px 8px;border-radius:4px;');
console.log('%c Built with ♥ using pure HTML, CSS & JS ', 'color:#9999b3;font-family:monospace;');
