// Rodízio de banners · venoyScripts
(() => {
  document.querySelectorAll("[data-v-rodizio]").forEach((box) => {
    const find = (s) => box.querySelector(s);
    const slides = box.querySelectorAll(":scope > div"),
      b = find("button");
    let index = 0,
      paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function label() {
      b.textContent = paused ? "Iniciar" : "Pausar";
    }
    label();
    b.onclick = () => {
      paused = !paused;
      label();
    };
    setInterval(() => {
      if (
        paused ||
        document.hidden ||
        box.matches(":hover") ||
        slides[index].contains(document.activeElement)
      )
        return;
      slides[index].hidden = true;
      index = (index + 1) % slides.length;
      slides[index].hidden = false;
    }, 6000);
  });
})();
