// Título animado da aba · venoyScripts
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const original = document.title;
  const frames = [original, "✦ Novidades da semana", "Confira a coleção"];
  let index = 0;
  const timer = setInterval(() => {
    if (document.hidden) return;
    document.title = frames[++index % frames.length];
    if (index === frames.length * 2) {
      clearInterval(timer);
      document.title = original;
    }
  }, 2200);
})();
