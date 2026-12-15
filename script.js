(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#navigation');
  if (menu && nav) {
    const bar = menu.closest('.nav');
    menu.hidden = false;
    const setOpen = open => {
      menu.setAttribute('aria-expanded', String(open));
      if (bar) bar.classList.toggle('is-open', open);
    };
    const close = () => setOpen(false);
    menu.addEventListener('click', () => setOpen(menu.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', event => { if (event.target.closest('a')) close(); });
    document.addEventListener('click', event => {
      if (menu.getAttribute('aria-expanded') !== 'true') return;
      if (event.target.closest('.nav')) return;
      close();
    });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { close(); menu.focus(); } });
  }
  const pages = Array.from(document.querySelectorAll('.document-page'));
  const tabs = Array.from(document.querySelectorAll('.page-tab'));
  const controls = document.querySelector('.viewer-controls');
  if (!pages.length || !controls) return;
  const previous = document.querySelector('#previous');
  const next = document.querySelector('#next');
  const counter = document.querySelector('#page-counter');
  let current = 0;
  function show(index) {
    current = Math.max(0, Math.min(index, pages.length - 1));
    pages.forEach((page, i) => { page.hidden = i !== current; });
    tabs.forEach((tab, i) => {
      if (i === current) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    });
    previous.disabled = current === 0;
    next.disabled = current === pages.length - 1;
    counter.textContent = `Page ${current + 1} sur ${pages.length}`;
  }
  tabs.forEach((tab, index) => tab.addEventListener('click', event => { event.preventDefault(); show(index); }));
  previous.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  controls.hidden = false;
  const initial = pages.findIndex(page => '#' + page.id === location.hash);
  show(initial < 0 ? 0 : initial);
})();
