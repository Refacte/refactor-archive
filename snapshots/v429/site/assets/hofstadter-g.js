(() => {
  const explorer = document.getElementById("shift-the-digits");
  if (!explorer) return;

  const form = explorer.querySelector("[data-g-form]");
  const input = explorer.querySelector("[data-g-input]");
  const decomposition = explorer.querySelector("[data-g-decomposition]");
  const result = explorer.querySelector("[data-g-result]");
  const trace = explorer.querySelector("[data-g-trace]");
  const summary = explorer.querySelector("[data-g-summary]");
  const steps = explorer.querySelector("[data-g-steps]");
  const fullShift = explorer.querySelector("[data-g-full-shift]");

  function shiftWeights(n) {
    const weights = [0n, 1n, 1n];
    while (weights[weights.length - 1] < n) {
      weights.push(weights[weights.length - 1] + weights[weights.length - 2]);
    }
    let remainder = n;
    let value = 0n;
    const terms = [];
    for (let index = weights.length - 1; index >= 2 && remainder > 0n; index--) {
      const weight = weights[index];
      if (weight > remainder) continue;
      const predecessor = weights[index - 1];
      terms.push({ index, weight, predecessor, before: remainder, after: remainder - weight });
      remainder -= weight;
      value += predecessor;
    }
    return { terms, value };
  }

  function appendWeight(row, index, value) {
    const subscript = document.createElement("sub");
    subscript.textContent = String(index);
    row.append("F", subscript, " = " + value);
  }

  function showSteps(terms) {
    const rows = document.createDocumentFragment();
    for (const term of terms) {
      const row = document.createElement("li");
      row.append("From " + term.before + ", choose ");
      appendWeight(row, term.index, term.weight);
      row.append(", leaving " + term.after + ". Its predecessor is ");
      appendWeight(row, term.index - 1, term.predecessor);
      row.append(".");
      rows.append(row);
    }
    steps.replaceChildren(rows);
  }

  function clearResult(message) {
    decomposition.hidden = true;
    trace.hidden = true;
    result.textContent = message;
  }

  function compute() {
    const text = input.value.trim();
    if (!/^[0-9]{1,80}$/.test(text)) {
      input.setAttribute("aria-invalid", "true");
      clearResult("Enter a nonnegative integer using 1 to 80 decimal digits.");
      return;
    }
    input.removeAttribute("aria-invalid");
    const n = BigInt(text);
    const { terms, value } = shiftWeights(n);
    decomposition.hidden = false;
    trace.hidden = terms.length === 0;
    if (terms.length === 0) {
      decomposition.textContent = "The decomposition of 0 has no weights.";
      result.textContent = "G(0) = 0, the empty sum.";
      return;
    }

    const weightSum = terms.map(term => term.weight).join(" + ");
    const shiftedSum = terms.map(term => term.predecessor).join(" + ");
    const shortSum = terms.length <= 6;
    decomposition.textContent = shortSum
      ? (terms.length === 1 ? n + " is a single Fibonacci weight." : n + " = " + weightSum + ".")
      : "The decomposition of " + n + " uses " + terms.length + " weights.";
    result.textContent = shortSum && terms.length > 1
      ? "G(" + n + ") = " + shiftedSum + " = " + value + "."
      : "G(" + n + ") = " + value + ".";
    summary.textContent = terms.length === 1 ? "The greedy choice" : "The " + terms.length + " greedy choices";
    trace.open = shortSum;
    fullShift.hidden = shortSum;
    fullShift.textContent = shortSum ? "" : n + " = " + weightSum + ". G(" + n + ") = " + shiftedSum + " = " + value + ".";
    showSteps(terms);
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    compute();
  });
  input.addEventListener("input", () => {
    input.removeAttribute("aria-invalid");
    clearResult("Choose Compute G(n) to evaluate the new entry.");
  });
  for (const button of form.querySelectorAll("[data-g-example]")) {
    button.addEventListener("click", () => {
      input.value = button.dataset.gExample;
      compute();
    });
  }
  compute();
  form.hidden = false;
})();
