/* ==========================================================================
   Shabab's Organization — Animal Charity Website
   script.js  ·  Vanilla JavaScript (no libraries)
   Tier 1: loader, scroll progress, sticky nav, reveal, counters, accordion,
           carousel, smooth scroll, hamburger
   Tier 2: donation progress fill, ripple, back-to-top, form validation,
           image zoom handled in CSS
   Tier 3: (not enabled — see spec, kept out to protect the perf budget)
   ========================================================================== */
'use strict';

/* ---------- small helpers ---------- */
const $  = (sel, ctx) => (ctx || document).querySelector(sel);
const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* throttle: run at most once per `limit` ms (scroll listeners) */
function throttle(fn, limit) {
  let wait = false;
  return function (...args) {
    if (wait) return;
    wait = true;
    fn.apply(this, args);
    setTimeout(() => { wait = false; }, limit);
  };
}

/* ==========================================================================
   1. LOADING SCREEN — show ≤ ~900ms then fade out
   ========================================================================== */
(function initLoader() {
  const loader = $('#loader');
  if (!loader) return;
  const hide = () => loader.classList.add('hidden');
  const min = new Promise(res => setTimeout(res, 900));      // min brand beat
  const max = new Promise(res => {
    window.addEventListener('load', () => setTimeout(res, 300), { once: true });
  });
  Promise.all([min, max]).then(hide);
})();

/* ==========================================================================
   2. SCROLL PROGRESS BAR + STICKY NAV + BACK TO TOP + SCROLLSPY
   single rAF-throttled scroll handler
   ========================================================================== */
(function initScrollFx() {
  const bar   = $('#scrollProgressBar');
  const nav   = $('#navbar');
  const topBtn = $('#backToTop');
  const navLinks = $$('.nav-link');
  const sections = navLinks
    .map(link => $(link.getAttribute('href')))
    .filter(Boolean);

  const onScroll = () => {
    const doc = document.documentElement;
    const scrollTop = doc.scrollTop || window.pageYOffset;
    const scrollHeight = doc.scrollHeight - window.innerHeight;

    // progress bar
    if (bar) bar.style.width = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 + '%' : '0%';

    // sticky nav background
    if (nav) nav.classList.toggle('scrolled', scrollTop > 40);

    // back-to-top
    if (topBtn) topBtn.classList.toggle('show', scrollTop > 400);

    // scrollspy — mark active section link
    if (sections.length) {
      let current = sections[0];
      for (const sec of sections) {
        if (sec.offsetTop - 120 <= scrollTop) current = sec;
      }
      navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current.id));
    }
  };

  window.addEventListener('scroll', throttle(onScroll, 60), { passive: true });
  onScroll();

  if (topBtn) topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
})();

/* ==========================================================================
   3. MOBILE HAMBURGER — slide-in menu
   ========================================================================== */
(function initHamburger() {
  const btn = $('#hamburger');
  const menu = $('#navLinks');
  if (!btn || !menu) return;

  const close = () => {
    btn.classList.remove('open');
    menu.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  };

  btn.addEventListener('click', () => {
    const open = !menu.classList.contains('open');
    btn.classList.toggle('open', open);
    menu.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  });

  // close on link click
  menu.addEventListener('click', e => { if (e.target.closest('a')) close(); });
  // close on Escape
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();

/* ==========================================================================
   4. SMOOTH SCROLL for anchor links (uses CSS scroll-behavior; JS fallback
   only when prefers-reduced-motion forces scroll-behavior: auto)
   ========================================================================== */
(function initSmoothScroll() {
  if (!reduceMotion) return; // CSS handles it
  $$('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href');
      if (id.length < 2) return;
      const target = $(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    });
  });
})();

/* ==========================================================================
   5. SCROLL REVEAL (fade-in + slide-up) via Intersection Observer
   ========================================================================== */
