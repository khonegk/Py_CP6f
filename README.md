# Трекер расходов

Небольшое real-time приложение для учёта личных расходов на React и FastAPI. Добавленные расходы сразу появляются во всех открытых вкладках благодаря WebSocket.

## Запуск backend

```powershell
cd backend
py -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
uvicorn main:app --reload
```

Документация API: http://127.0.0.1:8000/docs.

## Запуск frontend

Во втором терминале:

```powershell
cd frontend
npm install
npm run dev
```

Откройте адрес Vite, обычно http://localhost:5173. Для демонстрации real-time откройте приложение в двух вкладках и добавьте расход в одной из них.

## Компоненты и маршруты

- `ExpenseForm` — добавление записи, `POST /api/expenses`.
- `ExpenseList` — список расходов, `GET /api/expenses`.
- `ExpenseSummary` — общая сумма и количество записей.
- `ActivityFeed` — лента live-обновлений через WebSocket `ws://localhost:8000/ws`.

Backend разделён на `main.py`, `config.py`, `models/` и `routers/`. CORS настраивается через `backend/.env`. REST используется для получения и добавления расходов, WebSocket рассылает новые записи подключённым клиентам. GraphQL для такого простого списка не требуется.

Расходы хранятся в памяти и очищаются при перезапуске backend. База данных и авторизация не входят в этот учебный пример.
