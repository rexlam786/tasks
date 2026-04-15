import { createTask } from "../services/taskService.js";

export function TaskInput(onTaskCreated) {
  const container = document.createElement("div");
    container.style.display = "flex";
    container.style.flexDirection = "column";
    container.style.gap = "8px";
    container.style.background = "#ffffff";
    container.style.padding = "12px";
    container.style.borderRadius = "12px";
    container.style.boxShadow = "0 2px 6px rgba(0,0,0,0.05)";
    container.style.marginBottom = "16px";

  const input = document.createElement("input");
  input.placeholder = "Add a task...";
  input.style.padding = "10px";
  input.style.borderRadius = "8px";
  input.style.border = "1px solid #ddd";
  input.style.fontSize = "14px";

  // Toggle: date vs datetime
  const typeSelect = document.createElement("select");

  const optionDate = document.createElement("option");
  optionDate.value = "date";
  optionDate.textContent = "Date only";

  const optionDateTime = document.createElement("option");
  optionDateTime.value = "datetime";
  optionDateTime.textContent = "Date & time";

  typeSelect.appendChild(optionDate);
  typeSelect.appendChild(optionDateTime);

  const categoryInput = document.createElement("input");
categoryInput.placeholder = "Category (optional)";

  // Actual input
  const dateInput = document.createElement("input");
  dateInput.type = "date";

  // Switch input type dynamically
  typeSelect.onchange = () => {
    dateInput.type =
      typeSelect.value === "datetime" ? "datetime-local" : "date";
  };

  let dueAt = null;

if (dateInput.value) {
  if (typeSelect.value === "date") {
    // set to end of day for consistency
    const d = new Date(dateInput.value);
    d.setHours(23, 59, 59);
    dueAt = d.getTime();
  } else {
    dueAt = new Date(dateInput.value).getTime();
  }
}

  const button = document.createElement("button");
  button.style.background = "#4f46e5";
  button.style.color = "white";
  button.style.borderRadius = "8px";
  button.style.padding = "8px 12px";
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

      category: categoryInput.value || "general",
      parentId: null
    });

    input.value = "";
    dateInput.value = "";

    onTaskCreated();
  };

const controls = document.createElement("div");
controls.style.display = "flex";
controls.style.gap = "8px";
controls.style.alignItems = "center";
controls.appendChild(typeSelect);
controls.appendChild(dateInput);
controls.appendChild(categoryInput);
controls.appendChild(button);



container.appendChild(input);
container.appendChild(controls);

  return container;
}