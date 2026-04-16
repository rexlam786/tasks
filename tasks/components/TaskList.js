import { TaskItem } from "./TaskItem.js";

// 🔥 CATEGORY COLORS (persistent)
const CATEGORY_COLORS = JSON.parse(
  localStorage.getItem("categoryColors") || "{}"
);

function getCategoryColor(cat) {
  if (!CATEGORY_COLORS[cat]) {
    CATEGORY_COLORS[cat] =
      `hsl(${Math.floor(Math.random() * 360)}, 70%, 85%)`;

    localStorage.setItem(
      "categoryColors",
      JSON.stringify(CATEGORY_COLORS)
    );
  }
  return CATEGORY_COLORS[cat];
}

// 🔥 MAIN
export function TaskList(tasks, refresh, viewMode) {
  const container = document.createElement("div");

  // =========================
  // BUILD TREE
  // =========================
  function buildTree(tasks, parentId = null) {
    return tasks
      .filter(t => t.parentId === parentId)
      .map(t => ({
        ...t,
        children: buildTree(tasks, t.id)
      }));
  }

  const tree = buildTree(tasks);

  // =========================
  // RENDER TREE (recursive)
  // =========================
  function renderTaskTree(task, level = 0) {
    const wrapper = document.createElement("div");
    wrapper.style.marginLeft = level * 10 + "px";

    let expanded = true;

    const header = document.createElement("div");
    header.style.display = "flex";
    header.style.alignItems = "center";

    const toggle = document.createElement("span");
    toggle.textContent = task.children.length ? "▼" : "";
    toggle.style.cursor = "pointer";
    toggle.style.marginRight = "4px";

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

  // =========================
  // VIEW SWITCH
  // =========================
  if (viewMode === "category") {
    return renderByCategory(tree);
  } else {
    return renderByTime(tree);
  }

  // =========================
  // TIME VIEW
  // =========================
  function renderByTime(tree) {
    const container = document.createElement("div");
    const now = Date.now();

    const inbox = [];
    const today = [];
    const upcoming = [];
    const completed = [];

    tree.forEach(task => {
      if (task.completed) completed.push(task);
      else if (!task.dueAt) inbox.push(task);
      else if (task.dueAt < now + 86400000) today.push(task);
      else upcoming.push(task);
    });

    function section(title, list, color) {
      const section = document.createElement("div");

      section.style.background = "#fff";
      section.style.borderRadius = "10px";
      section.style.padding = "8px";
      section.style.marginBottom = "10px";

      const header = document.createElement("h3");
      header.textContent = `${title} (${list.length})`;
      header.style.borderLeft = `4px solid ${color}`;
      header.style.paddingLeft = "6px";

      section.appendChild(header);

      list.forEach(task => {
        section.appendChild(renderTaskTree(task));
      });

      return section;
    }

    container.appendChild(section("Inbox", inbox, "#6b7280"));
    container.appendChild(section("Today", today, "#ef4444"));
    container.appendChild(section("Upcoming", upcoming, "#3b82f6"));

    // completed
    let visible = false;

    const header = document.createElement("h3");
    header.textContent = `Completed (${completed.length}) ▶`;

    const box = document.createElement("div");
    box.style.display = "none";

    header.onclick = () => {
      visible = !visible;
      box.style.display = visible ? "block" : "none";
      header.textContent =
        `Completed (${completed.length}) ` + (visible ? "▼" : "▶");
    };

    completed.forEach(task => {
      box.appendChild(renderTaskTree(task));
    });

    container.appendChild(header);
    container.appendChild(box);

    return container;
  }

  // =========================
  // CATEGORY VIEW
  // =========================
  function renderByCategory(tree) {
    const container = document.createElement("div");

    const categories = {};

    tree.forEach(task => {
      const cat = task.category || "general";

      if (!categories[cat]) {
        categories[cat] = { active: [], completed: [] };
      }

      if (task.completed) categories[cat].completed.push(task);
      else categories[cat].active.push(task);
    });

    Object.keys(categories).forEach(cat => {
      const section = document.createElement("div");

      section.style.background = getCategoryColor(cat);
      section.style.borderRadius = "12px";
      section.style.padding = "10px";
      section.style.marginBottom = "12px";

      const header = document.createElement("h3");
      header.textContent = `${cat} (${categories[cat].active.length})`;

      section.appendChild(header);

      categories[cat].active.forEach(task => {
        section.appendChild(renderTaskTree(task));
      });

      // completed inside category
      let visible = false;

      const compHeader = document.createElement("div");
      compHeader.textContent =
        `Completed (${categories[cat].completed.length}) ▶`;
      compHeader.style.cursor = "pointer";
      compHeader.style.marginTop = "6px";

      const compBox = document.createElement("div");
      compBox.style.display = "none";

      compHeader.onclick = () => {
        visible = !visible;
        compBox.style.display = visible ? "block" : "none";
        compHeader.textContent =
          `Completed (${categories[cat].completed.length}) ` +
          (visible ? "▼" : "▶");
      };

      categories[cat].completed.forEach(task => {
        compBox.appendChild(renderTaskTree(task));
      });

      section.appendChild(compHeader);
      section.appendChild(compBox);

      container.appendChild(section);
    });

    return container;
  }
}