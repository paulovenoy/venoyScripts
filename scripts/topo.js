// Voltar ao topo · venoyScripts
(() => {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = "↑ Topo";
  b.style.cssText =
    "position:fixed;right:20px;bottom:20px;z-index:9999;padding:12px 18px;border:0;border-radius:30px;background:#1646db;color:white;cursor:pointer";
  document.body.append(b);
  const update = () => (b.hidden = scrollY < 220);
  update();
  addEventListener("scroll", update, { passive: true });
  b.onclick = () =>
    scrollTo({
      top: 0,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
})();
