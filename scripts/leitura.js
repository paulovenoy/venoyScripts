// Tempo de leitura · venoyScripts
(() => {
  document.querySelectorAll("[data-v-leitura]").forEach((box) => {
    const find = (s) => box.querySelector(s);
    const words = find("article")?.innerText.trim().match(/\S+/g) || [];
    find("small").textContent =
      Math.ceil(words.length / 220) + " min de leitura";
  });
})();
