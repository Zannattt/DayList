const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const taskProgress = document.querySelector("#task-progress");
const listMessage = document.querySelector("#list-message");

export function renderTasks(tasks) {
  taskList.replaceChildren();
  let completedCount = 0;

  for (const task of tasks) {
    if (task.completed) {
      completedCount++;
    }

    const item = document.createElement("li");
    item.className = "task-item";

    const label = document.createElement("label");
    label.className = "task-label";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";
    checkbox.checked = task.completed;
    checkbox.dataset.id = task.id;

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.dataset.id = task.id;
    deleteButton.setAttribute("aria-label", "Delete task: " + task.title);

    const deleteIcon = document.createElement("img");
    deleteIcon.src = "assets/delete.svg";
    deleteIcon.alt = "";

    label.append(checkbox, title);
    deleteButton.append(deleteIcon);
    item.append(label, deleteButton);
    taskList.append(item);
  }

  taskCount.textContent = completedCount + " of " + tasks.length + " completed";

  let percentage = 0;
  if (tasks.length > 0) {
    percentage = completedCount / tasks.length * 100;
  }
  taskProgress.value = percentage;
  taskProgress.textContent = Math.round(percentage) + "%";

  if (tasks.length === 0) {
    showTaskState("empty");
  } else {
    showTaskState("normal");
  }
}

export function showTaskState(state) {
  listMessage.replaceChildren();
  listMessage.className = "list-message " + state + "-state";
  listMessage.hidden = state === "normal";
  taskList.hidden = state !== "normal";
  taskCount.hidden = state === "loading" || state === "error";
  taskProgress.hidden = state === "loading" || state === "error";
  listMessage.setAttribute("role", state === "error" ? "alert" : "status");
  taskList.setAttribute("aria-busy", state === "loading" ? "true" : "false");

  const taskInput = document.querySelector("#task-input");
  const addButton = document.querySelector(".add-button");
  taskInput.disabled = state === "loading";
  addButton.disabled = state === "loading";

  if (state === "normal") {
    return;
  }

  const symbol = document.createElement("span");
  symbol.className = "state-symbol";
  symbol.setAttribute("aria-hidden", "true");
  const message = document.createElement("p");

  if (state === "loading") {
    symbol.classList.add("spinner");
    message.textContent = "Loading your tasks…";
  } else {
    const icon = document.createElement("img");
    icon.src = state === "error" ? "assets/error.svg" : "assets/empty.svg";
    icon.alt = "";
    symbol.append(icon);
    message.textContent = state === "error"
      ? "We couldn’t load your tasks. Please try again."
      : "Your list is clear. Add a task to get started.";
  }

  listMessage.append(symbol, message);

  if (state === "error") {
    const retryButton = document.createElement("button");
    retryButton.type = "button";
    retryButton.id = "retry-button";
    retryButton.className = "retry-button";
    const retryIcon = document.createElement("img");
    retryIcon.src = "assets/retry.svg";
    retryIcon.alt = "";
    retryButton.append(retryIcon, "Try again");
    listMessage.append(retryButton);
  }
}

export function showFormError(showError) {
  const taskInput = document.querySelector("#task-input");
  const formMessage = document.querySelector("#form-message");
  formMessage.textContent = showError ? "Please enter a task." : "";
  formMessage.classList.toggle("has-error", showError);

  if (showError) {
    taskInput.setAttribute("aria-invalid", "true");
  } else {
    taskInput.removeAttribute("aria-invalid");
  }
}
