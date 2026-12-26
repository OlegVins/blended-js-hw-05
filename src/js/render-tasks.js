import { markup } from "./markup-tasks";
import { refs } from "./refs";

export function render(arr) {
  refs.list.innerHTML = markup(arr);
}