// Campo de texto expansível · venoyScripts
(() => {
  document.querySelectorAll("[data-v-altura]").forEach((box) => {
    const find = (s) => box.querySelector(s);
    const t = find("textarea");
    t.style.boxSizing = "border-box";
    t.oninput = () => {
      t.style.height = "auto";
      t.style.height = t.scrollHeight + t.offsetHeight - t.clientHeight + "px";
    };
    t.oninput();
  });
})();
