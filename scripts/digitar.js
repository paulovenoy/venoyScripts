// Texto digitado · venoyScripts
(() => {
  document.querySelectorAll("[data-v-digitar]").forEach((box) => {
    const find = (s) => box.querySelector(s);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = find("strong"),
      letters = Array.from(el.textContent);
    el.setAttribute("aria-label", el.textContent);
    el.textContent = "";
    const id = setInterval(() => {
      el.textContent += letters.shift() || "";
      if (!letters.length) clearInterval(id);
    }, 85);
  });
})();
