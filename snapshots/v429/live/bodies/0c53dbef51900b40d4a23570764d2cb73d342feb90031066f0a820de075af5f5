(() => {
  const root = document.querySelector('[data-case-directory]');
  if (!root) return;

  const controls = root.querySelector('form');
  const search = controls.querySelector('input');
  const status = controls.querySelector('[role="status"]');
  const empty = root.querySelector('[data-case-empty]');
  const searchable = value => value.normalize('NFKD').replace(/\p{M}/gu, '')
    .toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

  const groups = [...root.querySelectorAll('[data-case-group]')].map(section => {
    const id = section.getAttribute('aria-labelledby');
    const jump = root.querySelector(`a[href="#${id}"]`);
    const cases = [...section.querySelectorAll('[data-case-text]')].map(row => ({
      row,
      text: searchable(row.textContent + ' ' + row.dataset.caseText),
    }));
    return {section, jump, cases};
  });
  const total = groups.reduce((count, group) => count + group.cases.length, 0);

  function filterCases() {
    const query = searchable(search.value);
    const words = query ? query.split(' ') : [];
    let matches = 0;
    for (const {section, jump, cases} of groups) {
      let shown = 0;
      for (const {row, text} of cases) {
        row.hidden = !words.every(word => text.includes(word));
        if (!row.hidden) shown += 1;
      }
      section.hidden = shown === 0;
      jump.hidden = section.hidden;
      matches += shown;
    }
    status.textContent = `${matches} of ${total} public records`;
    empty.hidden = matches !== 0;
  }

  controls.addEventListener('submit', event => event.preventDefault());
  controls.addEventListener('reset', () => {
    search.value = '';
    filterCases();
    search.focus();
  });
  search.addEventListener('input', filterCases);
  controls.hidden = false;
  filterCases();
})();
