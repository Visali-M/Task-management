const API_URL = "http://localhost:5000/tasks";

// Class to represent a Task
class Task {
    constructor({ _id, name, description, status }) {
        this.id = _id;
        this.name = name;
        this.description = description;
        this.status = status;
    }
}

// DOM Elements
const taskForm = document.getElementById('taskForm');
const taskList = document.getElementById('taskList');

// Fetch tasks from backend
async function fetchTasks() {
    const res = await fetch(API_URL);
    const tasks = await res.json();
    renderTasks(tasks);
}

// Render tasks dynamically
function renderTasks(tasks) {
    taskList.innerHTML = '';
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.textContent = `${task.name} - ${task.description} [${task.status}]`;

        const delBtn = document.createElement('button');
        delBtn.textContent = 'Delete';
        delBtn.onclick = () => deleteTask(task._id);

        li.appendChild(delBtn);
        taskList.appendChild(li);
    });
}

// Add new task
taskForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('taskName').value;
    const description = document.getElementById('taskDesc').value;

    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, description })
    });

    taskForm.reset();
    fetchTasks();
});

// Delete task
async function deleteTask(id) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    fetchTasks();
}

// Initial load
fetchTasks();