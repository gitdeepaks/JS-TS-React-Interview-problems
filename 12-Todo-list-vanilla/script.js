document.addEventListener("DOMContentLoaded", function () {
  const todoForm = document.querySelector(".todo-form");
  const todoInput = document.querySelector(".todo-input");
  const todoList = document.querySelector(".todo-list");
  const todoList = document.querySelector(".todo-list");
  const todoSubmit = document.querySelector(".todo-submit");

  todoForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const todoText = todoInput.value.trim();

    if (!todoForm) {
      alert("Enter Valid Task");
    } else {
      addTodoItem(todoText);
    }
  });
});

function addTodoItem(todoText) {
  const todItem = document.createElement("li");
  const editButton = document.createElement("button");
  const removeButton = document.createElement("button");

  todItem.innerHTML();
}
