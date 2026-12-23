// Leia mais · venoyScripts
(() => {
  document.querySelectorAll("[data-v-expandir]").forEach((box) => {
    const find = (s) => box.querySelector(s);
    const b = find("button"),
      p = find("p");
    b.setAttribute("aria-expanded", !p.hidden);
    b.onclick = () => {
      p.hidden = !p.hidden;
      b.textContent = p.hidden ? "Ler mais" : "Recolher";
      b.setAttribute("aria-expanded", !p.hidden);
    };
  });
})();
