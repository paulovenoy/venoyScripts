// Sumário automático · venoyScripts
(() => {
  document.querySelectorAll("[data-v-sumario]").forEach((box) => {
    const find = (s) => box.querySelector(s);
    box.querySelectorAll("h2").forEach((h, i) => {
      let id = "secao-" + i;
      while (document.getElementById(id)) id += "x";
      if (!h.id) h.id = id;
      const a = document.createElement("a");
      a.href = "#" + encodeURIComponent(h.id);
      a.textContent = h.textContent;
      find("nav").append(a, document.createElement("br"));
    });
  });
})();
