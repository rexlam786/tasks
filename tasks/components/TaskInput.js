import { createTask } from "../services/taskService.js";

export function TaskInput(onTaskCreated, categories = []) {
  const container = document.createElement("div");

  // =========================
  // STYLING
  // =========================
  container.style.display = "flex";
  container.style.flexDirection = "column";
  container.style.gap = "6px";
  container.style.background = "#fff";
  container.style.padding = "10px";
  container.style.borderRadius = "10px";
  container.style.marginBottom = "12px";

  // =========================
  // TASK INPUT
  // =========================
  const input = document.createElement("input");
  input.placeholder = "Add a task...";
  input.style.padding = "8px";
  input.style.borderRadius = "6px";
  input.style.border = "1px solid #ddd";

  // =========================
  // DATE TYPE SELECT
  // =========================
  const typeSelect = document.createElement("select");

  const opt1 = document.createElement("option");
  opt1.value = "date";
  opt1.textContent = "Date";

  const opt2 = document.createElement("option");
  opt2.value = "datetime";
  opt2.textContent = "Date & Time";

  typeSelect.appendChild(opt1);
  typeSelect.appendChild(opt2);

  // =========================
  // DATE INPUT
  // =========================
  const dateInput = document.createElement("input");
  dateInput.type = "date";

  typeSelect.onchange = () => {
    dateInput.type =
      typeSelect.value === "datetime" ? "datetime-local" : "date";
  };

  // =========================
  // CATEGORY SELECT
  // =========================
  const categorySelect = document.createElement("select");

  const defaultOption = document.createElement("option");
  defaultOption.value = "";
  defaultOption.textContent = "Select category";
  categorySelect.appendChild(defaultOption);

  categories.forEach(cat => {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    categorySelect.appendChild(opt);
  });

  // =========================
  // NEW CATEGORY INPUT
  // =========================
  const newCategoryInput = document.createElement("input");
  newCategoryInput.placeholder = "New category";
  newCategoryInput.style.padding = "6px";
  newCategoryInput.style.borderRadius = "6px";
  newCategoryInput.style.border = "1px solid #ddd";

  // =========================
  // ADD BUTTON
  // =========================
  const button = document.createElement("button");
  button.textContent = "Add";
  button.style.padding = "8px";
  button.style.background = "#4f46e5";
  button.style.color = "white";
  button.style.border = "none";
  button.style.borderRadius = "6px";
  button.style.cursor = "pointer";

  // =========================
  // SUBMIT LOGIC
  // =========================
  button.onclick = async () => {
    if (!input.value.trim()) return;

    // 🔥 category logic
    const category =
      newCategoryInput.value.trim() ||
      categorySelect.value ||
      "general";

    // 🔥 due date logic
    let dueAt = null;

    if (dateInput.value) {
      if (typeSelect.value === "date") {
        const d = new Date(dateInput.value);
        d.setHours(23, 59, 59);
        dueAt = d.getTime();
      } else {
        dueAt = new Date(dateInput.value).getTime();
      }
    }

    await createTask({
      title: input.value,
      completed: false,
      createdAt: Date.now(),
      dueAt,
      category,
      parentId: null
    });

    // reset inputs
    input.value = "";
    dateInput.value = "";
    newCategoryInput.value = "";
    categorySelect.value = "";

    onTaskCreated(); // triggers UI update if needed
  };

  // =========================
  // CONTROLS ROW
  // =========================
  const controls = document.createElement("div");
  controls.style.display = "flex";
  controls.style.gap = "6px";
  controls.style.flexWrap = "wrap";

  controls.appendChild(typeSelect);
  controls.appendChild(dateInput);
  controls.appendChild(categorySelect);
  controls.appendChild(newCategoryInput);
  controls.appendChild(button);

  // =========================
  // FINAL ASSEMBLY
  // =========================
  container.appendChild(input);
  container.appendChild(controls);

  return container;
}