"use strict";
const todos = [
    {
        id: 1,
        title: "Uyga vazifalarni bajarish",
        completed: true,
    },
];
function render() {
    let list = document.getElementById("list");
    list.innerHTML = "";
    todos.forEach((t) => {
        list.innerHTML += `
        <li class='${t.completed ? "completed" : ""}'>${t.title}</li>
        `;
    });
}
render();
let form = document.querySelector("form");
form?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (form) {
        let formData = new FormData(form);
        let title = formData.get("title");
        let newTodo = {
            id: new Date().getTime(),
            title: title,
            completed: false,
        };
        todos.push(newTodo);
        render();
    }
});
