// ===== 1. Get HTML elements =====
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const categoryInput = document.getElementById("category-input");
const dateInput = document.getElementById("date-input");
const taskList = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("search-input");
// ===== 2. Tasks array =====
let tasks = [];
let currentFilter = "all";
let searchText = "";
let justAddedId = null;
let justCompletedId = null;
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

  justAddedId = newTask.id;
  tasks.push(newTask);
  renderTasks();

  taskForm.reset();
  taskInput.focus();
});
// ===== Toggle complete =====
// ===== Toggle complete =====
function toggleTask(id) {
  tasks.forEach(function (task) {
    if (task.id === id) {
      task.completed = !task.completed;
      if (task.completed) {
        justCompletedId = id;
      }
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
// ===== Filter buttons =====
filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    currentFilter = button.dataset.filter;

    filterButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });
    button.classList.add("active");

    renderTasks();
  });
});
// ===== Search =====
searchInput.addEventListener("input", function () {
  searchText = searchInput.value.trim().toLowerCase();
  renderTasks();
});
// ===== 4. Create one task element =====
function createTaskElement(task) {
  const li = document.createElement("li");
  li.className = "task-item";
  if (task.completed) {
    li.classList.add("completed");
  }
  if (task.id === justAddedId) {
    li.classList.add("just-added");
  }
  if (task.id === justCompletedId) {
    li.classList.add("just-completed");
  }

  // Check button
  const checkBtn = document.createElement("button");
  checkBtn.className = "check-btn";
  checkBtn.setAttribute("role", "checkbox");
  checkBtn.setAttribute("aria-checked", task.completed);
  checkBtn.setAttribute("aria-label", "Mark task as complete");
  checkBtn.innerHTML =
    '<svg viewBox="0 0 24 24"><polyline points="5 12 10 17 19 7"></polyline></svg>';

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
  deleteBtn.setAttribute("aria-label", "Delete task");
  deleteBtn.innerHTML =
    '<svg viewBox="0 0 24 24">' +
    '<polyline points="3 6 5 6 21 6"></polyline>' +
    '<path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>' +
    '<path d="M10 11v6M14 11v6"></path>' +
    '<path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>' +
    "</svg>";

  // Click events
  checkBtn.addEventListener("click", function () {
    toggleTask(task.id);
  });

  deleteBtn.addEventListener("click", function () {
    li.classList.add("removing");
    setTimeout(function () {
      deleteTask(task.id);
    }, 300);
  });

  // Put everything inside li
  li.appendChild(checkBtn);
  li.appendChild(content);
  li.appendChild(deleteBtn);

  return li;
}

// ===== 5. Show all tasks on screen =====
function renderTasks() {
  taskList.innerHTML = "";

  // Pick which tasks to show
  let visibleTasks = tasks;
  if (currentFilter === "active") {
    visibleTasks = tasks.filter(function (task) {
      return !task.completed;
    });
  } else if (currentFilter === "completed") {
    visibleTasks = tasks.filter(function (task) {
      return task.completed;
    });
  }
  // Apply search
  if (searchText !== "") {
    visibleTasks = visibleTasks.filter(function (task) {
      return task.text.toLowerCase().includes(searchText);
    });
  }

  visibleTasks.forEach(function (task) {
    const li = createTaskElement(task);
    taskList.appendChild(li);
  });
  justAddedId = null;
  justCompletedId = null;

  // Empty message
  if (tasks.length === 0) {
    emptyMessage.textContent = "No tasks yet. Add one above! 🎉";
    emptyMessage.style.display = "block";
  } else if (visibleTasks.length === 0) {
    emptyMessage.textContent = "No tasks in this view.";
    emptyMessage.style.display = "block";
  } else {
    emptyMessage.style.display = "none";
  }

  saveToLocalStorage();
}

// ===== Start the app =====
loadFromLocalStorage();
renderTasks();
