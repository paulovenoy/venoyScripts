// Prévia de imagem local · venoyScripts
(() => {
  document.querySelectorAll("[data-v-arquivo]").forEach((box) => {
    const find = (s) => box.querySelector(s);
    const input = find("input"),
      img = find("img");
    let url;
    input.onchange = () => {
      if (url) URL.revokeObjectURL(url);
      const f = input.files[0];
      img.hidden = true;
      if (f && /^image\/(png|jpeg|webp)$/.test(f.type)) {
        img.src = url = URL.createObjectURL(f);
        img.hidden = false;
      }
    };
  });
})();
