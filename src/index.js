document.addEventListener("DOMContentLoaded", () => {
  // your code here
  document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("create-task-form");
  const taskList = document.getElementById("tasks"); // matches your HTML

  // Listen for form submission
  form.addEventListener("submit", (event) => {
    event.preventDefault(); // stop page from reloading

    // Get the input value
    const taskInput = event.target["new-task-description"].value;

    // Create and add task to the list
    buildToDo(taskInput);

    // Clear the input field
    event.target.reset();
  });

  // Function to create and append a new task
  function buildToDo(task) {
    const li = document.createElement("li");
    li.textContent = task;
    taskList.appendChild(li);
  }
});

});
