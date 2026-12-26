import { refs } from "./js/refs.js";
import { deleteTask, handleSubmit, initTask } from "./js/tasks.js";

initTask();
refs.form.addEventListener("submit", handleSubmit);
refs.list.addEventListener("click", deleteTask);
