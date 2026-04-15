import { getTasks } from "../services/taskService.js";
import { TaskItem } from "./TaskItem.js";

export async function TaskList(refresh) {
  const container = document.createElement("div");

  const tasks = await getTasks();
  const now = Date.now();

  // 🔥 STEP 1 — Build tree
  function buildTree(tasks, parentId = null) {
    return tasks
      .filter(t => t.parentId === parentId)
      .map(t => ({
        ...t,
        children: buildTree(tasks, t.id)
      }));
  }

  const tree = buildTree(tasks);

  // 🔥 STEP 2 — Recursive renderer
  function renderTaskTree(task, level = 0) {
    const wrapper = document.createElement("div");

    wrapper.style.marginLeft = level * 20 + "px";

    const header = document.createElement("div");
    header.style.display = "flex";
    header.style.alignItems = "center";

    let expanded = true;

    // toggle button (▶ / ▼)
    const toggle = document.createElement("span");
    toggle.textContent = task.children.length ? "▼" : "";
    toggle.style.cursor = "pointer";

    const content = TaskItem(task, refresh);

    const childrenContainer = document.createElement("div");

    task.children.forEach(child => {
      childrenContainer.appendChild(renderTaskTree(child, level + 1));
    });

    toggle.onclick = () => {
      expanded = !expanded;
      childrenContainer.style.display = expanded ? "block" : "none";
      toggle.textContent = expanded ? "▼" : "▶";
    };

    header.appendChild(toggle);
    header.appendChild(content);

    wrapper.appendChild(header);
    wrapper.appendChild(childrenContainer);

    return wrapper;
  }

  // 🔥 STEP 3 — Categorize ONLY top-level tasks
  const inbox = [];
  const today = [];
  const upcoming = [];
  const completed = [];

  tree.forEach(task => {
    if (task.completed) {
      completed.push(task);
    } else if (!task.dueAt) {
      inbox.push(task);
    } else if (task.dueAt < now + 86400000) {
      today.push(task);
    } else {
      upcoming.push(task);
    }
  });

  // 🔥 STEP 4 — Section renderer
  function section(title, list) {
    const section = document.createElement("div");
    section.style.background = "#ffffff";
    section.style.borderRadius = "12px";
    section.style.padding = "12px";
    section.style.marginBottom = "16px";
    section.style.boxShadow = "0 2px 6px rgba(0,0,0,0.05)";

    const header = document.createElement("h3");
    header.textContent = `${title} (${list.length})`;
    header.style.borderLeft = "4px solid";
    header.style.paddingLeft = "8px";

    if (title === "Inbox") header.style.borderColor = "#6b7280"; // gray
    if (title === "Today") header.style.borderColor = "#ef4444"; // red
    if (title === "Upcoming") header.style.borderColor = "#3b82f6"; // blue

    section.appendChild(header);

    list.forEach(task => {
      section.appendChild(renderTaskTree(task));
    });

    return section;
  }

  // 🔥 STEP 5 — Render main sections
  container.appendChild(section("Inbox", inbox));
  container.appendChild(section("Today", today));
  container.appendChild(section("Upcoming", upcoming));

  // 🔥 STEP 6 — Collapsible completed
  let completedVisible = false;

  const completedHeader = document.createElement("h3");
  completedHeader.textContent = `Completed (${completed.length}) ▶`;

  const completedContainer = document.createElement("div");
  completedContainer.style.display = "none";

  completedHeader.onclick = () => {
    completedVisible = !completedVisible;

    completedContainer.style.display = completedVisible ? "block" : "none";

    completedHeader.textContent =
      `Completed (${completed.length}) ` +
      (completedVisible ? "▼" : "▶");
  };

  completed.forEach(task => {
    completedContainer.appendChild(renderTaskTree(task));
  });

  container.appendChild(completedHeader);
  container.appendChild(completedContainer);

  return container;
}