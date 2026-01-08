// Select the form
const form = document.getElementById("create-task-form");

// Add submit event listener
form.addEventListener("submit", (event) => {
  event.preventDefault(); // prevent page reload

  // Get the value from input
  const taskDescription = event.target["new-task-description"].value.trim();
  if (!taskDescription) return;

  // Call function to add task to list
  buildToDo(taskDescription);

  // Clear the input field
  event.target.reset();
});

// Function to build and append task
function buildToDo(task) {
  const taskList = document.getElementById("task");

  const li = document.createElement("li");
  li.textContent = task;

  taskList.appendChild(li);
}
