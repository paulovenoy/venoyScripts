// Janela de detalhes · venoyScripts
(() => {
  document.querySelectorAll("[data-v-dialogo]").forEach((box) => {
    const find = (s) => box.querySelector(s);
    find("button").onclick = () => find("dialog").showModal();
  });
})();
