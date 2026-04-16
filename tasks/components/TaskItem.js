import { updateTask, deleteTask, createTask } from "../services/taskService.js";

export function TaskItem(task, refresh) {
  const div = document.createElement("div");

  // 🔹 Main container styling (COMPACT)
  div.style.display = "flex";
  div.style.flexDirection = "column";
  div.style.padding = "4px 6px";
  div.style.borderRadius = "6px";
  div.style.marginBottom = "4px";

  // subtle hover
  div.onmouseenter = () => {
    div.style.background = "#f9fafb";
  };
  div.onmouseleave = () => {
    div.style.background = "transparent";
  };

  // 🔹 TOP ROW (title + menu)
  const topRow = document.createElement("div");
  topRow.style.display = "flex";
  topRow.style.alignItems = "center";
  topRow.style.justifyContent = "space-between";
  topRow.style.marginBottom = "1px";

  // LEFT SIDE (checkbox + title)
  const left = document.createElement("div");
  left.style.display = "flex";
  left.style.alignItems = "center";
  left.style.gap = "6px";
  left.style.gap = "4px";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;
  checkbox.style.transform = "scale(0.9)";
  
  checkbox.onchange = async () => {
    await updateTask(task.id, { completed: checkbox.checked });
    refresh();
  };

  const title = document.createElement("span");
  title.textContent = task.title;

  if (task.completed) {
    title.style.textDecoration = "line-through";
    title.style.opacity = "0.6";
  }

  left.appendChild(checkbox);
  left.appendChild(title);

  // 🔹 MENU (⋯)
  const menuWrapper = document.createElement("div");
  menuWrapper.style.position = "relative";

  const menuBtn = document.createElement("button");
  menuBtn.textContent = "⋯";
  menuBtn.style.background = "transparent";
  menuBtn.style.border = "none";
  menuBtn.style.fontSize = "16px";
  menuBtn.style.cursor = "pointer";

  const menu = document.createElement("div");
  menu.style.display = "none";
  menu.style.position = "absolute";
  menu.style.right = "0";
  menu.style.top = "20px";
  menu.style.background = "white";
  menu.style.border = "1px solid #ddd";
  menu.style.borderRadius = "6px";
  menu.style.padding = "4px 0";
  menu.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
  menu.style.zIndex = "999";

  function menuItem(label, onClick) {
    const item = document.createElement("div");
    item.textContent = label;
    item.style.padding = "6px 10px";
    item.style.cursor = "pointer";

    item.onmouseenter = () => (item.style.background = "#f3f4f6");
    item.onmouseleave = () => (item.style.background = "transparent");

    item.onclick = async () => {
      await onClick();
      menu.style.display = "none";
    };

    return item;
  }

  // EDIT
  menu.appendChild(
    menuItem("Edit", async () => {
      const newTitle = prompt("Edit task", task.title);
      if (!newTitle) return;
      await updateTask(task.id, { title: newTitle });
      refresh();
    })
  );

  // ADD SUBTASK
  menu.appendChild(
    menuItem("Add subtask", async () => {
      const title = prompt("Subtask name?");
      if (!title) return;

      await createTask({
        title,
        completed: false,
        createdAt: Date.now(),
        dueAt: null,
        category: task.category || "general",
        parentId: task.id
      });

      refresh();
    })
  );

  // DELETE
  menu.appendChild(
    menuItem("Delete", async () => {
      await deleteTask(task.id);
      refresh();
    })
  );

  menuBtn.onclick = () => {
    menu.style.display = menu.style.display === "none" ? "block" : "none";
  };

  menuWrapper.appendChild(menuBtn);
  menuWrapper.appendChild(menu);

  // 🔹 Assemble top row
  topRow.appendChild(left);
  topRow.appendChild(menuWrapper);

  // 🔹 DATE + CATEGORY (under task)
  const meta = document.createElement("div");
  meta.style.fontSize = "12px";
  meta.style.color = "#666";
  meta.style.marginLeft = "22px"; // aligns under text
  meta.style.marginTop = "2px";
  meta.style.fontSize = "11px";
  meta.style.marginTop = "1px";

  function formatDate(ts) {
    const d = new Date(ts);

    return d.toLocaleString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      month: "2-digit",
      day: "2-digit",
      year: "2-digit"
    });
  }

  let metaText = "";

  if (task.dueAt) {
    metaText += `Due: ${formatDate(task.dueAt)}`;
  }

  if (task.category) {
    if (metaText) metaText += " • ";
    metaText += task.category;
  }

  meta.textContent = metaText;

  // 🔹 Final assembly
  div.appendChild(topRow);

  if (metaText) {
    div.appendChild(meta);
  }

  return div;
}