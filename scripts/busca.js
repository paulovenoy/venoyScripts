// Filtro sem acentos · venoyScripts
(() => {
  document.querySelectorAll("[data-v-busca]").forEach((box) => {
    const find = (s) => box.querySelector(s);
    const norm = (t) => t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
    const input = find("input");
    input.oninput = () => {
      let count = 0;
      box.querySelectorAll("li").forEach((li) => {
        li.hidden = !norm(li.textContent).includes(norm(input.value.trim()));
        if (!li.hidden) count++;
      });
      find("output").textContent = "Resultados: " + count;
    };
  });
})();
