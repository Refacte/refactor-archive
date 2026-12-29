(() => {
  const demo = document.getElementById("checkerboard-pulses");
  if (!demo) return;
  const controls = demo.querySelector("[data-pulse-controls]");
  const select = demo.querySelector("[data-pulse-hold]");
  const announcement = demo.querySelector("[data-pulse-announcement]");
  const panels = demo.querySelectorAll("[data-pulse-mode]");

  function showPulse(announce) {
    for (const panel of panels) {
      panel.hidden = panel.dataset.pulseMode !== select.value;
      if (announce && !panel.hidden) {
        announcement.textContent = panel.querySelector("[data-pulse-reading]").textContent;
      }
    }
  }

  showPulse(false);
  controls.hidden = false;
  select.addEventListener("change", () => showPulse(true));
})();
