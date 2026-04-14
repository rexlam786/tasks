import { getTasks } from "../services/taskService.js";
import { TaskItem } from "./TaskItem.js";

export async function TaskList(refresh) {
  const container = document.createElement("div");

  const tasks = await getTasks();

  const now = Date.now();

  const inbox = [];
  const today = [];
  const upcoming = [];
  const completed = [];

  tasks.forEach(task => {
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

  function section(title, list) {
    const section = document.createElement("div");

    const header = document.createElement("h3");
    header.textContent = `${title} (${list.length})`;

    section.appendChild(header);

    list.forEach(task => {
      section.appendChild(TaskItem(task, refresh));
    });

    return section;
  }

  container.appendChild(section("Inbox", inbox));
  container.appendChild(section("Today", today));
  container.appendChild(section("Upcoming", upcoming));

  // 👇 we will make this collapsible next step
  container.appendChild(section("Completed", completed));

  return container;
}