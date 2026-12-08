/* Progressive enhancement: content and links remain usable without JavaScript. */
(() => {
  'use strict';

  const menuButton = document.querySelector('.nav-toggle');
  const menu = document.getElementById('primary-navigation');
  if (menuButton && menu) {
    const closeMenu = () => {
      menu.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
    };
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(open));
      menu.classList.toggle('is-open', open);
    });
    menu.addEventListener('click', event => {
      if (event.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        menuButton.focus();
      }
    });
    const desktop = window.matchMedia('(min-width: 701px)');
    desktop.addEventListener('change', () => closeMenu());
  }

  const search = document.getElementById('publication-search');
  const list = document.getElementById('publication-list');
  if (!search || !list) return;

  const buttons = Array.from(document.querySelectorAll('[data-filter]'));
  const papers = Array.from(list.querySelectorAll('.publication'));
  const groups = Array.from(list.querySelectorAll('[data-year-group]'));
  const count = document.getElementById('publication-count');
  const empty = document.getElementById('publication-empty');
  const allowedTopics = new Set(buttons.map(button => button.dataset.filter));
  const initialParams = new URLSearchParams(location.search);
  let topic = allowedTopics.has(initialParams.get('topic')) ? initialParams.get('topic') : 'all';
  search.value = initialParams.get('q') || '';

  const normalize = value => value.toLocaleLowerCase().normalize('NFKC').trim();
  function applyFilters(updateAddress = true) {
    const query = normalize(search.value);
    const terms = query.split(/\s+/).filter(Boolean);
    let visible = 0;
    papers.forEach(paper => {
      const topics = (paper.dataset.topics || '').split(' ');
      const text = normalize(paper.dataset.search || paper.textContent);
      const matches = (topic === 'all' || topics.includes(topic)) && terms.every(term => text.includes(term));
      paper.hidden = !matches;
      if (matches) visible += 1;
    });
    groups.forEach(group => {
      group.hidden = !Array.from(group.querySelectorAll('.publication')).some(paper => !paper.hidden);
    });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === topic)));
    if (count) count.textContent = visible === papers.length ? `${visible} publications` : `${visible} of ${papers.length} publications`;
    if (empty) empty.hidden = visible !== 0;

    if (updateAddress) {
      const url = new URL(location.href);
      if (topic === 'all') url.searchParams.delete('topic'); else url.searchParams.set('topic', topic);
      if (search.value.trim()) url.searchParams.set('q', search.value.trim()); else url.searchParams.delete('q');
      // Some local file preview contexts disallow history changes.
      try { history.replaceState(null, '', url.pathname + url.search + url.hash); } catch (_) { /* Filtering still works. */ }
    }
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    topic = button.dataset.filter;
    applyFilters();
  }));
  search.addEventListener('input', () => applyFilters());
  applyFilters(false);
})();
