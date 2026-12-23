// Barra de leitura · venoyScripts
(() => {
  const bar = document.createElement("div");
  bar.style.cssText =
    "position:fixed;inset:0 auto auto 0;height:4px;background:#2663ff;z-index:99999;pointer-events:none";
  document.body.append(bar);
  function update() {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width =
      (max > 0 ? Math.min(100, Math.max(0, (scrollY / max) * 100)) : 0) + "%";
  }
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  new ResizeObserver(update).observe(document.body);
  update();
})();
