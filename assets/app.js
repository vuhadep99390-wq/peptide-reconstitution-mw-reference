(() => {
  "use strict";

  const form = document.getElementById("calc-form");
  if (!form) return;

  const peptideSelect = document.getElementById("peptide-select");
  const customField = document.getElementById("custom-mw-field");
  const customInput = document.getElementById("custom-mw");
  const massInput = document.getElementById("vial-mass");
  const volumeInput = document.getElementById("diluent-volume");
  const status = document.getElementById("calc-status");
  const resMw = document.getElementById("res-mw");
  const resConc = document.getElementById("res-conc");
  const resMm = document.getElementById("res-mm");
  const resUm = document.getElementById("res-um");

  const formatNumber = (value, digits = 4) => {
    if (!Number.isFinite(value)) return "—";
    if (value === 0) return "0";
    if (Math.abs(value) >= 1e6 || Math.abs(value) < 1e-4) {
      return value.toExponential(3);
    }
    return Number(value.toFixed(digits)).toString();
  };

  const setBlank = () => {
    resMw.textContent = "—";
    resConc.textContent = "—";
    resMm.textContent = "—";
    resUm.textContent = "—";
  };

  const updateCustomField = () => {
    const isCustom = peptideSelect.value === "custom";
    customField.hidden = !isCustom;
    if (isCustom) customInput.focus();
  };

  const calculate = () => {
    const selected = peptideSelect.options[peptideSelect.selectedIndex];
    const isCustom = peptideSelect.value === "custom";
    const mw = isCustom ? Number(customInput.value) : Number(selected.dataset.mw);
    const mass = Number(massInput.value);
    const volume = Number(volumeInput.value);

    if (!Number.isFinite(mw) || mw <= 0) {
      setBlank();
      status.textContent = "Enter a positive molecular weight.";
      return;
    }
    if (!Number.isFinite(mass) || mass <= 0) {
      setBlank();
      status.textContent = "Enter a positive vial mass.";
      return;
    }
    if (!Number.isFinite(volume) || volume <= 0) {
      setBlank();
      status.textContent = "Enter a positive diluent volume.";
      return;
    }

    const concentration = mass / volume;
    const molarity = (concentration / mw) * 1000;

    resMw.textContent = formatNumber(mw, 2);
    resConc.textContent = formatNumber(concentration, 4);
    resMm.textContent = formatNumber(molarity, 4);
    resUm.textContent = formatNumber(molarity * 1000, 4);
    status.textContent = "Calculated from the nominal MW and the entered laboratory volumes.";
  };

  peptideSelect.addEventListener("change", () => {
    updateCustomField();
    if (peptideSelect.value !== "custom") calculate();
  });
  customInput.addEventListener("input", calculate);
  massInput.addEventListener("input", calculate);
  volumeInput.addEventListener("input", calculate);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    calculate();
  });

  updateCustomField();
  calculate();
})();
