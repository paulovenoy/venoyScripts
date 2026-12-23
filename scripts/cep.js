// Máscara de CEP · venoyScripts
(() => {
  document.querySelectorAll("[data-v-cep]").forEach((box) => {
    const find = (s) => box.querySelector(s);
    const t = find("input");
    t.oninput = () =>
      (t.value = t.value
        .replace(/\D/g, "")
        .slice(0, 8)
        .replace(/^(\d{5})(\d+)/, "$1-$2"));
  });
})();
