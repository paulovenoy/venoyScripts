// Recado ao sair da aba · venoyScripts
(() => {
  let title = document.title;
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      title = document.title;
      document.title = "Até já!";
    } else document.title = title;
  });
})();
