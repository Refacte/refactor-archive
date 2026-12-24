(() => {
  const checker = document.getElementById("fibonacci-pair-checker");
  if (!checker) return;

  const form = checker.querySelector("[data-pair-form]");
  const xInput = form.querySelector("[data-pair-x]");
  const yInput = form.querySelector("[data-pair-y]");
  const verdict = checker.querySelector("[data-pair-verdict]");
  const trace = checker.querySelector("[data-pair-trace]");
  const back = checker.querySelector("[data-pair-back]");
  const finish = checker.querySelector("[data-pair-finish]");
  let current = null;

  function clearResult(message) {
    current = null;
    verdict.textContent = message;
    trace.textContent = "";
    back.disabled = true;
    finish.disabled = true;
  }

  function canUndo() {
    return current.y > 0n && current.x <= 2n * current.y;
  }

  function showCurrent(previous) {
    const { x, y, q, steps } = current;
    let description;
    if (previous) {
      description = previous.x + " − " + previous.y + " = " + y + ". Step " + steps + " gives (" + x + ", " + y + "). Q changes from " + previous.q + " to " + q + ".";
    } else if (steps === 0) {
      description = "Start at (" + x + ", " + y + ").";
    } else {
      const stepLabel = steps === 1 ? "backward step" : "backward steps";
      description = "After " + steps + " " + stepLabel + ", (" + x + ", " + y + ") has Q = " + q + ".";
    }
    if (x === 0n && y === 0n) {
      description += " Every update fixes this pair.";
    } else if (y === 0n) {
      description += x === 1n ? " This is the Fibonacci seed." : " This history ends at (" + x + ", 0).";
    } else if (!canUndo()) {
      description += " Its predecessor (" + y + ", " + (x - y) + ") leaves the region x ≥ y.";
    }
    trace.textContent = description;
    back.disabled = !canUndo();
    finish.disabled = back.disabled;
  }

  function checkInputs() {
    const xText = xInput.value.trim();
    const yText = yInput.value.trim();
    const decimalInteger = /^\+?[0-9]+$/;
    xInput.setAttribute("aria-invalid", String(!decimalInteger.test(xText)));
    yInput.setAttribute("aria-invalid", String(!decimalInteger.test(yText)));
    if (!decimalInteger.test(xText) || !decimalInteger.test(yText)) {
      clearResult("Enter a nonnegative whole number in each field, using decimal digits.");
      return;
    }
    const x = BigInt(xText);
    const y = BigInt(yText);
    if (x < y) {
      xInput.setAttribute("aria-invalid", "true");
      clearResult("Enter the larger term first. The test requires x ≥ y ≥ 0.");
      return;
    }
    const q = x * x - x * y - y * y;
    current = { x, y, q, steps: 0 };
    verdict.textContent = q === 1n || q === -1n
      ? "The entered pair occurs in the Fibonacci sequence. Its product Q is " + q + "."
      : "The entered pair cannot occur from the Fibonacci seed. Its product Q is " + q + ".";
    showCurrent();
  }

  function undo() {
    const { x, y, q, steps } = current;
    current = { x: y, y: x - y, q: -q, steps: steps + 1 };
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    checkInputs();
  });
  form.addEventListener("input", () => {
    xInput.removeAttribute("aria-invalid");
    yInput.removeAttribute("aria-invalid");
    clearResult("Choose Check pair to test the new entries.");
  });
  for (const example of checker.querySelectorAll("[data-pair-example]")) {
    example.addEventListener("click", () => {
      [xInput.value, yInput.value] = example.dataset.pairExample.split(",");
      checkInputs();
    });
  }
  back.addEventListener("click", () => {
    if (!current || !canUndo()) return;
    const previous = current;
    undo();
    showCurrent(previous);
  });
  finish.addEventListener("click", () => {
    if (!current) return;
    while (canUndo()) undo();
    showCurrent();
  });

  checkInputs();
  checker.hidden = false;
})();