(function initReveal() {
  const items = $$('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('in-view'));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);   // animate once
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  items.forEach(el => io.observe(el));
})();

/* ==========================================================================
   6. ANIMATED COUNTERS (Statistics) — count up over ~2s on scroll into view
   ========================================================================== */
(function initCounters() {
  const counters = $$('[data-count]');
  if (!counters.length) return;

  const run = el => {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const dur = reduceMotion ? 1 : 2000;
    const start = performance.now();
    const step = now => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);              // ease-out cubic
      el.textContent = Math.round(target * eased).toLocaleString('en-US') + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if (reduceMotion) {
    counters.forEach(el => { el.textContent = parseInt(el.dataset.count, 10).toLocaleString('en-US') + (el.dataset.suffix || ''); });
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { run(entry.target); io.unobserve(entry.target); }
    });
  }, { threshold: 0.5 });
  counters.forEach(el => io.observe(el));
})();

/* ==========================================================================
   7. FAQ ACCORDION — one open at a time, fully keyboard accessible
   ========================================================================== */
(function initAccordion() {
  const triggers = $$('.accordion-trigger');
  if (!triggers.length) return;

  triggers.forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.accordion-item');
      const panel = $('#' + btn.getAttribute('aria-controls'));
      const isOpen = btn.getAttribute('aria-expanded') === 'true';

      // close siblings (single-open accordion)
      triggers.forEach(other => {
        if (other !== btn) {
          other.setAttribute('aria-expanded', 'false');
          other.closest('.accordion-item').classList.remove('open');
          $('#' + other.getAttribute('aria-controls')).hidden = true;
        }
      });

      btn.setAttribute('aria-expanded', String(!isOpen));
      item.classList.toggle('open', !isOpen);
      if (panel) panel.hidden = isOpen;
    });
  });
})();

/* ==========================================================================
   8. TESTIMONIAL CAROUSEL — auto + manual, keyboard + swipe friendly
   ========================================================================== */
(function initCarousel() {
  const track = $('#carouselTrack');
  const prev = $('#prevSlide');
  const next = $('#nextSlide');
  const dotsWrap = $('#carouselDots');
  if (!track || !prev || !next) return;

  const slides = $$('.testimonial', track);
  let index = 0;
  let timer = null;

  // build dots
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Go to testimonial ' + (i + 1));
    dot.addEventListener('click', () => { go(i); restart(); });
    dotsWrap.appendChild(dot);
  });
  const dots = $$('.carousel-dot', dotsWrap);

  function go(i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = 'translateX(' + (-index * 100) + '%)';
    dots.forEach((d, di) => d.classList.toggle('active', di === index));
  }
  function restart() {
    if (reduceMotion) return;
    clearInterval(timer);
    timer = setInterval(() => go(index + 1), 6000);
  }

  prev.addEventListener('click', () => { go(index - 1); restart(); });
  next.addEventListener('click', () => { go(index + 1); restart(); });

  // keyboard: arrow keys when a slide area is focused
  const viewport = $('#carouselViewport');
  viewport.setAttribute('tabindex', '0');
  viewport.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft')  { go(index - 1); restart(); }
    if (e.key === 'ArrowRight') { go(index + 1); restart(); }
  });

  // swipe support
  let startX = 0;
  viewport.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  viewport.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) { go(index + (dx < 0 ? 1 : -1)); restart(); }
  }, { passive: true });

  restart();
})();

/* ==========================================================================
   9. BUTTON RIPPLE EFFECT (Tier 2)
   ========================================================================== */
(function initRipple() {
  $$('[data-ripple]').forEach(btn => {
    btn.addEventListener('click', function (e) {
      if (reduceMotion) return;
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const span = document.createElement('span');
      span.className = 'ripple';
      span.style.width = span.style.height = size + 'px';
      span.style.left = (e.clientX - rect.left - size / 2) + 'px';
      span.style.top  = (e.clientY - rect.top - size / 2) + 'px';
      this.appendChild(span);
      setTimeout(() => span.remove(), 650);
    });
  });
})();

/* ==========================================================================
   10. DONATION PROGRESS BAR — animate fill when section scrolls into view
   ========================================================================== */
(function initDonateProgress() {
  const fill = $('#donateProgressFill');
  if (!fill) return;
  const run = () => { fill.style.width = '75%'; };   // $45,000 / $60,000
  if (reduceMotion || !('IntersectionObserver' in window)) return run();
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { run(); obs.unobserve(entry.target); }
    });
  }, { threshold: 0.4 });
  io.observe(fill.closest('.donate-progress'));
})();

