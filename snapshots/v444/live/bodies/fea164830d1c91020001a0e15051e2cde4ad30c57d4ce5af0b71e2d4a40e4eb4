(() => {
  const choices = {
    '-2': {
      label: 'δ = ¼',
      note: 'Both roots are represented exactly. Both calculations give 2 at step 2.'
    },
    '-53': {
      label: 'δ = 2⁻⁵³',
      note: 'The larger root rounds to 1. The smaller root is the representable number immediately below 1. The root formula gives 1 at step 2, while the position and difference update gives 2.'
    },
    '-55': {
      label: 'δ = 2⁻⁵⁵',
      note: 'Both roots round to 1. The root formula returns 0 at step 2. The position and difference update returns 2.'
    },
    collision: {
      label: 'δ = 0',
      note: 'The roots coincide exactly. The quotient is 0/0. The difference stays at 1, so sₙ = n.'
    }
  };

  for (const demo of document.querySelectorAll('[data-merging-modes]')) {
    const controls = demo.querySelector('[data-mode-controls]');
    const buttons = [...demo.querySelectorAll('[data-mode-exponent]')];
    const rows = [...demo.querySelectorAll('[data-mode-step]')];
    const caption = demo.querySelector('[data-mode-choice]');
    const status = demo.querySelector('[data-mode-status]');

    function update(exponent) {
      const { label, note } = choices[exponent];
      const delta = exponent === 'collision' ? 0 : 2 ** Number(exponent);
      const upperRoot = 1 + delta;
      const lowerRoot = 1 - delta;
      let upperPower = upperRoot;
      let lowerPower = lowerRoot;
      let position = 0;
      let difference = 1;
      let step = 1;

      for (const row of rows) {
        const displayedStep = Number(row.dataset.modeStep);
        while (step < displayedStep) {
          upperPower *= upperRoot;
          lowerPower *= lowerRoot;
          const nextDifference = difference + delta * delta * position;
          position += difference;
          difference = nextDifference;
          step += 1;
        }
        row.querySelector('[data-mode-quotient]').textContent =
          delta === 0 ? 'Undefined' : String((upperPower - lowerPower) / (2 * delta));
        row.querySelector('[data-mode-position]').textContent = String(position + difference);
      }

      caption.textContent = label;
      status.textContent = `At ${label}, ${note.charAt(0).toLowerCase()}${note.slice(1)}`;
      for (const button of buttons) {
        button.setAttribute('aria-pressed', String(button.dataset.modeExponent === exponent));
      }
    }

    for (const button of buttons) {
      button.addEventListener('click', () => update(button.dataset.modeExponent));
    }
    update('-55');
    controls.hidden = false;
  }
})();
