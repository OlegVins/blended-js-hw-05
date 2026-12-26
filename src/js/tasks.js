import { getStorege, LOCAL_STORAGE_KEY_TASKS, saveStorage } from "./local-storage-api";
import { render } from "./render-tasks";
import { nanoid } from "nanoid";
let arrTasks = getStorege(LOCAL_STORAGE_KEY_TASKS) ?? [];

export function initTask() {
  render(arrTasks);
}

export function handleSubmit(event) {
  event.preventDefault();
  const { taskName, taskDescription} = event.target.elements;
  const title = taskName.value.trim();
  const descriptions = taskDescription.value.trim();
  if (!title  || !descriptions ) {
    alert("field not be empty");
    return;
  }
  const task = {
    title,
    descriptions,
   id: nanoid()
  }
  arrTasks.push(task);
  render(arrTasks);
  saveStorage(LOCAL_STORAGE_KEY_TASKS, arrTasks);
  event.target.reset();
}

export function deleteTask(event) {
  if (!event.target.classList.contains("task-list-item-btn")) return;
  const id = event.target.dataset.id;
  arrTasks = arrTasks.filter(task => task.id !== id);
  saveStorage(LOCAL_STORAGE_KEY_TASKS, arrTasks);
  render(arrTasks);
  }