/* ==========================================================================
   11. DONATION FORM (demo mode)
   --------------------------------------------------------------------------
   DECISION: this is a portfolio/demo build, so option (b) from the spec:
   validate → log intended amount to console → show styled "Thank you" modal.
   FOR A REAL DEPLOYMENT: replace the submit handler body with a redirect to a
   Stripe Payment Link / PayPal.me / JazzCash payment URL carrying the amount,
   and delete the "demo" copy in index.html.
   ========================================================================== */
(function initDonateForm() {
  const form = $('#donateForm');
  if (!form) return;
  const custom = $('#customAmount');
  const err = $('#customAmountError');
  const payErr = $('#paymentError');
  const raisedEl = $('#donateRaised');
  const goalEl = $('#donateGoal');
  const fillEl = $('#donateProgressFill');
  const progressEl = $('.donate-progress');

  // --- live fund state (demo, in Pakistani Rupees).
  //     Increment is session-only; refresh resets it.
  //     For a real deployment: seed from your backend and POST the donation there.
  const CURRENCY = '₨';
  const GOAL = 12000000;   // ₨12,000,000 this quarter
  let raised = 9000000;    // ₨9,000,000 so far

  const setError = msg => {
    err.textContent = msg || '';
    err.classList.toggle('show', !!msg);
    custom.classList.toggle('invalid', !!msg);
  };
  const setPayError = msg => {
    payErr.textContent = msg || '';
    payErr.classList.toggle('show', !!msg);
  };

  const fmt = n => CURRENCY + ' ' + Math.round(n).toLocaleString('en-US');

  const updateBar = () => {
    const pct = Math.min((raised / GOAL) * 100, 100);
    if (fillEl) fillEl.style.width = pct.toFixed(1) + '%';
    if (raisedEl) raisedEl.textContent = fmt(raised);
    if (goalEl) goalEl.textContent = 'Goal: ' + fmt(GOAL) + ' this quarter';
    if (progressEl) progressEl.setAttribute('aria-valuenow', String(Math.round(raised)));
  };

  // re-render the bar immediately (it starts at the CSS default width)
  updateBar();

  custom.addEventListener('input', () => setError(''));   // clear while typing

  form.addEventListener('submit', e => {
    e.preventDefault();
    let amount = null;

    const preset = form.querySelector('input[name="amount"]:checked');
    if (preset && custom.value === '') {
      amount = parseInt(preset.value, 10);
    } else {
      const val = parseFloat(custom.value);
      if (custom.value === '' || isNaN(val)) {
        setError('Please enter a custom amount.');
        custom.focus();
        return;
      }
      if (val < 100) { setError('Minimum donation is ₨100.'); custom.focus(); return; }
      amount = Math.round(val);
    }

    // require a payment method
    const pay = form.querySelector('input[name="payment"]:checked');
    if (!pay) {
      setPayError('Please choose a payment method.');
      return;
    }

    setError('');
    setPayError('');
    // demo logging (see spec §Donation, option b)
    console.log('[Shabab\'s Org · DEMO] Donation intent: ' + fmt(amount) + ' via ' + pay.value);

    // grow the fund bar + labels by the donated amount
    raised += amount;
    updateBar();

    openModal('Thank You!', 'Your generous gift of <strong>' + fmt(amount) + '</strong> via <strong>' + pay.value + '</strong> will help feed, heal, and shelter animals in need.');
    form.reset();
  });
})();

/* ==========================================================================
   12. GENERIC FORM BACKEND (Volunteer + Contact + Newsletter)
   --------------------------------------------------------------------------
   Backend choice: Formspree (free tier, works with a plain fetch() on static
   sites). REPLACE the placeholder ID in each form's data-endpoint attribute
   with a real Formspree form ID before deployment. While the placeholder is
   in place the form still validates client-side and reports a friendly error.
   ========================================================================== */
