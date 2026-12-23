// Aviso de conexão perdida · venoyScripts
(() => {
  const msg = document.createElement("div");
  msg.setAttribute("role", "status");
  msg.style.cssText =
    "position:fixed;bottom:10px;left:10px;z-index:9999;color:white;background:#222;padding:10px";
  document.body.append(msg);
  function check() {
    msg.hidden = navigator.onLine;
    msg.textContent = msg.hidden ? "" : "Você está offline.";
  }
  addEventListener("online", check);
  addEventListener("offline", check);
  check();
})();
