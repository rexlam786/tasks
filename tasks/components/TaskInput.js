import { createTask } from "../services/taskService.js";

export function TaskInput(onTaskCreated) {
  const container = document.createElement("div");

  const input = document.createElement("input");
  input.placeholder = "Add a task...";

  // ✅ due date input
  const dateInput = document.createElement("input");
  dateInput.type = "datetime-local";

  const button = document.createElement("button");
  button.textContent = "Add";

  button.onclick = async () => {
    if (!input.value.trim()) return;

    await createTask({
      title: input.value,
      completed: false,
      createdAt: Date.now(),

      dueAt: dateInput.value
        ? new Date(dateInput.value).getTime()
        : null,

      category: "general",
      parentId: null
    });

    input.value = "";
    dateInput.value = "";

    onTaskCreated();
  };

  container.appendChild(input);
  container.appendChild(dateInput); // 👈 THIS is what you were missing
  container.appendChild(button);

  return container;
}