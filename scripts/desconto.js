// Percentual de desconto · venoyScripts
(() => {
  document.querySelectorAll("[data-v-desconto]").forEach((box) => {
    const find = (s) => box.querySelector(s);
    const before = Number(find("del").dataset.centavos),
      now = Number(find("strong").dataset.centavos);
    if (before > now && now >= 0)
      find("output").textContent =
        Math.round(100 * (1 - now / before)) + "% de desconto";
  });
})();
