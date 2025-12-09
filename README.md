# Rust Clan Farm Tracker

Простая готовая сборка (frontend + backend шаблон) для трекинга фарма в Rust.  
Создатель сайта: **ssttrate**

## Что внутри
- `frontend/` — Vite + React + Tailwind minimal UI. Нажмите «Войти через Steam» перенаправляет на `/auth/steam`.
- `backend/` — Rust (Axum) минимальный сервер с демо-эндпоинтами.

## Быстрый старт (локально)
1. Фронтенд:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
2. Бэкенд:
   ```bash
   cd backend
   cargo run
   ```
3. Настройте Steam OpenID на бэкенде: `/auth/steam` и `/auth/steam/callback` — пример в комментариях в канвасе.

## Деплой
- Фронтенд: Vercel / Netlify / Surge / Static hosting.
- Бэкенд: Fly.io / Railway / Heroku / сервер с Docker.

## Лицензия
MIT
