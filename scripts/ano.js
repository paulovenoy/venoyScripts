// Ano no rodapé · venoyScripts
(() => {
  document
    .querySelectorAll("[data-v-ano]")
    .forEach((el) => (el.textContent = new Date().getFullYear()));
})();
