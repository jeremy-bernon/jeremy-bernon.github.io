(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const french = document.documentElement.lang === 'fr';
  const header = document.querySelector('.header-layout');
  const menu = byId('navigation');
  const toggle = document.querySelector('.menu-toggle');

  function setOpen(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }
  header.classList.add('js');
  toggle.hidden = false;
  toggle.addEventListener('click', event => {
    const open = !menu.classList.contains('open');
    setOpen(open);
    if (open && event.detail === 0) menu.querySelector('a').focus({preventScroll:true});
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!toggle.contains(event.target)) setOpen(false);
  });
  header.addEventListener('focusout', event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) setOpen(false);
  });
  window.matchMedia('(max-width:64rem)').addEventListener('change', () => setOpen(false));

  // Switching languages keeps the reader in the same section without changing the French home page.
  const sections = [...document.querySelectorAll('main section[id]')];
  const jumpLinks = [...menu.querySelectorAll('a[href^="#"]')];
  const languages = [...document.querySelectorAll('.langs a')];
  const setLanguageDestination = hash => {
    languages.forEach(link => {
      if (link.hash !== hash) link.hash = hash;
    });
  };
  let settle;
  const anchorTarget = () => sections.some(s => '#' + s.id === location.hash) ? location.hash : '';
  setLanguageDestination(anchorTarget());
  window.addEventListener('hashchange', () => setLanguageDestination(anchorTarget()));
  const updatePosition = () => {
    const current = sections.filter(section => section.getBoundingClientRect().top <= window.innerHeight * .35).pop();
    const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 36
      || byId('contact').getBoundingClientRect().top <= window.innerHeight * .50;
    const hash = bottom ? '#contact' : current ? '#' + current.id : '';
    jumpLinks.forEach(link => {
      if (link.hash === hash) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    // Keep language links stable while the page is moving to a new anchor.
    clearTimeout(settle);
    settle = setTimeout(() => {
      const explicit = anchorTarget();
      const bounds = explicit ? byId(explicit.slice(1)).getBoundingClientRect() : null;
      const inView = bounds && bounds.top < window.innerHeight * .68 && bounds.bottom >= window.innerHeight * .46;
      setLanguageDestination(inView && !bottom ? explicit : hash);
    }, 350);
  };
  window.addEventListener('resize', updatePosition);
  window.addEventListener('load', updatePosition);
  let pending = false;
  window.addEventListener('scroll', () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => { updatePosition(); pending = false; });
  }, {passive:true});
  updatePosition();

  // Visitors without a default mail app can still use the visible address.
  const copy = byId('copy');
  const note = byId('copy-note');
  const email = byId('email');
  let timeout;
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    clearTimeout(timeout);
    let ok = false;
    try {
      await navigator.clipboard.writeText(email.textContent.trim());
      ok = true;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(email);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      try { ok = document.execCommand('copy'); } catch { /* Leave the address selected. */ }
      if (ok) selection.removeAllRanges();
    }
    copy.classList.toggle('is-copied', ok);
    note.textContent = ok
      ? (french ? 'Adresse copiée.' : 'Email address copied.')
      : (french ? 'Adresse sélectionnée. Utilisez la commande Copier.' : 'Address selected. Use the Copy command.');
    timeout = window.setTimeout(() => {
      copy.classList.remove('is-copied');
      note.textContent = '';
    }, 3500);
  });
})();

