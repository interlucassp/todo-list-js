let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    li.innerHTML = `
      <input type="checkbox" onclick="toggleTask(${index})" ${task.completed ? 'checked' : ''}>
      <span contenteditable="true" onblur="editTask(${index}, this.innerText)">${task.text}</span>
      <button onclick="deleteTask(${index})">🗑️</button>
    `;

    list.appendChild(li);
  });
}

function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();
  if (text === "") return alert("Tarefa vazia!");
  if (tasks.some(t => t.text === text)) return alert("Tarefa duplicada!");

  tasks.push({ text, completed: false });
  input.value = "";
  saveTasks();
  renderTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function editTask(index, newText) {
  tasks[index].text = newText.trim() || tasks[index].text;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

window.addEventListener("storage", () => {
  tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  renderTasks();
});

renderTasks();
