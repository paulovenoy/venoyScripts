// Mostrar senha · venoyScripts
(() => {
  document.querySelectorAll("[data-v-senha]").forEach((box) => {
    const find = (s) => box.querySelector(s);
    const b = find("button"),
      input = find("input");
    b.onclick = () => {
      input.type = input.type === "password" ? "text" : "password";
      b.textContent = input.type === "text" ? "Ocultar" : "Mostrar";
    };
  });
})();
