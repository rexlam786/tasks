import { TaskInput } from "./components/TaskInput.js";
import { TaskList } from "./components/TaskList.js";

export async function TasksApp(root) {
  console.log("TasksApp running");

  async function render() {
    console.log("Rendering...");

    root.innerHTML = "";

    const input = TaskInput(render);
    const list = await TaskList(render);

    root.appendChild(input);
    root.appendChild(list);
  }

  render();
}