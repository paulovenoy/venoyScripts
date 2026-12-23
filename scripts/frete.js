// Quanto falta para frete grátis · venoyScripts
(() => {
  document.querySelectorAll("[data-v-frete]").forEach((box) => {
    const find = (s) => box.querySelector(s);
    const min = 15000,
      input = find("input");
    input.oninput = () => {
      const missing = min - Math.round(input.valueAsNumber * 100);
      find("output").textContent =
        !input.validity.valid || !Number.isFinite(missing)
          ? "Confira o valor"
          : missing <= 0
            ? "Frete grátis"
            : "Faltam " +
              (missing / 100).toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              });
    };
    input.oninput();
  });
})();
