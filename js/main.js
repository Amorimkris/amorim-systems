/* ==========================================
   AMORIM SYSTEMS — MAIN JS
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ── LOADING SCREEN ── */
  const loadingScreen = document.getElementById('loading-screen');
  const loadingBar = document.querySelector('.loading-bar');
  const loadingText = document.querySelector('.loading-text');

  const loadingMessages = [
    'INICIALIZANDO SISTEMA...',
    'CARREGANDO MÓDULOS IA...',
    'CALIBRANDO INTERFACE...',
    'SINCRONIZANDO DADOS...',
    'AMORIM SYSTEMS ONLINE',
  ];

  let progress = 0;
  let msgIdx = 0;

  const loadingInterval = setInterval(() => {
    progress += Math.random() * 18 + 6;
    if (progress > 100) progress = 100;

    loadingBar.style.width = progress + '%';

    const targetMsg = Math.floor((progress / 100) * (loadingMessages.length - 1));
    if (targetMsg !== msgIdx) {
      msgIdx = targetMsg;
      loadingText.textContent = loadingMessages[msgIdx];
    }

    if (progress >= 100) {
      clearInterval(loadingInterval);
      loadingText.textContent = loadingMessages[loadingMessages.length - 1];

      setTimeout(() => {
        loadingScreen.classList.add('fade-out');
        setTimeout(() => {
          loadingScreen.style.display = 'none';
          initSite();
        }, 800);
      }, 600);
    }
  }, 120);

  /* ── INIT SITE ── */
  function initSite() {
    initParticles();
    initCursor();
    initNavbar();
    initScrollReveal();
    initCounters();
    initFAQ();
    initCardTilt();
    initTypewriter();
    initBarCharts();
    initMobileMenu();
  }

  /* ── PARTICLES ── */
  function initParticles() {
    const canvas = document.getElementById('canvas-bg');
    if (canvas && window.ParticleSystem) {
      new window.ParticleSystem(canvas);
    }
  }

  /* ── CUSTOM CURSOR ── */
  function initCursor() {
    const cursor = document.getElementById('cursor');
    const ring = document.getElementById('cursor-ring');

    if (!cursor || !ring) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ring.style.left = ringX + 'px';
      ring.style.top = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    document.querySelectorAll('a, button, .service-card, .portfolio-card, .faq-question').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.width = '20px';
        cursor.style.height = '20px';
        cursor.style.background = 'var(--blue-neon)';
        ring.style.width = '60px';
        ring.style.height = '60px';
        ring.style.borderColor = 'var(--blue-neon)';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.width = '';
        cursor.style.height = '';
        cursor.style.background = '';
        ring.style.width = '';
        ring.style.height = '';
        ring.style.borderColor = '';
      });
    });

    if ('ontouchstart' in window) {
      cursor.style.display = 'none';
      ring.style.display = 'none';
    }
  }

  /* ── NAVBAR ── */
  function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  /* ── SCROLL REVEAL ── */
  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    elements.forEach(el => observer.observe(el));
  }

  /* ── COUNTERS ── */
  function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseFloat(el.dataset.counter);
          const suffix = el.dataset.suffix || '';
          const prefix = el.dataset.prefix || '';
          const duration = 2000;
          const start = performance.now();

          function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = target * eased;

            el.textContent = prefix + (Number.isInteger(target)
              ? Math.floor(current)
              : current.toFixed(1)) + suffix;

            if (progress < 1) {
              requestAnimationFrame(update);
            } else {
              el.textContent = prefix + target + suffix;
              el.classList.add('counter-done');
            }
          }

          requestAnimationFrame(update);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(el => observer.observe(el));
  }

  /* ── FAQ ── */
  function initFAQ() {
    document.querySelectorAll('.faq-question').forEach(question => {
      question.addEventListener('click', () => {
        const item = question.parentElement;
        const isOpen = item.classList.contains('active');
        document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
        if (!isOpen) item.classList.add('active');
      });
    });
  }

  /* ── CARD TILT ── */
  function initCardTilt() {
    document.querySelectorAll('.service-card, .glass-card, .ai-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        card.style.transform = `
          perspective(1000px)
          rotateX(${-y * 8}deg)
          rotateY(${x * 8}deg)
          translateY(-8px)
        `;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
        setTimeout(() => { card.style.transition = ''; }, 500);
      });
    });
  }

  /* ── TYPEWRITER ── */
  function initTypewriter() {
    const el = document.getElementById('typewriter-text');
    if (!el) return;

    const phrases = [
      'Sites Premium',
      'Aplicativos Modernos',
      'Inteligência Artificial',
      'Automações Inteligentes',
      'Sistemas Personalizados',
    ];

    let phraseIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function type() {
      const current = phrases[phraseIdx];

      if (!deleting) {
        el.textContent = current.slice(0, charIdx + 1);
        charIdx++;

        if (charIdx === current.length) {
          deleting = true;
          setTimeout(type, 2000);
          return;
        }
      } else {
        el.textContent = current.slice(0, charIdx - 1);
        charIdx--;

        if (charIdx === 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
        }
      }

      setTimeout(type, deleting ? 50 : 80);
    }

    type();
  }

  /* ── BAR CHARTS ── */
  function initBarCharts() {
    const charts = document.querySelectorAll('.chart-bar');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.animationPlayState = 'running';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    charts.forEach(bar => {
      bar.style.animationPlayState = 'paused';
      observer.observe(bar);
    });
  }

  /* ── MOBILE MENU ── */
  function initMobileMenu() {
    const hamburger = document.querySelector('.nav-hamburger');
    const menu = document.querySelector('.mobile-menu');
    const close = document.querySelector('.mobile-close');

    if (!hamburger || !menu) return;

    hamburger.addEventListener('click', () => menu.classList.add('open'));
    close?.addEventListener('click', () => menu.classList.remove('open'));

    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => menu.classList.remove('open'));
    });
  }

  /* ── FORM SUBMIT ── */
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const btn = form.querySelector('.form-submit');
      const name = form.querySelector('#f-name')?.value || '';
      const service = form.querySelector('#f-service')?.value || '';

      btn.textContent = 'ENVIANDO...';
      btn.disabled = true;

      setTimeout(() => {
        const message = encodeURIComponent(
          `Olá, vim através do site da Amorim Systems e gostaria de solicitar um projeto.\n\nNome: ${name}\nServiço: ${service}`
        );
        window.open(`https://wa.me/5564992809321?text=${message}`, '_blank');
        btn.textContent = 'MENSAGEM ENVIADA ✓';
        btn.style.background = 'linear-gradient(135deg, #25d366, #128c7e)';

        setTimeout(() => {
          btn.textContent = 'SOLICITAR PROJETO';
          btn.disabled = false;
          btn.style.background = '';
          form.reset();
        }, 3000);
      }, 1000);
    });
  }

  /* ── SMOOTH SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── PARALLAX ── */
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
      heroContent.style.transform = `translateY(${scrollY * 0.15}px)`;
    }

    const heroBg = document.querySelector('.hero-bg-glow');
    if (heroBg) {
      heroBg.style.transform = `translate(-50%, calc(-50% + ${scrollY * 0.1}px))`;
    }
  });

});
