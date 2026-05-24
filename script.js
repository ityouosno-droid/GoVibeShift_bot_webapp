(function () {
  const tg = window.Telegram && window.Telegram.WebApp;
  const statusText = document.getElementById("statusText");
  const connectionDot = document.getElementById("connectionDot");
  const userName = document.getElementById("userName");
  const avatar = document.getElementById("avatar");

  function setStatus(text, active) {
    if (!statusText || !connectionDot) return;
    statusText.textContent = text;
    connectionDot.style.background = active ? "#63ff37" : "#ff35eb";
    connectionDot.style.boxShadow = active ? "0 0 16px #63ff37" : "0 0 16px #ff35eb";
  }

  function initials(name) {
    return (name || "GV")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase();
  }

  if (tg) {
    tg.ready();
    tg.expand();
    tg.setHeaderColor("#050611");
    tg.setBackgroundColor("#050611");

    const user = tg.initDataUnsafe && tg.initDataUnsafe.user;
    const name = user ? [user.first_name, user.last_name].filter(Boolean).join(" ") : "";

    if (name && userName && avatar) {
      userName.textContent = name;
      avatar.textContent = initials(name);
    }

    setStatus("Подключено к Telegram", true);
  } else {
    setStatus("Демо-режим: откройте через Telegram", false);
  }

  document.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.action;

      if (!tg) {
        setStatus("Эта кнопка работает внутри Telegram Mini App", false);
        return;
      }

      if (tg.HapticFeedback) {
        tg.HapticFeedback.impactOccurred("light");
      }

      tg.sendData(JSON.stringify({ action }));
      setStatus("Команда отправлена в бот", true);
    });
  });
})();
