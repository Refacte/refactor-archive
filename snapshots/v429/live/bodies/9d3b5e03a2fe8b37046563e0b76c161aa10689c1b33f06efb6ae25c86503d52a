(() => {
  const form = document.querySelector('#search-mathematics');
  if (!form) return;
  const input = form.querySelector('input');
  const clear = form.querySelector('button');
  const status = form.querySelector('[role="status"]');
  const alternatives = form.querySelector('[data-search-alternatives]');
  const directory = document.getElementById('worked-mathematics');

  function normalize(text) {
    return text.normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/[\u2010-\u2014\u2212-]/g, ' ')
      .replace(/\s*([=/])\s*/g, '$1').replace(/\s+%/g, '%').replace(/\s+/g, ' ').trim();
  }

  const groups = Array.from(directory.querySelectorAll('.mathematics-group'), element => ({
    element,
    name: normalize(element.querySelector('h2').textContent),
    count: element.querySelector('[data-result-count]'),
    rows: Array.from(element.querySelectorAll('[data-mathematics-id]'), row => ({
      row,
      text: normalize([row.querySelector('h3').textContent, row.querySelector('.meta').textContent,
        ...Array.from(row.querySelectorAll('p'), p => p.textContent), row.dataset.searchTerms].join(' ')),
    })),
  }));
  const total = groups.reduce((sum, group) => sum + group.rows.length, 0);

  function showMatches() {
    const query = normalize(input.value);
    const words = query ? query.split(' ') : [];
    let found = 0;
    for (const group of groups) {
      let shown = 0;
      for (const {row, text} of group.rows) {
        const matches = query === group.name || words.every(word => text.includes(word));
        row.hidden = !matches;
        if (matches) shown++;
      }
      found += shown;
      group.element.hidden = shown === 0;
      const size = group.rows.length;
      group.count.textContent = shown === size ? size + ' articles' : shown + ' of ' + size + ' articles';
    }
    clear.hidden = !input.value;
    if (alternatives) alternatives.hidden = !query || found > 0;
    if (!query) status.textContent = 'Search all ' + total + ' worked articles by title, topic, or mathematical term.';
    else if (found) status.textContent = found + ' of ' + total + ' worked articles match.';
    else status.textContent = 'No worked articles match. Try another term or clear the search.';
  }

  function saveQuery() {
    const url = new URL(location.href);
    const query = input.value.trim();
    if (query) {
      url.searchParams.set('q', query);
      url.hash = form.id;
    } else {
      url.searchParams.delete('q');
    }
    if (url.href !== location.href) history.replaceState(history.state, '', url);
  }

  function restoreQuery() {
    input.value = new URLSearchParams(location.search).get('q') || '';
    showMatches();
  }

  form.addEventListener('submit', event => event.preventDefault());
  input.addEventListener('input', () => { showMatches(); saveQuery(); });
  clear.addEventListener('click', () => {
    input.value = '';
    showMatches();
    saveQuery();
    input.focus();
  });
  window.addEventListener('popstate', restoreQuery);
  window.addEventListener('hashchange', () => {
    const target = groups.find(group => '#' + group.element.id === location.hash);
    if (!target?.element.hidden) return;
    input.value = '';
    showMatches();
    saveQuery();
    target.element.scrollIntoView();
  });
  form.hidden = false;
  restoreQuery();
})();
