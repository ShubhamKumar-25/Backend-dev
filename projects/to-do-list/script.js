const STORAGE_KEY = "taskly-tasks";
const THEME_KEY = "taskly-theme";

const today = new Date();
const todayISO = today.toISOString().split("T")[0];

function createId() {
  return crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

const defaultTasks = [
  { id: createId(), title: "Review project proposal", category: "Work", date: todayISO, priority: "High", completed: false },
  { id: createId(), title: "Go for a 30-minute walk", category: "Health", date: todayISO, priority: "Medium", completed: true },
  { id: createId(), title: "Read 20 pages of a book", category: "Personal", date: todayISO, priority: "Low", completed: false },
];

let tasks = loadTasks();
let activeFilter = "all";
let selectedPriority = "Medium";

const elements = {
  taskList: document.querySelector("#taskList"),
  emptyState: document.querySelector("#emptyState"),
  modalBackdrop: document.querySelector("#modalBackdrop"),
  taskForm: document.querySelector("#taskForm"),
  taskId: document.querySelector("#taskId"),
  taskTitle: document.querySelector("#taskTitle"),
  taskCategory: document.querySelector("#taskCategory"),
  taskDate: document.querySelector("#taskDate"),
  modalTitle: document.querySelector("#modalTitle"),
  pageTitle: document.querySelector("#pageTitle"),
  listHeading: document.querySelector("#listHeading"),
  listSubheading: document.querySelector("#listSubheading"),
};

function loadTasks() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return defaultTasks;

  try {
    return JSON.parse(saved);
  } catch {
    return defaultTasks;
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function formatDate(dateString) {
  if (dateString === todayISO) return "Today";

  const date = new Date(`${dateString}T00:00:00`);
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
  }).format(date);
}

function getFilteredTasks() {
  if (activeFilter === "today") {
    return tasks.filter((task) => task.date === todayISO && !task.completed);
  }

  if (activeFilter === "completed") {
    return tasks.filter((task) => task.completed);
  }

  return tasks;
}

function render() {
  const filteredTasks = getFilteredTasks();
  elements.taskList.innerHTML = "";

  filteredTasks.forEach((task) => {
    const card = document.createElement("article");
    card.className = `task-card${task.completed ? " completed" : ""}`;
    card.dataset.id = task.id;
    card.innerHTML = `
      <button class="complete-button" type="button" data-action="toggle" aria-label="${task.completed ? "Mark incomplete" : "Mark complete"}">
        <svg viewBox="0 0 24 24"><path d="M7 12l3 3 7-7" /></svg>
      </button>
      <div class="task-main">
        <span class="task-name">${escapeHTML(task.title)}</span>
        <div class="task-meta">
          <span class="category">${escapeHTML(task.category)}</span>
          <span>${formatDate(task.date)}</span>
          <span class="priority ${task.priority.toLowerCase()}">${escapeHTML(task.priority)}</span>
        </div>
      </div>
      <div class="task-actions">
        <button class="task-action" type="button" data-action="edit" aria-label="Edit task">
          <svg viewBox="0 0 24 24"><path d="M13.5 6.5l4 4M4 20l4.5-1 10-10a2.8 2.8 0 00-4-4l-10 10L4 20z" /></svg>
        </button>
        <button class="task-action delete" type="button" data-action="delete" aria-label="Delete task">
          <svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M8 10v7M12 10v7M16 10v7M6 7l1 14h10l1-14" /></svg>
        </button>
      </div>
    `;
    elements.taskList.appendChild(card);
  });

  elements.emptyState.hidden = filteredTasks.length !== 0;
  updateStats();
}

function updateStats() {
  const completed = tasks.filter((task) => task.completed).length;
  const todayTasks = tasks.filter((task) => task.date === todayISO && !task.completed).length;

  document.querySelector("#totalTasks").textContent = tasks.length;
  document.querySelector("#pendingTasks").textContent = tasks.length - completed;
  document.querySelector("#completedTasks").textContent = completed;
  document.querySelector("#allCount").textContent = tasks.length;
  document.querySelector("#todayCount").textContent = todayTasks;
}

function escapeHTML(value) {
  const div = document.createElement("div");
  div.textContent = value;
  return div.innerHTML;
}

function setPriority(priority) {
  selectedPriority = priority;
  document.querySelectorAll(".priority-option").forEach((button) => {
    button.classList.toggle("active", button.dataset.priority === priority);
  });
}

function openModal(task = null) {
  elements.taskForm.reset();
  elements.taskId.value = task?.id || "";
  elements.taskTitle.value = task?.title || "";
  elements.taskCategory.value = task?.category || "Work";
  elements.taskDate.value = task?.date || todayISO;
  elements.modalTitle.textContent = task ? "Edit task" : "Create a task";
  setPriority(task?.priority || "Medium");
  elements.modalBackdrop.hidden = false;
  requestAnimationFrame(() => elements.taskTitle.focus());
}

function closeModal() {
  elements.modalBackdrop.hidden = true;
  elements.taskForm.reset();
  elements.taskId.value = "";
  setPriority("Medium");
}

elements.taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const id = elements.taskId.value;
  const taskData = {
    title: elements.taskTitle.value.trim(),
    category: elements.taskCategory.value,
    date: elements.taskDate.value,
    priority: selectedPriority,
  };

  if (!taskData.title) return;

  if (id) {
    const task = tasks.find((item) => item.id === id);
    Object.assign(task, taskData);
  } else {
    tasks.unshift({
      id: createId(),
      ...taskData,
      completed: false,
    });
  }

  saveTasks();
  closeModal();
  render();
});

document.querySelector("#openModal").addEventListener("click", () => openModal());
document.querySelector("#closeModal").addEventListener("click", closeModal);
document.querySelector("#cancelModal").addEventListener("click", closeModal);

elements.modalBackdrop.addEventListener("click", (event) => {
  if (event.target === elements.modalBackdrop) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !elements.modalBackdrop.hidden) closeModal();
});

document.querySelectorAll(".priority-option").forEach((button) => {
  button.addEventListener("click", () => setPriority(button.dataset.priority));
});

elements.taskList.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;

  const card = actionButton.closest(".task-card");
  const task = tasks.find((item) => item.id === card.dataset.id);
  if (!task) return;

  const action = actionButton.dataset.action;

  if (action === "toggle") {
    task.completed = !task.completed;
  }

  if (action === "delete") {
    tasks = tasks.filter((item) => item.id !== task.id);
  }

  if (action === "edit") {
    openModal(task);
    return;
  }

  saveTasks();
  render();
});

document.querySelectorAll(".nav-item").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;

    const titles = {
      all: ["My Tasks", "All Tasks", "Stay on top of everything."],
      today: ["Today", "Today's Tasks", "Focus on what matters today."],
      completed: ["Completed", "Completed Tasks", "Celebrate the work you've finished."],
    };
    const [page, heading, subheading] = titles[activeFilter];
    elements.pageTitle.textContent = page;
    elements.listHeading.textContent = heading;
    elements.listSubheading.textContent = subheading;
    render();
  });
});

const todayLabel = document.querySelector("#todayLabel");
todayLabel.textContent = new Intl.DateTimeFormat("en", {
  weekday: "long",
  month: "long",
  day: "numeric",
}).format(today).toUpperCase();

const themeButton = document.querySelector("#themeButton");
const savedTheme = localStorage.getItem(THEME_KEY);
if (savedTheme === "dark") document.body.classList.add("dark");

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem(THEME_KEY, document.body.classList.contains("dark") ? "dark" : "light");
});

render();
