// Mean validation accuracy over 3 seeds, from the lora-project README.
const results = {
  1: [93.54, 94.08], 2: [93.46, 94.21], 4: [93.62, 94.28],
  8: [93.65, 94.26], 16: [93.73, 94.33],
};
// AG News counts: 12 layers x (query, value) x 2 matrices x 768, plus the classifier head.
const HEAD = 593668, FULL = 124648708;
const $ = (id) => document.getElementById(id);

function show(rank) {
  const size = rank * 8;
  $("A").setAttribute("x", 128 - size);
  $("A").setAttribute("width", size);
  $("B").setAttribute("y", 128 - size);
  $("B").setAttribute("height", size);
  const trained = 36864 * rank + HEAD;
  // Share of all parameters in the LoRA model, the same definition as the report.
  $("pct").textContent = ((100 * trained) / (FULL + trained)).toFixed(2) + "%";
  $("sst").textContent = results[rank][0].toFixed(2) + "%";
  $("ag").textContent = results[rank][1].toFixed(2) + "%";
}
document.querySelectorAll("input[name=rank]").forEach((el) =>
  el.addEventListener("change", () => show(Number(el.value))));
show(Number(document.querySelector("input[name=rank]:checked").value));