function validateField(input) {
  const value = input.value.trim();
  const errEl = input.closest('.form-field')?.querySelector('.form-error') ||
                input.form.querySelector('.form-status');

  const setMsg = msg => {
    if (errEl) {
      if (errEl.classList.contains('form-error')) {
        errEl.textContent = msg;
        errEl.classList.toggle('show', !!msg);
      } else {
        errEl.textContent = msg;
        errEl.classList.toggle('error', !!msg);
        errEl.classList.toggle('success', !msg && value !== '');
      }
    }
    input.classList.toggle('invalid', !!msg);
  };

  if (input.required && value === '') { setMsg('This field is required.'); return false; }
  if (input.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
    setMsg('Please enter a valid email address.'); return false;
  }
  if (input.tagName === 'SELECT' && input.required && value === '') { setMsg('Please choose an option.'); return false; }
  setMsg('');
  return true;
}

function initForm(form, statusSel, successMsg) {
  const status = $(statusSel);
  form.addEventListener('submit', async e => {
    e.preventDefault();

    // client-side validation
    let valid = true;
    $$('input, select, textarea', form).forEach(input => {
      if (!validateField(input)) valid = false;
    });
    if (!valid) {
      status.textContent = 'Please fix the highlighted fields.';
      status.className = 'form-status error';
      return;
    }

    const endpoint = form.dataset.endpoint || '';
    if (!endpoint || endpoint.includes('YOUR_FORM_ID')) {
      // Placeholder endpoint — simulate success for the demo.
      console.log('[Shabab\'s Org · DEMO] ' + successMsg);
      status.textContent = successMsg;
      status.className = 'form-status success';
      form.reset();
      return;
    }

    // live endpoint
    status.textContent = 'Sending…';
    status.className = 'form-status';
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      });
      if (res.ok) {
        status.textContent = successMsg;
        status.className = 'form-status success';
        form.reset();
      } else {
        status.textContent = 'Something went wrong — please try again.';
        status.className = 'form-status error';
      }
    } catch (err) {
      status.textContent = 'Network error — please check your connection.';
      status.className = 'form-status error';
    }
  });

  // live re-validation as the user fixes a field
  $$('input, select, textarea', form).forEach(input => {
    input.addEventListener('blur', () => { if (input.value) validateField(input); });
    input.addEventListener('input', () => {
      if (input.classList.contains('invalid')) validateField(input);
    });
  });
}

initForm($('#volunteerForm'), '#volunteerStatus', 'Application received! Our coordinator will reach out within 3–5 business days.');
initForm($('#contactForm'),  '#contactStatus',  'Message sent — we\'ll get back to you soon.');
initForm($('#newsletterForm'), '#newsletterStatus', 'You\'re subscribed — welcome to the pack! 🐾');

/* ==========================================================================
   13. EVENT "REGISTER" BUTTONS — same demo/backend approach as volunteer form
   ========================================================================== */
(function initEventRegister() {
  $$('[data-register]').forEach(btn => {
    btn.addEventListener('click', () => {
      const event = btn.dataset.register;
      console.log('[Shabab\'s Org · DEMO] Registration intent: ' + event);
      openModal('See You There!', 'You\'re registered for <strong>' + event + '</strong>. We\'ll email you the details and map link shortly.');
    });
  });
})();

/* ==========================================================================
   14. THANK-YOU MODAL (shared)
   ========================================================================== */
let lastFocused = null;
function openModal(title, html) {
  const backdrop = $('#modalBackdrop');
  const ok = $('#modalOk');
  if (!backdrop) return;
  $('#modalTitle').textContent = title;
  $('#modalText').innerHTML = html;
  lastFocused = document.activeElement;
  backdrop.hidden = false;
  ok.focus();
}

function closeModal() {
  const backdrop = $('#modalBackdrop');
  if (!backdrop) return;
  backdrop.hidden = true;
  if (lastFocused) lastFocused.focus();
}

(function initModal() {
  const backdrop = $('#modalBackdrop');
  if (!backdrop) return;
  $('#modalClose').addEventListener('click', closeModal);
  $('#modalOk').addEventListener('click', closeModal);
  backdrop.addEventListener('click', e => { if (e.target === backdrop) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !backdrop.hidden) closeModal(); });
  // focus trap (minimal: Tab cycles within the modal)
  backdrop.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const focusables = backdrop.querySelectorAll('button');
    const first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
})();

/* ==========================================================================
   15. FOOTER YEAR — populate dynamically
   ========================================================================== */
(function initYear() {
  const el = $('#year');
  if (el) el.textContent = String(new Date().getFullYear());
})();
