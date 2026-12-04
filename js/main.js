import { renderTasks, showTaskState, showFormError } from "./ui.js";

let tasks = [
  { id: 1, title: "Review lecture notes on DOM events", completed: true },
  { id: 2, title: "Set up project folder and stylesheet", completed: true },
  { id: 3, title: "Reply to lab partner", completed: true },
  { id: 4, title: "Fetch initial tasks from the public JSONPlaceholder API and handle network errors gracefully", completed: false },
  { id: 5, title: "Validate empty input submissions", completed: false },
  { id: 6, title: "Buy coffee beans", completed: false },
  { id: 7, title: "Test keyboard navigation with Tab and Spacebar", completed: false },
  { id: 8, title: "Read chapter 6 on semantic HTML", completed: false },
  { id: 9, title: "Return library books before 5pm", completed: false },
  { id: 10, title: "Write short README for the assignment submission", completed: false }
];
let nextId = 11;

const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");

renderTasks(tasks);

const previewState = new URLSearchParams(window.location.search).get("state");
if (["loading", "error", "empty", "invalid"].includes(previewState)) {
  document.body.classList.add("state-preview");
  document.querySelector("#header-note").hidden = false;
  document.querySelector("#greeting").textContent = "A little focus. A clearer day.";
  document.querySelector(".introduction p").textContent = "Keep your tasks simple and your next step clear.";

  if (previewState === "empty") {
    tasks = [];
    renderTasks(tasks);
  } else if (previewState === "invalid") {
    showFormError(true);
  } else {
    showTaskState(previewState);
  }
}

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const title = taskInput.value.trim();

  if (title === "") {
    showFormError(true);
    taskInput.focus();
    return;
  }

  tasks.push({ id: nextId, title: title, completed: false });
  nextId++;
  taskInput.value = "";
  showFormError(false);
  renderTasks(tasks);
  taskInput.focus();
});

taskInput.addEventListener("input", function () {
  showFormError(false);
});

document.querySelector("#list-message").addEventListener("click", function (event) {
  if (event.target.closest("#retry-button")) {
    renderTasks(tasks);
  }
});

taskList.addEventListener("change", function (event) {
  if (!event.target.classList.contains("task-checkbox")) {
    return;
  }

  const taskId = Number(event.target.dataset.id);
  for (const task of tasks) {
    if (task.id === taskId) {
      task.completed = event.target.checked;
    }
  }

  renderTasks(tasks);
  taskList.querySelector('input[data-id="' + taskId + '"]').focus();
});

taskList.addEventListener("click", function (event) {
  const deleteButton = event.target.closest(".delete-button");
  if (!deleteButton) {
    return;
  }

  const taskId = Number(deleteButton.dataset.id);
  tasks = tasks.filter(function (task) {
    return task.id !== taskId;
  });
  renderTasks(tasks);
});
