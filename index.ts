interface Todo {
  id: number;
  title: string;
  completed: boolean;
}
const todos: Todo[] = [
  {
    id: 1,
    title: "Uyga vazifalarni bajarish",
    completed: true,
  },
];
function render() {
  let list = document.getElementById("list") as HTMLElement;
  list.innerHTML = "";
  todos.forEach((t) => {
    list.innerHTML += `
        <li class='${t.completed ? "completed" : ""}'>${t.title}</li>
        `;
  });
}

render();

let form = document.querySelector("form") as HTMLFormElement | null;
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (form) {
    let formData = new FormData(form);
    let title = formData.get("title") as string;
    let newTodo: Todo = {
      id: new Date().getTime(),
      title: title,
      completed: false,
    };
    todos.push(newTodo)
    render()
    
  }
});
