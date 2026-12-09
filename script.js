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

  // ---------- Project form: sends via WhatsApp (wa.me prefilled message).
  // Validates locally, then opens WhatsApp in a new tab and shows the
  // in-form success note. (The email version is saved in
  // form-email--go-live.html for go-live on weblitex.com.)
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
      var lines = [
        'New project enquiry — Weblitex',
        'Name: ' + form.elements.name.value.trim(),
        'WhatsApp: ' + form.elements.phone.value.trim(),
        'Service: ' + form.elements.need.value
      ];
      var details = form.elements.message.value.trim();
      if (details) lines.push('Details: ' + details);
      window.open('https://wa.me/923122412719?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
      var success = document.getElementById('formSuccess');
      if (success) {
        success.hidden = false;
        success.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      }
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
  s.src = 'protect.js';
  s.defer = true;
  document.head.appendChild(s);
})();
