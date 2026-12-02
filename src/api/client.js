
const STORAGE_KEY = "sprint-board-tasks";

// Initial tasks
const SEED = [
  {
    id: 1,
    title: "Design homepage",
    description: "Create the homepage layout",
    status: "todo",
    assignee: "Ali"
  },
  {
    id: 2,
    title: "Connect cart to the API",
    description: "Connect shopping cart with API",
    status: "doing",
    assignee: "Ahmed"
  },
  {
    id: 3,
    title: "Create login page",
    description: "Build user login functionality",
    status: "done",
    assignee: "Hassan"
  }
];

// Clean and validate task data
function clean(task) {
  return {
    title: String(task.title || "").trim(),
    description: String(task.description || "").trim(),
    status: task.status || "todo",
    assignee: String(task.assignee || "").trim()
  };
}

// Get saved tasks from localStorage
function getTasks() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (saved) {
    return JSON.parse(saved);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED));
  return SEED;
}

// Save tasks
function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Fake REST API
export const tasksApi = {
  async list() {
    return getTasks();
  },

  async create(task) {
    const tasks = getTasks();
    const newTask = {
      id: Date.now(),
      ...clean(task)
    };

    tasks.push(newTask);
    saveTasks(tasks);

    return newTask;
  },

  async update(id, updatedTask) {
    const tasks = getTasks();
    const index = tasks.findIndex(task => task.id === Number(id));

    if (index === -1) {
      throw new Error("Task not found");
    }

    tasks[index] = {
      ...tasks[index],
      ...clean(updatedTask)
    };

    saveTasks(tasks);
    return tasks[index];
  },

  async remove(id) {
    const tasks = getTasks();
    const filtered = tasks.filter(task => task.id !== Number(id));

    saveTasks(filtered);
    return true;
  }
};
