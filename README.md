# Go Vibe Shift Mini App

Статическая Telegram Mini App-версия бота лежит в этой папке.

Файлы:

- `index.html` — экран Mini App.
- `style.css` — cyberpunk/neon дизайн.
- `script.js` — связь с Telegram Web App и отправка действий в бота.

Чтобы кнопка Mini App появилась в меню бота, укажите в `.env` публичный HTTPS-адрес:

```env
WEBAPP_URL=https://your-domain.com/index.html
```

Telegram Mini Apps работают только по HTTPS. После изменения `.env` перезапустите бота.
