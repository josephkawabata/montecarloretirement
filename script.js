const toggle = document.getElementById("toggleOptions");
const panel = document.getElementById("optionsPanel");

toggle.addEventListener("click", () => {
  const isOpen = panel.style.display === "block";
  panel.style.display = isOpen ? "none" : "block";
  toggle.textContent = isOpen ? "More Options ▾" : "More Options ▴";
});


function formatNumberInput(input) {
  let selectionStart = input.selectionStart;
  const prevValue = input.value;
  const prevCommasBeforeCursor = (prevValue.slice(0, selectionStart).match(/,/g) || []).length;
  const raw = prevValue.replace(/[^\d]/g, '');
  if (raw === '') {
    input.value = '';
    return;
  }
  const formatted = raw.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  input.value = formatted;
  const newCommasBeforeCursor = (formatted.slice(0, selectionStart).match(/,/g) || []).length;

  selectionStart += newCommasBeforeCursor - prevCommasBeforeCursor;

  input.setSelectionRange(selectionStart, selectionStart);
}
  
  document.getElementById("principal").addEventListener("input", function() {
    formatNumberInput(this);
  });
  
  document.getElementById("withdrawal").addEventListener("input", function() {
    formatNumberInput(this);
  });
  
  document.getElementById("runBtn").addEventListener("click", run);
  
  function run() {
    const principalInput = document.getElementById("principal").value.replace(/,/g, '');
    const withdrawalInput = document.getElementById("withdrawal").value.replace(/,/g, '');
  
    if (principalInput === '' || withdrawalInput === '') {
      alert("Please enter values for both principal and withdrawal.");
      return;
    }
  
    const startingPrincipal = Number(principalInput);
    const initialWithdrawal = Number(withdrawalInput);
  
    if (startingPrincipal <= 0 || initialWithdrawal <= 0) {
      alert("Please enter positive numbers for both principal and withdrawal.");
      return;
    }
  
    document.getElementById("result").textContent = "Running...";
  
    const inflationInput = document.getElementById("inflation").value;
    const inflation = (inflationInput === "" ? 2 : Number(inflationInput)) / 100;
    const simulations = 10000;
    
    const yearsInput = document.getElementById("years").value;
    const years = Number(yearsInput);
    if (!years || years <= 0) {
        alert("Years must be positive!");
        return;
      }
    const meanReturn = Number(document.getElementById("meanReturn").value) / 100;
    const stdDev = Number(document.getElementById("stdDev").value) / 100;
    let failures = 0;
  
    for (let i = 0; i < simulations; i++) {
      let balance = startingPrincipal;
      let withdrawal = initialWithdrawal;
  
      for (let year = 0; year < years; year++) {
        const annualReturn = randomNormal(meanReturn, stdDev);
        balance = balance * (1 + annualReturn) - withdrawal;
        if (year > 0) withdrawal *= (1 + inflation);
        if (balance <= 0) {
          failures++;
          break;
        }
      }
    }
  
    const successRate = (1 - failures / simulations) * 100;
    document.getElementById("result").textContent =
      `Success Rate: ${successRate.toFixed(2)}%`;
  }
  
  function randomNormal(mean = 0, stdDev = 1) {
    let u = 0, v = 0;
    while (u === 0) u = Math.random();
    while (v === 0) v = Math.random();
    return mean + stdDev * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }
  
