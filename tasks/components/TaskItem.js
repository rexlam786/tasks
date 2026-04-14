import { updateTask, deleteTask } from "../services/taskService.js";

export function TaskItem(task, refresh) {
  const div = document.createElement("div");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;

  checkbox.onchange = async () => {
    await updateTask(task.id, { completed: checkbox.checked });
    refresh();
  };

  const span = document.createElement("span");
  span.textContent = task.title;

  const del = document.createElement("button");
  del.textContent = "X";

  del.onclick = async () => {
    await deleteTask(task.id);
    refresh();
  };

  if (task.dueAt) {
  const due = document.createElement("div");
  due.textContent = "Due: " + new Date(task.dueAt).toLocaleString();
  div.appendChild(due);
}

  div.appendChild(checkbox);
  div.appendChild(span);
  div.appendChild(del);

  return div;
}