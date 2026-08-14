// app.js — OX Guards shared behaviour

// Theme toggle (dark default, matches brand mark)
(function () {
  const toggle = document.querySelector('[data-theme-toggle]');
  const root = document.documentElement;
  let theme = 'dark';
  root.setAttribute('data-theme', theme);

  function render() {
    toggle.setAttribute('aria-label', 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' mode');
    toggle.innerHTML =
      theme === 'dark'
        ? '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
        : '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }
  if (toggle) {
    render();
    toggle.addEventListener('click', function () {
      theme = theme === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', theme);
      render();
    });
  }
})();

// Sticky header shadow/border on scroll
(function () {
  const header = document.querySelector('.header');
  if (!header) return;
  function onScroll() {
    header.classList.toggle('header--scrolled', window.scrollY > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
})();

// Mobile menu
(function () {
  const openBtn = document.querySelector('[data-menu-open]');
  const closeBtn = document.querySelector('[data-menu-close]');
  const menu = document.querySelector('.mobile-menu');
  if (!openBtn || !menu) return;
  function open() {
    menu.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    menu.classList.remove('is-open');
    document.body.style.overflow = '';
  }
  openBtn.addEventListener('click', open);
  closeBtn && closeBtn.addEventListener('click', close);
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
})();

// Lucide icons
if (window.lucide) {
  window.lucide.createIcons();
}

// Scroll reveal
(function () {
  const items = document.querySelectorAll('[data-reveal]');
  if (!items.length) return;
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  items.forEach((el) => io.observe(el));
})();

// Contact form -> opens a pre-filled email to info@oxguards.com
(function () {
  const form = document.getElementById('quote-form');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name') || '';
    const email = data.get('email') || '';
    const phone = data.get('phone') || '';
    const property = data.get('property') || '';
    const service = data.get('service') || '';
    const message = data.get('message') || '';

    const subject = 'Quote request — ' + (service || 'OX Guards');
    const body =
      'Name: ' + name + '\n' +
      'Email: ' + email + '\n' +
      'Phone: ' + phone + '\n' +
      'Property type: ' + property + '\n' +
      'Service needed: ' + service + '\n\n' +
      'Message:\n' + message;

    const mailto =
      'mailto:info@oxguards.com?subject=' +
      encodeURIComponent(subject) +
      '&body=' +
      encodeURIComponent(body);

    const status = document.getElementById('form-status');
    if (status) {
      status.textContent = 'Opening your email app with this request pre-filled to info@oxguards.com…';
      status.classList.add('is-visible');
    }
    window.location.href = mailto;
  });
})();
