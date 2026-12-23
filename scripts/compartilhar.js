// Compartilhar página · venoyScripts
(() => {
  document.querySelectorAll("[data-v-compartilhar]").forEach((box) => {
    const find = (s) => box.querySelector(s);
    find("button").onclick = async () => {
      const url = location.href;
      try {
        if (navigator.share)
          await navigator.share({ title: document.title, url });
        else {
          await navigator.clipboard.writeText(url);
          find("output").textContent = "Link copiado";
        }
      } catch (e) {
        if (e.name !== "AbortError") find("output").textContent = url;
      }
    };
  });
})();
