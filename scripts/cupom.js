// Copiar cupom · venoyScripts
(() => {
  document.querySelectorAll("[data-v-cupom]").forEach((box) => {
    const find = (s) => box.querySelector(s);
    find("button").onclick = async () => {
      const text = find("code").textContent;
      try {
        await navigator.clipboard.writeText(text);
        find("output").textContent = "Copiado!";
      } catch {
        find("output").textContent = "Copie manualmente: " + text;
      }
    };
  });
})();
