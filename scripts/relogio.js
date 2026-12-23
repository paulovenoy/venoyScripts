// Hora de Brasília · venoyScripts
(() => {
  document.querySelectorAll("[data-v-relogio]").forEach((box) => {
    const find = (s) => box.querySelector(s);
    const clock = new Intl.DateTimeFormat("pt-BR", {
      timeZone: "America/Sao_Paulo",
      timeStyle: "medium",
    });
    const update = () => (find("time").textContent = clock.format(new Date()));
    update();
    setInterval(update, 1000);
  });
})();
