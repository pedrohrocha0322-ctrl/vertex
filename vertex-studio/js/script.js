/* =========================================================
   Vertex Studio — script.js
   Interações: menu mobile, scroll suave, reveal, formulários.
   ========================================================= */

(function () {
  'use strict';

  /* ---------- Mobile nav toggle ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');

  function closeNav() {
    if (!toggle || !navList) return;
    toggle.classList.remove('open');
    navList.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  function toggleNav() {
    if (!toggle || !navList) return;
    const isOpen = navList.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  }

  if (toggle && navList) {
    toggle.addEventListener('click', toggleNav);

    navList.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('click', (event) => {
      if (!navList.classList.contains('open')) return;
      const target = event.target;
      if (target instanceof Node &&
          !navList.contains(target) &&
          !toggle.contains(target)) {
        closeNav();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeNav();
    });
  }

  /* ---------- Smooth anchor scroll (fallback) ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (event) {
      const href = this.getAttribute('href');
      if (!href || href === '#' || href.length < 2) return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      const headerHeight = parseInt(getComputedStyle(document.documentElement)
        .getPropertyValue('--header-h')) || 76;
      const top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight + 1;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Header shadow on scroll ---------- */
  const header = document.querySelector('.site-header');
  if (header) {
    let lastY = 0;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 8) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Login form (demo) ---------- */
  const loginForm = document.querySelector('#login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const msg = loginForm.querySelector('.form-message');
      const email = loginForm.querySelector('#email');
      const password = loginForm.querySelector('#password');

      if (msg) {
        msg.className = 'form-message';
        msg.textContent = '';
      }

      if (!email.value.trim() || !password.value.trim()) {
        if (msg) {
          msg.classList.add('error');
          msg.textContent = 'Preencha e-mail e senha para continuar.';
        }
        return;
      }

      if (msg) {
        msg.classList.add('success');
        msg.textContent = 'Credenciais recebidas. Em breve você terá acesso à plataforma.';
      }
      loginForm.reset();
    });
  }

  /* ---------- Contact form (demo) ---------- */
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const msg = contactForm.querySelector('.form-message');
      const name = contactForm.querySelector('#name');
      const email = contactForm.querySelector('#email');
      const message = contactForm.querySelector('#message');

      if (msg) {
        msg.className = 'form-message';
        msg.textContent = '';
      }

      if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
        if (msg) {
          msg.classList.add('error');
          msg.textContent = 'Preencha todos os campos para enviar sua mensagem.';
        }
        return;
      }

      if (msg) {
        msg.classList.add('success');
        msg.textContent = 'Mensagem enviada. Em breve nosso time entrará em contato.';
      }
      contactForm.reset();
    });
  }

  /* ---------- Plan selection (planos.html) ---------- */
  document.querySelectorAll('[data-plan]').forEach((button) => {
    button.addEventListener('click', () => {
      const plan = button.getAttribute('data-plan');
      window.location.href = 'contato.html?plano=' + encodeURIComponent(plan || '');
    });
  });

  /* ---------- Current year in footer ---------- */
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
})();
