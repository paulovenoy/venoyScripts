// Tema claro e escuro · venoyScripts
(() => {
  document.querySelectorAll("[data-v-tema]").forEach((box) => {
    const find = (s) => box.querySelector(s);
    const s = find("section"),
      b = find("button");
    b.onclick = () => {
      const dark = b.getAttribute("aria-pressed") === "false";
      b.setAttribute("aria-pressed", dark);
      s.style.background = dark ? "#101936" : "#fff";
      s.style.color = dark ? "#fff" : "#101936";
    };
  });
})();
