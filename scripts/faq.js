// Uma pergunta por vez · venoyScripts
(() => {
  document.querySelectorAll("[data-v-faq]").forEach((box) => {
    const find = (s) => box.querySelector(s);
    const all = box.querySelectorAll("details");
    all.forEach(
      (item) =>
        (item.ontoggle = () => {
          if (item.open)
            all.forEach((other) => {
              if (other !== item) other.open = false;
            });
        }),
    );
  });
})();
