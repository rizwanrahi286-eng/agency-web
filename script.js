/* Concept B v2 — Modern Motion.
   Rotating hero word, typing code window, cursor-following card glow,
   project form that opens WhatsApp. All motion is CSS/JS, no libraries. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Footer year
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Header: floating pill once scrolled
  var header = document.getElementById('siteHeader');
  var onScroll = function () {
    if (window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu: small centred dropdown panel over a blurred scrim.
  // While open the page behind is inert (no scroll, no clicks, out of tab order).
  // Closes instantly via X, tap outside (scrim), a link tap, or Escape.
  var btn = document.getElementById('menuBtn');
  var nav = document.getElementById('mobileNav');
  var scrim = document.getElementById('menuScrim');
  var mainEl = document.querySelector('main');
  var footEl = document.querySelector('.site-footer');
  var setMenu = function (open) {
    if (!btn || !nav) return;
    nav.classList.toggle('open', open);
    btn.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (scrim) scrim.hidden = !open;
    document.body.classList.toggle('menu-open', open);
    if (mainEl) { if (open) mainEl.setAttribute('inert', ''); else mainEl.removeAttribute('inert'); }
    if (footEl) { if (open) footEl.setAttribute('inert', ''); else footEl.removeAttribute('inert'); }
    if (open) { var first = nav.querySelector('a'); if (first) first.focus(); }
    else btn.focus();
  };
  if (btn && nav) {
    btn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
    if (scrim) scrim.addEventListener('click', function () { setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) setMenu(false);
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
  }

  // Reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px 60% 0px' });
    items.forEach(function (el) { io.observe(el); });
    // Safety nets: reveal anything near the viewport after 1s, and after
    // 2s reveal everything, so no content or control is ever stuck invisible.
    setTimeout(function () {
      items.forEach(function (el) {
        if (el.classList.contains('in')) return;
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 2 && r.bottom > 0) el.classList.add('in');
      });
    }, 1000);
    setTimeout(function () {
      items.forEach(function (el) { el.classList.add('in'); });
    }, 2000);
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Active nav link: highlight the section in view
  var navLinks = document.querySelectorAll('.site-nav a:not(.btn)');
  var sections = ['services', 'work', 'process', 'about', 'contact'].map(function (id) {
    return document.getElementById(id);
  }).filter(Boolean);
  if ('IntersectionObserver' in window && navLinks.length && sections.length) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          navLinks.forEach(function (a) {
            a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id);
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (s) { so.observe(s); });
  }

  // ---------- Rotating words: hero ("trust. / growth. / sales.") and
  // Selected Work heading ("works. / sells. / lasts."). Same slide/fade style.
  var setupRotator = function (rotator) {
    var words = Array.prototype.slice.call(rotator.querySelectorAll('.rot-word'));
    if (words.length < 2) return;
    var current = 0;
    var timer = null;
    var paused = reduceMotion;
    var sizeSlot = function () {
      var max = 0;
      words.forEach(function (w) {
        var probe = w.cloneNode(true);
        probe.style.cssText = 'position:absolute;visibility:hidden;opacity:1;transform:none;';
        rotator.appendChild(probe);
        max = Math.max(max, probe.offsetWidth);
        rotator.removeChild(probe);
      });
      rotator.style.width = max + 'px';
    };
    sizeSlot();
    window.addEventListener('resize', sizeSlot);
    var show = function (next) {
      var prev = words[current];
      var word = words[next];
      prev.classList.remove('is-active');
      prev.classList.add('is-leaving');
      word.classList.add('is-active');
      setTimeout(function () { prev.classList.remove('is-leaving'); }, 500);
      current = next;
    };
    var schedule = function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        if (paused || document.hidden) { schedule(); return; }
        show((current + 1) % words.length);
        schedule();
      }, 2600);
    };
    rotator.addEventListener('mouseenter', function () { paused = true; clearTimeout(timer); });
    rotator.addEventListener('mouseleave', function () { paused = reduceMotion; schedule(); });
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && !paused) schedule();
    });
    if (!reduceMotion) schedule();
  };
  document.querySelectorAll('.rotator').forEach(setupRotator);

  // ---------- Typing code window ----------
  var codeText = document.getElementById('codeText');
  var codeTab = document.getElementById('codeTab');
  var codeWindow = document.getElementById('codeWindow');
  if (codeText && codeTab && codeWindow) {
    var snippets = [
      {
        tab: 'novacart.html', lang: 'html',
        src: '<div class="card">\n  <h3>Aura Earbuds</h3>\n  <button>Order on WhatsApp</button>\n</div>'
      },
      {
        tab: 'nova.json', lang: 'json',
        src: '{\n  "nova": "How can I help?",\n  "open": "Mon-Sat, 9am-7pm"\n}'
      },
      {
        tab: 'whatsapp.js', lang: 'js',
        src: 'function orderOnWhatsApp(product) {\n  const msg = "I want to order: " + product;\n  window.open("https://wa.me/923122412719?text=" + msg);\n}'
      }
    ];

    var esc = function (s) {
      return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    };

    var tokenize = function (src, lang) {
      var tokens = [];
      var push = function (cls, text) { if (text) tokens.push({ c: cls, s: text }); };
      var re, m, last = 0;
      if (lang === 'html') {
        re = /(<!--[\s\S]*?-->)|(<\/?[a-zA-Z][\w-]*)|(\/?>)|([\w-]+)(=)("[^"]*")|(\s+)|([^\s<>]+)/g;
        while ((m = re.exec(src))) {
          if (m.index > last) push('pln', src.slice(last, m.index));
          if (m[1]) push('com', m[1]);
          else if (m[2]) push('tag', m[2]);
          else if (m[3]) push('pun', m[3]);
          else if (m[4]) { push('pln', m[4]); push('pun', m[5]); push('str', m[6]); }
          else if (m[7]) push('pln', m[7]);
          else if (m[8]) push('pln', m[8]);
          last = re.lastIndex;
        }
      } else if (lang === 'json') {
        re = /("(?:[^"\\]|\\.)*")(\s*:)?|(-?\d+(?:\.\d+)?)|([{}\[\],:])|(\s+)|(true|false|null)/g;
        while ((m = re.exec(src))) {
          if (m.index > last) push('pln', src.slice(last, m.index));
          if (m[1]) push(m[2] ? 'kw' : 'str', m[1]);
          else if (m[2]) push('pun', m[2]);
          else if (m[3]) push('num', m[3]);
          else if (m[4]) push('pun', m[4]);
          else if (m[5]) push('pln', m[5]);
          else if (m[6]) push('kw', m[6]);
          last = re.lastIndex;
        }
      } else {
        re = /(\/\/[^\n]*)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b(?:function|const|let|var|return|window)\b)|(\b\d+\b)|([A-Za-z_$][\w$]*)|(\s+)|([^\s\w]+)/g;
        while ((m = re.exec(src))) {
          if (m.index > last) push('pln', src.slice(last, m.index));
          if (m[1]) push('com', m[1]);
          else if (m[2]) push('str', m[2]);
          else if (m[3]) push('kw', m[3]);
          else if (m[4]) push('num', m[4]);
          else if (m[5]) push('pln', m[5]);
          else if (m[6]) push('pln', m[6]);
          else if (m[7]) push('pun', m[7]);
          last = re.lastIndex;
        }
      }
      if (last < src.length) push('pln', src.slice(last));
      return tokens;
    };

    var render = function (tokens, n) {
      var out = '';
      var left = n;
      for (var i = 0; i < tokens.length && left > 0; i++) {
        var take = tokens[i].s.slice(0, left);
        out += '<span class="tk-' + tokens[i].c + '">' + esc(take) + '</span>';
        left -= take.length;
      }
      return out;
    };

    var idx = 0;
    var typed = 0;
    var tokens = tokenize(snippets[0].src, snippets[0].lang);
    var total = snippets[0].src.length;
    var typeTimer = null;
    var inView = true;

    var typeStep = function () {
      if (!inView || document.hidden) { typeTimer = setTimeout(typeStep, 400); return; }
      if (typed < total) {
        typed += 1;
        codeText.innerHTML = render(tokens, typed);
        typeTimer = setTimeout(typeStep, 18 + Math.random() * 30);
      } else {
        typeTimer = setTimeout(eraseStep, 2200);
      }
    };
    var eraseStep = function () {
      if (!inView || document.hidden) { typeTimer = setTimeout(eraseStep, 400); return; }
      if (typed > 0) {
        typed = Math.max(0, typed - 4);
        codeText.innerHTML = render(tokens, typed);
        typeTimer = setTimeout(eraseStep, 14);
      } else {
        idx = (idx + 1) % snippets.length;
        tokens = tokenize(snippets[idx].src, snippets[idx].lang);
        total = snippets[idx].src.length;
        codeTab.textContent = snippets[idx].tab;
        typeTimer = setTimeout(typeStep, 450);
      }
    };

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
      }, { threshold: 0.1 }).observe(codeWindow);
    }
    if (reduceMotion) {
      codeText.innerHTML = render(tokens, total);
    } else {
      typeStep();
    }
  }

  // ---------- Service cards: soft glow follows the cursor inside the card ----------
  var cards = document.querySelectorAll('.card');
  var finePointer = window.matchMedia('(pointer: fine)').matches;
  if (finePointer && !reduceMotion) {
    cards.forEach(function (card) {
      var glow = card.querySelector('.card-glow');
      if (!glow) return;
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        glow.style.transform = 'translate(' + (e.clientX - r.left - 110) + 'px,' + (e.clientY - r.top - 110) + 'px)';
      });
    });
  }

  // ---------- Process connectors: the travelling dots start once the steps scroll into view ----------
  var stepsWrap = document.querySelector('.steps-wrap');
  if (stepsWrap) {
    if ('IntersectionObserver' in window && !reduceMotion) {
      var so2 = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('in'); so2.unobserve(e.target); }
        });
      }, { threshold: 0.3 });
      so2.observe(stepsWrap);
    } else {
      stepsWrap.classList.add('in');
    }
  }

  // ---------- Project form: sends by email via Web3Forms.
  // Validates locally, POSTs to api.web3forms.com, shows success/error
  // in the page without leaving the site. WhatsApp stays as alternative.
  var form = document.getElementById('projectForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      [form.elements.name, form.elements.phone, form.elements.need].forEach(function (f) {
        var valid = f.value.trim() !== '';
        f.classList.toggle('invalid', !valid);
        if (!valid) ok = false;
      });
      if (!ok) return;
      var btn = form.querySelector('button[type="submit"]');
      var success = document.getElementById('formSuccess');
      var showMsg = function (msg) {
        if (success) {
          success.textContent = msg;
          success.hidden = false;
          success.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        }
      };
      if (btn) { btn.disabled = true; btn.dataset.label = btn.innerHTML; btn.textContent = 'Sending\u2026'; }
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          access_key: form.elements.access_key.value,
          subject: 'New enquiry from weblitex.com',
          from_name: 'Weblitex Website',
          name: form.elements.name.value.trim(),
          phone: form.elements.phone.value.trim(),
          need: form.elements.need.value,
          message: form.elements.message.value.trim(),
          botcheck: form.elements.botcheck.checked
        })
      }).then(function (r) { return r.json(); }).then(function (data) {
        if (data.success) {
          form.reset();
          showMsg('Thank you! Your message has been sent. We will reply within one working day.');
        } else {
          showMsg('Sorry, your message could not be sent. Please try WhatsApp instead \u2014 the link is just above.');
        }
      }).catch(function () {
        showMsg('Sorry, your message could not be sent. Please check your internet, or use WhatsApp instead.');
      }).finally(function () {
        if (btn) { btn.disabled = false; btn.innerHTML = btn.dataset.label; }
      });
    });
    form.querySelectorAll('input, select, textarea').forEach(function (f) {
      f.addEventListener('input', function () { f.classList.remove('invalid'); });
    });
  }

  // ---------- Footer: Privacy Policy modal + squircle back-to-top ----------
  var privacyBtn = document.getElementById('privacyBtn');
  var privacyModal = document.getElementById('privacyModal');
  var setPrivacy = function (open) {
    if (!privacyModal) return;
    privacyModal.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) { var c = privacyModal.querySelector('.privacy-close'); if (c) c.focus(); }
    else if (privacyBtn) privacyBtn.focus();
  };
  if (privacyBtn && privacyModal) {
    privacyBtn.addEventListener('click', function () { setPrivacy(true); });
    privacyModal.querySelectorAll('[data-close-privacy]').forEach(function (el) {
      el.addEventListener('click', function () { setPrivacy(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !privacyModal.hidden) setPrivacy(false);
    });
  }
  var toTopBtn = document.getElementById('toTopBtn');
  if (toTopBtn) {
    // Floating squircle button: fades/slides in once the page is scrolled
    // past roughly one viewport, hides again near the top. While hidden it
    // is out of the tab order (visibility:hidden + pointer-events:none in CSS).
    var toggleToTop = function () {
      toTopBtn.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.9);
    };
    window.addEventListener('scroll', toggleToTop, { passive: true });
    toggleToTop();
    toTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }
})();

/* Content protection (images/logo/text) — see protect.js */
(function () {
  var s = document.createElement('script');
  s.src = 'protect.js?v=20261209c';
  s.defer = true;
  document.head.appendChild(s);
})();

