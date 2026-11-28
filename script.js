/**
 * WEBLITEX (WWW.WEBLITEX.COM) — INTERACTIVE ENGINE
 * Interactive carousel, sticky nav, tabs, counters, notifications & form delivery
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Nav Shrink on Scroll (Smooth proportional scaling)
  const navContainer = document.getElementById('navContainer');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navContainer.classList.add('scrolled');
    } else {
      navContainer.classList.remove('scrolled');
    }
  });

  // 2. Mobile Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mLinks = document.querySelectorAll('.m-link');

  if (menuToggle && mobileMenu) {
    function toggleMobileMenu(e) {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      const isOpen = mobileMenu.classList.toggle('active');
      menuToggle.classList.toggle('active', isOpen);
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }

    menuToggle.addEventListener('click', toggleMobileMenu);

    mLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (!mobileMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        menuToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
        menuToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 3. Navigation Links ScrollSpy & Active Indicator Underline
  const desktopNavLinks = document.querySelectorAll('.nav-links a');
  const mobileNavLinks = document.querySelectorAll('.mobile-links a');
  const allNavAnchors = document.querySelectorAll('.nav-links a[href^="#"], .mobile-links a[href^="#"]');

  const spySections = [
    { id: 'home', el: document.getElementById('home'), targetHref: '#home' },
    { id: 'projects', el: document.getElementById('projects'), targetHref: '#projects' },
    { id: 'process', el: document.getElementById('process'), targetHref: '#process' },
    { id: 'AboutUs', el: document.getElementById('AboutUs'), targetHref: '#AboutUs' },
    { id: 'Reference', el: document.getElementById('Reference'), targetHref: '#Reference' },
    { id: 'faq', el: document.getElementById('faq'), targetHref: '#faq' }
  ];

  function setActiveNavLink(targetHref) {
    if (!targetHref) return;
    desktopNavLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === targetHref || (targetHref === '#home' && (href === '#home' || href === 'index.html#home'))) {
        link.classList.add('is-active');
      } else if (href && href.startsWith('#')) {
        link.classList.remove('is-active');
      }
    });

    mobileNavLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === targetHref || (targetHref === '#home' && (href === '#home' || href === 'index.html#home'))) {
        link.classList.add('is-active');
      } else if (href && href.startsWith('#')) {
        link.classList.remove('is-active');
      }
    });
  }

  // Smooth scroll and immediate active highlight on click
  allNavAnchors.forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetHref = anchor.getAttribute('href');
      if (targetHref && targetHref.startsWith('#')) {
        const targetElement = document.getElementById(targetHref.substring(1));
        if (targetElement) {
          e.preventDefault();
          setActiveNavLink(targetHref);
          const navOffset = 80;
          const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
          window.scrollTo({
            top: targetHref === '#home' ? 0 : Math.max(0, elementPosition - navOffset),
            behavior: 'smooth'
          });
          if (history.pushState) {
            history.pushState(null, null, targetHref);
          }
        }
      }
    });
  });

  // Dynamic ScrollSpy
  if (document.getElementById('home') && document.getElementById('AboutUs')) {
    let scrollTimeout;
    window.addEventListener('scroll', () => {
      if (scrollTimeout) return;
      scrollTimeout = setTimeout(() => {
        scrollTimeout = null;
        const scrollPosition = window.scrollY + 160;

        if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 100) {
          setActiveNavLink('#Reference');
          return;
        }

        let currentSectionHref = '#home';
        spySections.forEach(section => {
          if (section.el) {
            const sectionTop = section.el.offsetTop;
            if (scrollPosition >= sectionTop) {
              currentSectionHref = section.targetHref;
            }
          }
        });
        setActiveNavLink(currentSectionHref);
      }, 40);
    });

    if (window.location.hash) {
      setTimeout(() => {
        setActiveNavLink(window.location.hash);
      }, 100);
    }
  }

  // 4. Featured Projects Modern Scroll-Snap Carousel (B3)
  const carouselContainer = document.querySelector('.carousel-container');
  const carousel = document.getElementById('projectCarousel');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const dots = document.querySelectorAll('.carousel-dots .dot');
  const projectCards = document.querySelectorAll('.project-card');

  if (carouselContainer && projectCards.length > 0) {
    function getCardStep() {
      const card = projectCards[0];
      return card ? card.offsetWidth + 24 : 380;
    }

    function updateActiveDot() {
      const scrollLeft = carouselContainer.scrollLeft;
      const step = getCardStep();
      const activeIdx = Math.round(scrollLeft / step);
      dots.forEach((dot, idx) => {
        if (idx === Math.min(activeIdx, dots.length - 1)) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const step = getCardStep();
        carouselContainer.scrollBy({ left: step, behavior: 'smooth' });
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        const step = getCardStep();
        carouselContainer.scrollBy({ left: -step, behavior: 'smooth' });
      });
    }

    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        const step = getCardStep();
        carouselContainer.scrollTo({ left: idx * step, behavior: 'smooth' });
        dots.forEach(d => d.classList.remove('active'));
        dot.classList.add('active');
      });
    });

    carouselContainer.addEventListener('scroll', () => {
      window.requestAnimationFrame(updateActiveDot);
    }, { passive: true });
  }

  // 5. Support / Services Tabs (B5)
  const tabTriggers = document.querySelectorAll('.tab-trigger');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabTriggers.forEach(btn => {
    btn.addEventListener('click', () => {
      tabTriggers.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tabPanels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const targetId = btn.getAttribute('data-target');
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
    });
  });

  // 6. Number Counter Animation on Scroll (B4)
  const counters = document.querySelectorAll('.counter-value');
  let animated = false;

  // 6b. FAQ Accordion Interaction (B9)
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    if (trigger) {
      trigger.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');
        // Close all items
        faqItems.forEach(other => {
          other.classList.remove('active');
          const otherTrigger = other.querySelector('.faq-trigger');
          if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
        });
        // Toggle clicked item
        if (!isOpen) {
          item.classList.add('active');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    }
  });

  // 6c. Scroll Reveal Animations (B13)
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealElements = document.querySelectorAll('.reveal, .process-card, .achievement-card, .social-media-container, .contact-info, .contact-form');
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('revealed'));
  }

  function runCounters() {
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const duration = 1600;
      const stepTime = 25;
      const totalSteps = duration / stepTime;
      const increment = target / totalSteps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          counter.textContent = target;
          clearInterval(timer);
        } else {
          counter.textContent = Math.floor(current);
        }
      }, stepTime);
    });
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        runCounters();
      }
    });
  }, { threshold: 0.3 });

  const achievementsSec = document.querySelector('.achievements-section');
  if (achievementsSec) observer.observe(achievementsSec);

  // 7. Contact Form Direct Delivery with FormSubmit & Anti-Spam Protection
  const contactForm = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');
  const hiddenContactIframe = document.getElementById('hidden_contact_iframe');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('.submit-btn');
      const nameInput = contactForm.querySelector('#name');
      const emailInput = contactForm.querySelector('#email');
      const phoneInput = contactForm.querySelector('#phone');
      const serviceInput = contactForm.querySelector('#service');
      const messageInput = contactForm.querySelector('#message');
      const honeyInput = contactForm.querySelector('input[name="_honey"]');
      const replytoInput = document.getElementById('replytoInput');
      const subjectInput = document.getElementById('subjectInput');

      // Honeypot spam check: if filled by bot, silently succeed
      if (honeyInput && honeyInput.value) {
        console.warn('Spam detected via honeypot.');
        formMessage.style.color = '#00D2B4';
        formMessage.innerHTML = '<svg class="ic" aria-hidden="true"><use href="icons.svg#fa-circle-check"/></svg> Thank you! Your message has been received.';
        contactForm.reset();
        return;
      }

      const nameVal = nameInput ? nameInput.value.trim() : '';
      const emailVal = emailInput ? emailInput.value.trim() : '';
      const phoneVal = phoneInput ? phoneInput.value.trim() : '';
      const serviceVal = serviceInput ? serviceInput.value : '';
      const messageVal = messageInput ? messageInput.value.trim() : '';

      // 1. Validate required fields
      if (!nameVal || !emailVal || !messageVal) {
        formMessage.style.color = '#F87171';
        formMessage.innerHTML = '<svg class="ic" aria-hidden="true"><use href="icons.svg#fa-circle-exclamation"/></svg> Please fill out all required fields (Name, Email, Message).';
        return;
      }

      // 2. Strict Email Format Validation
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(emailVal)) {
        formMessage.style.color = '#F87171';
        formMessage.innerHTML = '<svg class="ic" aria-hidden="true"><use href="icons.svg#fa-circle-exclamation"/></svg> Please provide a valid email address (e.g., name@gmail.com).';
        emailInput.focus();
        return;
      }

      // 3. Map reply-to and customized subject
      const customSubject = `New Project Inquiry from ${nameVal} - Weblitex`;
      if (replytoInput) replytoInput.value = emailVal;
      if (subjectInput) subjectInput.value = customSubject;

      // 4. Update UI to sending state
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<svg class="ic ic-spin" aria-hidden="true"><use href="icons.svg#fa-circle-notch"/></svg> Sending...';
      submitBtn.disabled = true;
      formMessage.style.color = '#94A3B8';
      formMessage.innerHTML = '<svg class="ic ic-spin" aria-hidden="true"><use href="icons.svg#fa-circle-notch"/></svg> Sending your message to weblitexagency@gmail.com...';

      // 5. Submit via FormSubmit AJAX or fallback to native iframe submission
      try {
        const payload = {
          name: nameVal,
          email: emailVal,
          phone: phoneVal || 'Not provided',
          service: serviceVal || 'General Inquiry',
          message: messageVal,
          _subject: customSubject,
          _replyto: emailVal,
          _template: 'table'
        };

        const response = await fetch('https://formsubmit.co/ajax/weblitexagency@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        const result = await response.json().catch(() => ({}));

        if (result.success === 'true' || result.success === true) {
          formMessage.style.color = '#00D2B4';
          formMessage.innerHTML = `<svg class="ic" aria-hidden="true"><use href="icons.svg#fa-circle-check"/></svg> Thank you, <strong>${nameVal}</strong>! Your message has been sent successfully to Weblitex.`;
          contactForm.reset();
        } else if (result.message && result.message.toLowerCase().includes('activation')) {
          formMessage.style.color = '#FBBF24';
          formMessage.innerHTML = '<svg class="ic" aria-hidden="true"><use href="icons.svg#fa-envelope-open-text"/></svg> <strong>Activation Notice:</strong> Please check <strong>weblitexagency@gmail.com</strong> and click the FormSubmit activation link.';
          contactForm.reset();
        } else {
          // If AJAX response has another format, submit via iframe fallback
          if (hiddenContactIframe) {
            hiddenContactIframe.onload = function() {
              formMessage.style.color = '#00D2B4';
              formMessage.innerHTML = `<svg class="ic" aria-hidden="true"><use href="icons.svg#fa-circle-check"/></svg> Thank you, <strong>${nameVal}</strong>! Your message has been sent successfully to Weblitex.`;
              contactForm.reset();
            };
          }
          contactForm.submit();
        }
      } catch (err) {
        console.warn('AJAX submission failed, attempting native iframe fallback:', err);
        if (hiddenContactIframe) {
          hiddenContactIframe.onload = function() {
            formMessage.style.color = '#00D2B4';
            formMessage.innerHTML = `<svg class="ic" aria-hidden="true"><use href="icons.svg#fa-circle-check"/></svg> Thank you, <strong>${nameVal}</strong>! Your message has been sent successfully to Weblitex.`;
            contactForm.reset();
          };
        }
        contactForm.submit();
      } finally {
        submitBtn.innerHTML = originalBtnText;
        submitBtn.disabled = false;
      }
    });
  }

  // 8. Legal Modals (Privacy Policy, Terms of Service, Cookie Settings)
  const privacyModal = document.getElementById('privacyModal');
  const privacyModalBackdrop = document.getElementById('privacyModalBackdrop');
  const openPrivacyPolicyBtn = document.getElementById('openPrivacyPolicyBtn');
  const closePrivacyModalBtn = document.getElementById('closePrivacyModalBtn');
  const closePrivacyModalFooterBtn = document.getElementById('closePrivacyModalFooterBtn');

  function openPrivacyModal() {
    if (privacyModal) privacyModal.classList.add('active');
    if (privacyModalBackdrop) privacyModalBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closePrivacyModal() {
    if (privacyModal) privacyModal.classList.remove('active');
    if (privacyModalBackdrop) privacyModalBackdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (openPrivacyPolicyBtn) openPrivacyPolicyBtn.addEventListener('click', openPrivacyModal);
  if (closePrivacyModalBtn) closePrivacyModalBtn.addEventListener('click', closePrivacyModal);
  if (closePrivacyModalFooterBtn) closePrivacyModalFooterBtn.addEventListener('click', closePrivacyModal);
  if (privacyModalBackdrop) privacyModalBackdrop.addEventListener('click', closePrivacyModal);

  // Terms of Service Modal Controls
  const termsModal = document.getElementById('termsModal');
  const termsModalBackdrop = document.getElementById('termsModalBackdrop');
  const openTermsBtn = document.getElementById('openTermsBtn');
  const closeTermsModalBtn = document.getElementById('closeTermsModalBtn');
  const closeTermsModalFooterBtn = document.getElementById('closeTermsModalFooterBtn');

  function openTermsModal() {
    if (termsModal) termsModal.classList.add('active');
    if (termsModalBackdrop) termsModalBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeTermsModal() {
    if (termsModal) termsModal.classList.remove('active');
    if (termsModalBackdrop) termsModalBackdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (openTermsBtn) openTermsBtn.addEventListener('click', openTermsModal);
  if (closeTermsModalBtn) closeTermsModalBtn.addEventListener('click', closeTermsModal);
  if (closeTermsModalFooterBtn) closeTermsModalFooterBtn.addEventListener('click', closeTermsModal);
  if (termsModalBackdrop) termsModalBackdrop.addEventListener('click', closeTermsModal);

  // Cookie Settings Modal Controls
  const cookieSettingsModal = document.getElementById('cookieSettingsModal');
  const cookieSettingsModalBackdrop = document.getElementById('cookieSettingsModalBackdrop');
  const closeCookieSettingsModalBtn = document.getElementById('closeCookieSettingsModalBtn');
  const saveCookieSettingsBtn = document.getElementById('saveCookieSettingsBtn');
  const acceptAllCookieSettingsBtn = document.getElementById('acceptAllCookieSettingsBtn');

  function openCookieSettingsModal() {
    if (cookieSettingsModal) cookieSettingsModal.classList.add('active');
    if (cookieSettingsModalBackdrop) cookieSettingsModalBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeCookieSettingsModal() {
    if (cookieSettingsModal) cookieSettingsModal.classList.remove('active');
    if (cookieSettingsModalBackdrop) cookieSettingsModalBackdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (openCookieSettingsBtn) {
    openCookieSettingsBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openCookieSettingsModal();
    });
  }

  if (closeCookieSettingsModalBtn) closeCookieSettingsModalBtn.addEventListener('click', closeCookieSettingsModal);
  if (cookieSettingsModalBackdrop) cookieSettingsModalBackdrop.addEventListener('click', closeCookieSettingsModal);

  if (saveCookieSettingsBtn) {
    saveCookieSettingsBtn.addEventListener('click', () => {
      const perf = document.getElementById('prefPerfCookies')?.checked ?? true;
      const analytics = document.getElementById('prefAnalyticsCookies')?.checked ?? true;
      localStorage.setItem('weblitex_cookie_prefs', JSON.stringify({ necessary: true, performance: perf, analytics: analytics }));
      closeCookieSettingsModal();
    });
  }

  if (acceptAllCookieSettingsBtn) {
    acceptAllCookieSettingsBtn.addEventListener('click', () => {
      const perfInput = document.getElementById('prefPerfCookies');
      const analyticsInput = document.getElementById('prefAnalyticsCookies');
      if (perfInput) perfInput.checked = true;
      if (analyticsInput) analyticsInput.checked = true;
      localStorage.setItem('weblitex_cookie_prefs', JSON.stringify({ necessary: true, performance: true, analytics: true }));
      closeCookieSettingsModal();
    });
  }

  // Global ESC key to close any active modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closePrivacyModal();
      closeTermsModal();
      closeCookieSettingsModal();
    }
  });

  // ============================================================
  // 9. Smooth Scrolling Animation & Easing Effect for All Links
  // ============================================================
  function animatedSmoothScroll(targetY, duration = 750) {
    const startY = window.pageYOffset || document.documentElement.scrollTop;
    const distance = targetY - startY;
    if (Math.abs(distance) < 5) return;

    let startTime = null;

    // Cubic easeInOut curve for a fluid, luxurious scrolling feel
    function easeInOutCubic(t, b, c, d) {
      t /= d / 2;
      if (t < 1) return (c / 2) * t * t * t + b;
      t -= 2;
      return (c / 2) * (t * t * t + 2) + b;
    }

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const currentPos = easeInOutCubic(Math.min(progress, duration), startY, distance, duration);
      window.scrollTo(0, currentPos);

      if (progress < duration) {
        requestAnimationFrame(step);
      } else {
        window.scrollTo(0, targetY);
      }
    }

    requestAnimationFrame(step);
  }

  function handleAnchorSmoothScroll(e) {
    const anchor = e.currentTarget;
    const href = anchor.getAttribute('href');
    if (!href || href === '#' || href === 'javascript:void(0)') return;

    // Determine if anchor target is on the current page
    let targetId = '';
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';

    if (href.startsWith('#')) {
      targetId = href.substring(1);
    } else if (href.includes('#')) {
      const parts = href.split('#');
      const linkPath = parts[0].split('/').pop() || 'index.html';
      if (linkPath === currentPath || (linkPath === '' && currentPath === 'index.html') || (linkPath === 'index.html' && currentPath === '')) {
        targetId = parts[1];
      }
    }

    if (targetId) {
      let targetEl = document.getElementById(targetId);
      if (!targetEl && (targetId.toLowerCase() === 'home' || targetId.toLowerCase() === 'top')) {
        targetEl = document.body;
      }

      if (targetEl) {
        e.preventDefault();

        // Close mobile drawer if active
        if (menuToggle && mobileMenu && mobileMenu.classList.contains('active')) {
          menuToggle.classList.remove('active');
          mobileMenu.classList.remove('active');
        }

        // Calculate target coordinate with sticky navbar offset + extra comfort margin
        const navEl = document.getElementById('navContainer') || document.querySelector('.navbar');
        const navOffset = navEl ? navEl.offsetHeight : 80;
        const targetRect = targetEl.getBoundingClientRect();
        const currentScrollY = window.pageYOffset || document.documentElement.scrollTop;
        const destinationY = targetId.toLowerCase() === 'home' ? 0 : Math.max(0, targetRect.top + currentScrollY - navOffset - 15);

        animatedSmoothScroll(destinationY, 700);

        // Update URL hash cleanly
        if (history.pushState) {
          history.pushState(null, null, '#' + targetId);
        }
      }
    }
  }

  // Bind smooth scrolling to all anchor links
  document.querySelectorAll('a[href*="#"]').forEach(anchor => {
    anchor.addEventListener('click', handleAnchorSmoothScroll);
  });

  // Handle direct navigation with hash on page load
  if (window.location.hash) {
    const rawHash = window.location.hash.substring(1);
    setTimeout(() => {
      const targetOnLoad = document.getElementById(rawHash);
      if (targetOnLoad) {
        const navEl = document.getElementById('navContainer') || document.querySelector('.navbar');
        const navOffset = navEl ? navEl.offsetHeight : 80;
        const currentScrollY = window.pageYOffset || document.documentElement.scrollTop;
        const destY = Math.max(0, targetOnLoad.getBoundingClientRect().top + currentScrollY - navOffset - 15);
        animatedSmoothScroll(destY, 650);
      }
    }, 150);
  }
});
