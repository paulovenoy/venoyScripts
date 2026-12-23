// Quantidade e subtotal · venoyScripts
(() => {
  document.querySelectorAll("[data-v-quantidade]").forEach((box) => {
    const find = (s) => box.querySelector(s);
    let qty = 1;
    const price = 2990;
    function render() {
      find("output").textContent =
        qty +
        " × R$ 29,90 = " +
        ((qty * price) / 100).toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        });
      find("button").disabled = qty === 1;
    }
    box.querySelectorAll("button").forEach(
      (b, i) =>
        (b.onclick = () => {
          qty = Math.max(1, qty + (i ? 1 : -1));
          render();
        }),
    );
    render();
  });
})();
