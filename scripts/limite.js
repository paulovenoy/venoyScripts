// Caracteres restantes · venoyScripts
(() => {
  document.querySelectorAll("[data-v-limite]").forEach((box) => {
    const find = (s) => box.querySelector(s);
    const t = find("textarea");
    t.oninput = () =>
      (find("output").textContent =
        t.maxLength - t.value.length + " caracteres restantes");
    t.oninput();
  });
})();
