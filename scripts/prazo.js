// Contagem até o fim da oferta · venoyScripts
(() => {
  document.querySelectorAll("[data-v-prazo]").forEach((box) => {
    const find = (s) => box.querySelector(s);
    const t = find("time"),
      end = Date.parse(t.dateTime);
    function tick() {
      const s = Math.ceil((end - Date.now()) / 1000);
      if (!(s > 0)) {
        t.textContent = "Oferta encerrada";
        return;
      }
      t.textContent =
        Math.floor(s / 86400) +
        "d " +
        Math.floor((s / 3600) % 24) +
        "h " +
        Math.floor((s / 60) % 60) +
        "min " +
        (s % 60) +
        "s";
      setTimeout(tick, 1000);
    }
    tick();
  });
})();
