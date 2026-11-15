// ===== 1. Get HTML elements =====
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const categoryInput = document.getElementById("category-input");
const dateInput = document.getElementById("date-input");
const taskList = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");

// ===== 2. Tasks array =====
let tasks = [];
// ===== localStorage helpers =====
function saveToLocalStorage() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadFromLocalStorage() {
  const saved = localStorage.getItem("tasks");
  if (saved) {
    tasks = JSON.parse(saved);
  }
}

// ===== 3. Add a new task =====
taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const text = taskInput.value.trim();
  if (text === "") {
    return;
  }

  const newTask = {
    id: Date.now(),
    text: text,
    category: categoryInput.value,
    dueDate: dateInput.value,
    completed: false,
  };

  tasks.push(newTask);
  renderTasks();

  taskForm.reset();
  taskInput.focus();
});
// ===== Toggle complete =====
function toggleTask(id) {
  tasks.forEach(function (task) {
    if (task.id === id) {
      task.completed = !task.completed;
    }
  });
  renderTasks();
}

// ===== Delete a task =====
function deleteTask(id) {
  tasks = tasks.filter(function (task) {
    return task.id !== id;
  });
  renderTasks();
}

// ===== 4. Create one task element =====
function createTaskElement(task) {
  const li = document.createElement("li");
  li.className = "task-item";
  if (task.completed) {
    li.classList.add("completed");
  }

  // Checkbox
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "task-checkbox";
  checkbox.checked = task.completed;

  // Content box
  const content = document.createElement("div");
  content.className = "task-content";

  const textSpan = document.createElement("span");
  textSpan.className = "task-text";
  textSpan.textContent = task.text;

  const meta = document.createElement("div");
  meta.className = "task-meta";

  const badge = document.createElement("span");
  badge.className = "category-badge " + task.category.toLowerCase();
  badge.textContent = task.category;
  meta.appendChild(badge);

  if (task.dueDate) {
    const dateSpan = document.createElement("span");
    dateSpan.className = "task-date";
    dateSpan.textContent = "📅 " + task.dueDate;
    meta.appendChild(dateSpan);
  }

  content.appendChild(textSpan);
  content.appendChild(meta);

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "🗑️";
  // Click events
  checkbox.addEventListener("change", function () {
    toggleTask(task.id);
  });

  deleteBtn.addEventListener("click", function () {
    deleteTask(task.id);
  });

  // Put everything inside li
  li.appendChild(checkbox);
  li.appendChild(content);
  li.appendChild(deleteBtn);

  return li;
}

// ===== 5. Show all tasks on screen =====
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach(function (task) {
    const li = createTaskElement(task);
    taskList.appendChild(li);
  });

  if (tasks.length === 0) {
    emptyMessage.style.display = "block";
  } else {
    emptyMessage.style.display = "none";
  }
  saveToLocalStorage();
}

// ===== Start the app =====
loadFromLocalStorage();
renderTasks();