/* Selected work: one auto-scrolling row, left to right, infinite.
   Cards are cloned twice so the loop wraps seamlessly. Auto-scroll pauses
   on hover, keyboard focus, touch, wheel and drag, then resumes after a
   short idle delay. Manual scroll/drag works at any time. */
(function () {
  'use strict';
  var scroller = document.getElementById('workScroll');
  var track = document.getElementById('workTrack');
  if (!scroller || !track) return;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var originals = Array.prototype.slice.call(track.children);
  if (!originals.length) return;
  for (var copy = 0; copy < 2; copy++) {
    originals.forEach(function (card) {
      var clone = card.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.querySelectorAll('a').forEach(function (a) { a.tabIndex = -1; });
      track.appendChild(clone);
    });
  }

  var setWidth = 0;
  function measure() {
    var firstClone = track.children[originals.length];
    setWidth = firstClone.offsetLeft - originals[0].offsetLeft;
  }
  measure();
  scroller.scrollLeft = setWidth; /* start on the middle set: wrap room both ways */

  function wrap() {
    if (!setWidth) return;
    if (scroller.scrollLeft < setWidth * 0.5) scroller.scrollLeft += setWidth;
    else if (scroller.scrollLeft > setWidth * 1.5) scroller.scrollLeft -= setWidth;
  }
  scroller.addEventListener('scroll', wrap, { passive: true });
  window.addEventListener('resize', function () {
    var ratio = setWidth ? scroller.scrollLeft / setWidth : 1;
    measure();
    scroller.scrollLeft = ratio * setWidth;
  });

  /* Pause / resume */
  var paused = false, resumeTimer = null, inView = false;
  function pause() { paused = true; if (resumeTimer) { clearTimeout(resumeTimer); resumeTimer = null; } }
  function resumeSoon(delay) {
    if (resumeTimer) clearTimeout(resumeTimer);
    resumeTimer = setTimeout(function () { paused = false; }, delay || 2500);
  }
  scroller.addEventListener('mouseenter', pause);
  scroller.addEventListener('mouseleave', function () { resumeSoon(600); });
  scroller.addEventListener('focusin', pause);
  scroller.addEventListener('focusout', function () { resumeSoon(1200); });
  scroller.addEventListener('wheel', function () { pause(); resumeSoon(2500); }, { passive: true });
  scroller.addEventListener('touchstart', pause, { passive: true });
  scroller.addEventListener('touchend', function () { resumeSoon(3000); }, { passive: true });

  /* Drag to scroll (mouse) */
  var dragging = false, dragMoved = false, startX = 0, startScroll = 0;
  scroller.addEventListener('pointerdown', function (e) {
    if (e.pointerType !== 'mouse') return;
    dragging = true; dragMoved = false;
    startX = e.clientX; startScroll = scroller.scrollLeft;
    pause();
  });
  window.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var dx = e.clientX - startX;
    if (Math.abs(dx) > 6) { dragMoved = true; scroller.classList.add('dragging'); }
    if (dragMoved) scroller.scrollLeft = startScroll - dx;
  });
  window.addEventListener('pointerup', function () {
    if (!dragging) return;
    dragging = false;
    scroller.classList.remove('dragging');
    resumeSoon(2500);
  });
  scroller.addEventListener('click', function (e) {
    if (dragMoved) { e.preventDefault(); e.stopPropagation(); dragMoved = false; }
  }, true);
  scroller.querySelectorAll('img').forEach(function (img) { img.draggable = false; });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
    }, { threshold: 0.05 }).observe(scroller);
  } else { inView = true; }

  if (reduceMotion) return; /* manual scroll only */
  var SPEED = 42; /* px per second, gentle */
  var last = null;
  function tick(now) {
    if (last === null) last = now;
    var dt = Math.min(now - last, 100) / 1000;
    last = now;
    if (!paused && inView && !document.hidden) {
      scroller.scrollLeft -= SPEED * dt; /* content drifts left -> right */
      wrap();
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
