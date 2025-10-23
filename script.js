let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");
let filterBtns = document.querySelectorAll(".filters button");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filter = "all") {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        if (filter === "completed" && !task.completed) return;
        if (filter === "pending" && task.completed) return;

        let li = document.createElement("li");
        li.className = "task-item";
        if (task.completed) li.classList.add("completed");
        li.dataset.index = index;
        li.innerHTML = `
        <span onclick="toggleTask(${index})">${task.text}</span>
        <button onclick="deleteTask(${index})">Hapus</button>
        `;
        taskList.appendChild(li);
    });
}

function addTask() {
    let text = taskInput.value.trim();
    if (text === "") return alert("Tugas tidak boleh kosong!");
    tasks.push({ text, completed: false });
    taskInput.value = "";
    saveTasks();
    renderTasks(getActiveFilter());
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTask();
    }
});

// Toggle selesai
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks(getActiveFilter());
}

// Hapus task
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks(getActiveFilter());
}

// Filter
filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderTasks(btn.dataset.filter);
    });
});

function getActiveFilter() {
    return document.querySelector(".filters button.active").dataset.filter;
}

// Drag & Drop
Sortable.create(taskList, {
    animation: 200,
    onEnd: function (evt) {
        const item = tasks.splice(evt.oldIndex, 1)[0];
        tasks.splice(evt.newIndex, 0, item);
        saveTasks();
        renderTasks(getActiveFilter());
    }
});

renderTasks();
