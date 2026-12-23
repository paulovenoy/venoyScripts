// Telefone com DDD · venoyScripts
(() => {
  document.querySelectorAll("[data-v-telefone]").forEach((box) => {
    const find = (s) => box.querySelector(s);
    const t = find("input");
    t.oninput = () => {
      let n = t.value.replace(/\D/g, "").slice(0, 11);
      t.value = n
        .replace(/^(\d{2})(\d+)/, "($1) $2")
        .replace(n.length === 11 ? /(\d{5})(\d+)$/ : /(\d{4})(\d+)$/, "$1-$2");
    };
  });
})();
