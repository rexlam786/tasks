import { TaskInput } from "./components/TaskInput.js";
import { TaskList } from "./components/TaskList.js";
import { subscribeToTasks } from "./services/taskService.js";

let tasks = [];

subscribeToTasks(newTasks => {
  tasks = newTasks;
  // render();
});

let viewMode = "time"; // "time" or "category"

export async function TasksApp(root) {
  console.log("TasksApp running");
  const toggleBtn = document.createElement("button");
  toggleBtn.textContent = "Switch to Categories";

  toggleBtn.onclick = () => {
    viewMode = viewMode === "time" ? "category" : "time";
    toggleBtn.textContent =
      viewMode === "time"
        ? "Switch to Categories"
        : "Switch to Time";
    render();
  };
  async function render() {
    console.log("Rendering...");

    root.innerHTML = "";

    const input = TaskInput(render);
    const list = await TaskList(tasks, render, viewMode);
    root.appendChild(toggleBtn);
    root.appendChild(input);
    root.appendChild(list);
  }

  render();
}