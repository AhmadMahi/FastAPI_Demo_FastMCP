# FastAPI Todo App (Auth + SQLite + Premium Light UI)

## Project Structure

```text
FastAPI/
├── backend/
│   ├── main.py
│   ├── database.py
│   ├── models.py
│   ├── schemas.py
│   ├── auth.py
│   ├── requirements.txt
│   └── todo.db
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── README.md
```

## What You Get

- FastAPI backend with SQLite and SQLAlchemy
- JWT authentication (register + login)
- User-scoped todos (each user sees only their own list)
- Todo CRUD flow: create, list, update complete state, delete
- Responsive, light, modern UI with tasteful motion and glass styling

## Backend Setup and Run

From workspace root:

```bash
cd backend
../.venv/bin/pip install -r requirements.txt
../.venv/bin/uvicorn main:app --reload
```

Backend runs at:

```text
http://127.0.0.1:8000
```

API docs:

```text
http://127.0.0.1:8000/docs
```

## Frontend Run

Open this file directly in browser, or run with VS Code Live Server:

```text
frontend/index.html
```

## Usage Flow

1. Register with a username and password.
2. Login to receive a token (stored in local storage).
3. Add todos.
4. Check/uncheck to mark complete.
5. Delete when done.
6. Logout anytime.

## Key API Endpoints

- `POST /register`
- `POST /login`
- `GET /todos` (auth required)
- `POST /todos` (auth required)
- `PATCH /todos/{todo_id}` (auth required)
- `DELETE /todos/{todo_id}` (auth required)

## Notes

- For production, replace the JWT secret in `backend/auth.py` and use environment variables.
- Current CORS is open (`*`) to keep local development friction-free.
# FastAPI_Demo_FastMCP
