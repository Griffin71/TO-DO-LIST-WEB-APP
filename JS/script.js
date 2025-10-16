// ===== Variables =====
const todoList = document.getElementById("todoList");
const addBtn = document.getElementById("addBtn");
const newTodoInput = document.getElementById("newTodo");
const allBtn = document.getElementById("allBtn");
const activeBtn = document.getElementById("activeBtn");
const completedBtn = document.getElementById("completedBtn");

let todos = []; // holds todos in memory

// ===== Fetch To-Dos from JSONPlaceholder =====
async function fetchTodos() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=10");
    const data = await res.json();
    todos = data;
    renderTodos(todos);
  } catch (error) {
    console.error("Error fetching todos:", error);
  }
}

// ===== Render Todos on Page =====
function renderTodos(list) {
  todoList.innerHTML = ""; // clear existing
  list.forEach(todo => {
    const li = document.createElement("li");

    // Checkbox to show completion status
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.addEventListener("change", () => toggleComplete(todo.id));

    // Title
    const title = document.createElement("span");
    title.textContent = todo.title;
    title.className = "todo-title" + (todo.completed ? " completed" : "");

    // Delete button
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "delete-btn";
    delBtn.addEventListener("click", () => deleteTodo(todo.id));

    li.appendChild(checkbox);
    li.appendChild(title);
    li.appendChild(delBtn);
    todoList.appendChild(li);
  });

  // Save to local storage for persistence
  localStorage.setItem("todos", JSON.stringify(todos));
}

// ===== Toggle Completion =====
function toggleComplete(id) {
  todos = todos.map(todo =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  renderTodos(todos);
}

// ===== Add New Todo =====
addBtn.addEventListener("click", () => {
  const title = newTodoInput.value.trim();
  if (title === "") return alert("Please enter a to-do item!");

  const newTodo = {
    id: Date.now(),
    title,
    completed: false,
  };

  todos.unshift(newTodo);
  newTodoInput.value = "";
  renderTodos(todos);
});

// ===== Delete Todo (simulate API delete) =====
function deleteTodo(id) {
  // simulate API delete
  fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
    method: "DELETE",
  })
    .then(() => {
      todos = todos.filter(todo => todo.id !== id);
      renderTodos(todos);
    })
    .catch(err => console.error("Error deleting:", err));
}

// ===== Filter Buttons =====
allBtn.addEventListener("click", () => {
  renderTodos(todos);
  setActiveFilter(allBtn);
});

activeBtn.addEventListener("click", () => {
  const active = todos.filter(todo => !todo.completed);
  renderTodos(active);
  setActiveFilter(activeBtn);
});

completedBtn.addEventListener("click", () => {
  const completed = todos.filter(todo => todo.completed);
  renderTodos(completed);
  setActiveFilter(completedBtn);
});

function setActiveFilter(btn) {
  document.querySelectorAll(".filters button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}

// ===== Load from Local Storage (Bonus Feature) =====
window.addEventListener("load", () => {
  const stored = localStorage.getItem("todos");
  if (stored) {
    todos = JSON.parse(stored);
    renderTodos(todos);
  } else {
    fetchTodos();
  }
});
