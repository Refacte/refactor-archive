(() => {
  const demo = document.getElementById("backward-weight-grid");
  if (!demo) return;

  const controls = demo.querySelector("[data-heat-controls]");
  const sizeSelect = demo.querySelector("[data-heat-size]");
  const stepsSelect = demo.querySelector("[data-heat-steps]");
  const caption = demo.querySelector("[data-heat-caption]");
  const cells = demo.querySelector("[data-heat-cells]");
  const note = demo.querySelector("[data-heat-note]");
  const result = demo.querySelector("[data-heat-result]");

  // With at most 12 updates the common denominator is at most 4 * 8^11.
  // All numerators, including the accumulated sum, stay within exact integers.
  function calculate(size, steps) {
    const center = (size * size - 1) / 2;
    let weights = Array(size * size).fill(0);
    weights[center] = 4;
    for (const offset of [-size, -1, 1, size]) weights[center + offset] = -1;
    let denominator = 4;
    let mass = 8;
    let accumulatedMass = mass;
    for (let lag = 1; lag < steps; lag++) {
      weights = weights.map((weight, i) => {
        const x = i % size;
        const west = x > 0 ? weights[i - 1] : 0;
        const east = x + 1 < size ? weights[i + 1] : 0;
        const north = i >= size ? weights[i - size] : 0;
        const south = i + size < weights.length ? weights[i + size] : 0;
        return 4 * weight + west + east + north + south;
      });
      denominator *= 8;
      mass = weights.reduce((sum, weight) => sum + Math.abs(weight), 0);
      accumulatedMass = 8 * accumulatedMass + mass;
    }
    return { weights, denominator, mass, accumulatedMass };
  }

  function fraction(numerator, denominator) {
    if (numerator === 0) return "0";
    while (denominator > 1 && numerator % 2 === 0) {
      numerator /= 2;
      denominator /= 2;
    }
    const sign = numerator < 0 ? "−" : "";
    return sign + Math.abs(numerator) + (denominator === 1 ? "" : "/" + denominator);
  }

  function bound(numerator, denominator) {
    const value = fraction(numerator, denominator);
    return (value.includes("/") ? "(" + value + ")" : value) + "ε";
  }

  function render() {
    const size = Number(sizeSelect.value);
    const steps = Number(stepsSelect.value);
    const lag = steps - 1;
    const { weights, denominator, mass, accumulatedMass } = calculate(size, steps);
    const backward = lag === 0 ? "at the time of the reading"
      : "after " + (lag === 1 ? "one backward step" : lag + " backward steps");
    const rounded = steps > 2;
    caption.textContent = "First-update weights on the " + size + " × " + size + " grid " + backward
      + (rounded ? ". Cell labels are in ten-thousandths, rounded to the nearest integer." : "");

    const rows = document.createDocumentFragment();
    for (let y = 0; y < size; y++) {
      const row = document.createElement("tr");
      for (let x = 0; x < size; x++) {
        const cell = document.createElement("td");
        const weight = weights[y * size + x];
        const exact = fraction(weight, denominator);
        const roundedValue = Math.round(10000 * Math.abs(weight) / denominator);
        cell.textContent = rounded ? (weight < 0 ? "−" : "") + roundedValue : exact;
        if (weight !== 0) cell.className = weight < 0 ? "heat-negative" : "heat-positive";
        cell.title = "Weight " + exact;
        cell.setAttribute("aria-label", "Row " + (y + 1) + ", column " + (x + 1) + ", weight " + exact);
        row.append(cell);
      }
      rows.append(row);
    }
    cells.replaceChildren(rows);
    note.hidden = steps !== 2;
    const horizon = steps === 2 ? "both updates" : "all " + steps + " updates";
    result.textContent = steps === 1
      ? "If every local error is at most ε in magnitude, the sharp bound for this single update is " + bound(mass, denominator) + "."
      : "If every local error is at most ε in magnitude, the first update can contribute at most " + bound(mass, denominator)
        + ". Across " + horizon + " the sharp bound is " + bound(accumulatedMass, denominator) + ".";
  }

  controls.addEventListener("change", render);
  render();
  controls.hidden = false;
})();
