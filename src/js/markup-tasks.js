export function markup(arr) {
 return arr.map(({title, descriptions, id}) =>
  `<li class="task-list-item">
    <button class="task-list-item-btn" data-id="${id}">Delete</button>
    <h3>${title}</h3>
    <p>${descriptions}</p>
</li>`
).join("");
}




