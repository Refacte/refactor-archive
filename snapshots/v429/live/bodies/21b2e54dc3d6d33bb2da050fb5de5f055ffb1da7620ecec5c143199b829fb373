(() => {
    const root = document.getElementById("root-expression-orbits");
    if (!root) return;

    const patternInput = root.querySelector("[data-orbit-pattern]");
    const moveInput = root.querySelector("[data-orbit-move]");
    const moves = {
        swap: { images: [1, 0, 2, 3, 4], label: "After (1 2)", name: "swap" },
        cycle: { images: [1, 2, 0, 3, 4], label: "After (1 2 3)", name: "cycle" },
    };

    // images[i] gives the new label of the old variable i, counting from zero.
    function relabel(exponents, images) {
        const result = Array(exponents.length);
        images.forEach((newLabel, oldLabel) => {
            result[newLabel] = exponents[oldLabel];
        });
        return result;
    }

    function parityOrbits(exponents) {
        const even = new Set();
        const odd = new Set();
        const images = [];
        function visit(inversions) {
            if (images.length === exponents.length) {
                const orbit = inversions % 2 === 0 ? even : odd;
                orbit.add(relabel(exponents, images).join(","));
                return;
            }
            for (let label = 0; label < exponents.length; label += 1) {
                if (images.includes(label)) continue;
                const newInversions = images.filter(previous => previous > label).length;
                images.push(label);
                visit(inversions + newInversions);
                images.pop();
            }
        }
        visit(0);
        return { even, odd };
    }

    function monomial(exponents) {
        const names = ["x₁", "x₂", "x₃", "x₄", "x₅"];
        const powers = ["", "", "²", "³", "⁴"];
        return exponents.map((power, index) =>
            power === 0 ? "" : names[index] + powers[power]
        ).join("") || "1";
    }

    function setOutput(name, value) {
        root.querySelector("[data-orbit-" + name + "]").textContent = value;
    }

    function update() {
        const exponents = patternInput.value.split(",").map(Number);
        const move = moves[moveInput.value];
        const image = relabel(exponents, move.images);
        const imageKey = image.join(",");
        const { even, odd } = parityOrbits(exponents);
        const common = Array.from(even).filter(key => odd.has(key)).length;

        setOutput("even", even.size);
        setOutput("odd", odd.size);
        setOutput("common", common);
        setOutput("before", "(" + exponents.join(", ") + ")");
        setOutput("after", "(" + image.join(", ") + ")");
        setOutput("before-term", monomial(exponents));
        setOutput("after-term", monomial(image));
        setOutput("move-label", move.label);

        const changed = imageKey !== exponents.join(",");
        const effect = "The " + move.name +
            (changed ? " changes this monomial. " : " leaves this monomial fixed. ");
        let membership;
        if (even.has(imageKey) && odd.has(imageKey)) {
            membership = "Every one of the " + common +
                " monomials is reachable by both an even and an odd relabeling.";
        } else {
            const parity = even.has(imageKey) ? "even" : "odd";
            membership = "The result belongs only to the " + parity +
                " orbit. The two sets of " + even.size + " monomials are disjoint.";
        }
        setOutput("status", effect + membership);
    }

    patternInput.addEventListener("change", update);
    moveInput.addEventListener("change", update);
    update();
    root.querySelector("[data-orbit-controls]").hidden = false;
})();

(() => {
    const experiment = document.querySelector("[data-quintic-experiment]");
    if (!experiment) return;

    const exponent = experiment.querySelector("[data-quintic-exponent]");
    const result = experiment.querySelector("[data-quintic-result]");
    const sums = [0n, 0n, -128n, 112n, -20n];
    const coefficients = [0n, 0n, 0n, 0n, 1n];
    const maximum = Number(exponent.max);
    for (let k = sums.length; k <= maximum; k++) {
        sums.push(4n * sums[k - 4] - 2n * sums[k - 5]);
        coefficients.push(4n * coefficients[k - 4] - 2n * coefficients[k - 5]);
    }

    function integerText(value) {
        return value.toString().replace("-", "−");
    }

    function update() {
        const k = exponent.valueAsNumber;
        if (!Number.isInteger(k) || k < 0 || k > maximum) {
            exponent.setAttribute("aria-invalid", "true");
            result.textContent = "Enter a whole number from 0 to " + maximum + ".";
            return;
        }
        exponent.removeAttribute("aria-invalid");
        const sum = sums[k];
        const coefficient = coefficients[k];
        const mean = integerText(sum / 2n);
        const values = "For exponent " + k + ", S = " + integerText(sum) +
            " and c = " + integerText(coefficient) + ". ";
        if (coefficient === 0n) {
            result.textContent = values + "E = O = " + mean + ". The even and odd sums agree.";
            return;
        }
        const magnitude = coefficient < 0n ? -coefficient : coefficient;
        const odd = magnitude % 2n === 1n;
        const factor = odd ? magnitude : magnitude / 2n;
        const term = (factor === 1n ? "" : factor.toString()) + (odd ? "D/2" : "D");
        const sign = coefficient < 0n ? " − " : " + ";
        result.textContent = values + "E = " + mean + sign + term +
            ". The even and odd sums are distinct. The odd sum has the opposite sign on the D term.";
    }

    exponent.addEventListener("input", update);
    update();
    experiment.hidden = false;
})();

(() => {
    const article = document.getElementById("root-expression-orbits")?.closest(".refactor-prose");
    if (!article) return;

    let printState;
    window.addEventListener("beforeprint", () => {
        if (printState) return;
        printState = {
            closed: Array.from(article.querySelectorAll("details:not([open])")),
            left: window.scrollX,
            top: window.scrollY,
        };
        for (const drawer of printState.closed) drawer.open = true;
    });
    window.addEventListener("afterprint", () => {
        if (!printState) return;
        const { closed, left, top } = printState;
        printState = undefined;
        for (const drawer of closed) drawer.open = false;
        window.scrollTo({ left, top, behavior: "instant" });
    });
})();
