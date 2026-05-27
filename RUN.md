# How To Run

## 1) Start Backend

From project root:

1. `cd backend`
2. `../.venv/bin/pip install -r requirements.txt`
3. `../.venv/bin/uvicorn main:app --reload`

Backend URL:

- `http://127.0.0.1:8000`
- Swagger docs: `http://127.0.0.1:8000/docs`

## 2) Start Frontend

Open this file in your browser:

- `frontend/index.html`

Optional: use VS Code Live Server for auto refresh.

## 3) Use The App

1. Register a user
2. Login
3. Add todos
4. Mark complete/incomplete
5. Delete todos
