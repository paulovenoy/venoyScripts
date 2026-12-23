// Ajuste do tamanho da letra · venoyScripts
(() => {
  document.querySelectorAll("[data-v-fonte]").forEach((box) => {
    const find = (s) => box.querySelector(s);
    const el = find("article"),
      initial = parseFloat(getComputedStyle(el).fontSize);
    let size = initial;
    box.querySelectorAll("button").forEach(
      (b, i) =>
        (b.onclick = () => {
          size = Math.max(
            initial * 0.875,
            Math.min(initial * 2, size + (i ? 2 : -2)),
          );
          el.style.fontSize = size + "px";
        }),
    );
  });
})();
