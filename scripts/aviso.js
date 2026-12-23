// Dispensar aviso por sessão · venoyScripts
(() => {
  document.querySelectorAll("[data-v-aviso]").forEach((box) => {
    const find = (s) => box.querySelector(s);
    const key = "venoy:aviso:1";
    try {
      box.hidden = sessionStorage.getItem(key) === "1";
    } catch {}
    find("button").onclick = () => {
      box.hidden = true;
      try {
        sessionStorage.setItem(key, "1");
      } catch {}
    };
  });
})();
