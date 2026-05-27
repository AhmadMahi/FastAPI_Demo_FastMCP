const API_URL = "http://127.0.0.1:8000";

const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");
const statusEl = document.getElementById("status");
const todoArea = document.getElementById("todoArea");

const registerBtn = document.getElementById("registerBtn");
const loginBtn = document.getElementById("loginBtn");
const addTodoBtn = document.getElementById("addTodoBtn");
const logoutBtn = document.getElementById("logoutBtn");

let token = localStorage.getItem("todo_token") || "";


function setStatus(message, type = "") {
    statusEl.textContent = message;
    statusEl.className = type;
}


function authHeaders() {
    return {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
    };
}


function extractErrorMessage(detail) {
    if (!detail) {
        return "Something went wrong";
    }

    if (typeof detail === "string") {
        return detail;
    }

    if (Array.isArray(detail)) {
        return detail
            .map((item) => item?.msg || JSON.stringify(item))
            .join(" | ");
    }

    if (typeof detail === "object" && detail.msg) {
        return detail.msg;
    }

    return "Something went wrong";
}


async function request(path, options = {}) {
    let response;
    try {
        response = await fetch(`${API_URL}${path}`, options);
    } catch (_error) {
        throw new Error("Cannot connect to backend. Start FastAPI on http://127.0.0.1:8000");
    }

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(extractErrorMessage(data.detail));
    }

    return data;
}


async function register() {
    try {
        const username = usernameInput.value.trim();
        const password = passwordInput.value;

        if (!username || !password) {
            setStatus("Username and password are required", "error");
            return;
        }

        const data = await request("/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password }),
        });

        const message = data.message || "User registered successfully";
        setStatus(message, "success");
        alert(message);
    } catch (error) {
        setStatus(error.message, "error");
    }
}


async function login() {
    try {
        const username = usernameInput.value.trim();
        const password = passwordInput.value;

        if (!username || !password) {
            setStatus("Username and password are required", "error");
            return;
        }

        const data = await request("/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password }),
        });

        token = data.access_token;
        localStorage.setItem("todo_token", token);
        todoArea.hidden = false;
        const message = `Login successful. Welcome, ${data.username}`;
        setStatus(message, "success");
        alert(message);
        await loadTodos();
    } catch (error) {
        setStatus(error.message, "error");
    }
}


function logout() {
    token = "";
    localStorage.removeItem("todo_token");
    todoArea.hidden = true;
    todoList.innerHTML = "";
    setStatus("Logged out");
}


async function loadTodos() {
    if (!token) {
        return;
    }

    try {
        const todos = await request("/todos", {
            method: "GET",
            headers: authHeaders(),
        });

        todoList.innerHTML = "";

        todos.forEach((todo) => {
            const li = document.createElement("li");

            const left = document.createElement("div");
            left.className = "todo-left";

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = todo.completed;
            checkbox.addEventListener("change", () => {
                toggleTodo(todo.id, checkbox.checked);
            });

            const title = document.createElement("span");
            title.className = `todo-title ${todo.completed ? "done" : ""}`;
            title.textContent = todo.title;

            left.appendChild(checkbox);
            left.appendChild(title);

            const delBtn = document.createElement("button");
            delBtn.className = "btn btn-danger";
            delBtn.textContent = "Delete";
            delBtn.addEventListener("click", () => deleteTodo(todo.id));

            li.appendChild(left);
            li.appendChild(delBtn);
            todoList.appendChild(li);
        });
    } catch (error) {
        if (error.message.toLowerCase().includes("authentication")) {
            logout();
        }
        setStatus(error.message, "error");
    }
}


async function addTodo() {
    try {
        const title = todoInput.value.trim();
        if (!title) {
            setStatus("Todo title cannot be empty", "error");
            return;
        }

        await request("/todos", {
            method: "POST",
            headers: authHeaders(),
            body: JSON.stringify({ title }),
        });

        todoInput.value = "";
        setStatus("Todo added", "success");
        await loadTodos();
    } catch (error) {
        setStatus(error.message, "error");
    }
}


async function toggleTodo(id, completed) {
    try {
        await request(`/todos/${id}`, {
            method: "PATCH",
            headers: authHeaders(),
            body: JSON.stringify({ completed }),
        });

        await loadTodos();
    } catch (error) {
        setStatus(error.message, "error");
    }
}


async function deleteTodo(id) {
    try {
        await request(`/todos/${id}`, {
            method: "DELETE",
            headers: authHeaders(),
        });

        setStatus("Todo deleted", "success");
        await loadTodos();
    } catch (error) {
        setStatus(error.message, "error");
    }
}


registerBtn.addEventListener("click", register);
loginBtn.addEventListener("click", login);
addTodoBtn.addEventListener("click", addTodo);
logoutBtn.addEventListener("click", logout);

todoInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addTodo();
    }
});

passwordInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        login();
    }
});


if (token) {
    todoArea.hidden = false;
    loadTodos();
}
