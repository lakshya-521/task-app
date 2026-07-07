// ============================================
// Task - To Do List Application
// Part 1
// ============================================

// ------------------------------
// DOM Elements
// ------------------------------

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const remainingTasks = document.getElementById("remainingTasks");

const deleteCompletedBtn = document.getElementById("deleteCompleted");
const clearAllBtn = document.getElementById("clearAll");

const themeToggle = document.getElementById("themeToggle");

const toast = document.getElementById("toast");
const toastText = document.getElementById("toastText");

const emptyState = document.getElementById("emptyState");

const filterButtons = document.querySelectorAll(".filter-btn");

// ------------------------------
// Variables
// ------------------------------

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

let searchText = "";

// ------------------------------
// Save Tasks
// ------------------------------

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

// ------------------------------
// Toast Notification
// ------------------------------

function showToast(message) {

    toastText.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2000);

}

// ------------------------------
// Update Statistics
// ------------------------------

function updateStats() {

    totalTasks.textContent = tasks.length;

    completedTasks.textContent =
        tasks.filter(task => task.completed).length;

    remainingTasks.textContent =
        tasks.filter(task => !task.completed).length;

}

// ------------------------------
// Render Tasks
// ------------------------------

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = [...tasks];

    // Search

    if (searchText !== "") {

        filteredTasks = filteredTasks.filter(task =>
            task.text.toLowerCase().includes(searchText.toLowerCase())
        );

    }

    // Filter

    if (currentFilter === "active") {

        filteredTasks = filteredTasks.filter(task => !task.completed);

    }

    if (currentFilter === "completed") {

        filteredTasks = filteredTasks.filter(task => task.completed);

    }

    // Empty State

    if (filteredTasks.length === 0) {

        emptyState.style.display = "block";

    } else {

        emptyState.style.display = "none";

    }

    // Create Tasks

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.className =
            `task-item ${task.completed ? "completed" : ""}`;

        li.dataset.id = task.id;

        li.innerHTML = `

        <div class="task-left">

            <input
                type="checkbox"
                class="task-check"
                ${task.completed ? "checked" : ""}>

            <div class="task-content">

                <div class="task-text">

                    ${task.text}

                </div>

                <div class="task-date">

                    ${task.createdAt}

                </div>

            </div>

        </div>

        <div class="task-actions">

            <button
                class="task-btn edit-btn">

                <i class="fa-solid fa-pen"></i>

            </button>

            <button
                class="task-btn delete-btn">

                <i class="fa-solid fa-trash"></i>

            </button>

        </div>

        `;

        taskList.appendChild(li);

    });

    updateStats();

}

// ------------------------------
// Add Task
// ------------------------------

function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {

        showToast("Please enter a task.");

        return;

    }

    const task = {

        id: Date.now(),

        text: text,

        completed: false,

        createdAt: new Date().toLocaleString()

    };

    tasks.unshift(task);

    saveTasks();

    renderTasks();

    taskInput.value = "";

    showToast("Task Added Successfully");

}

// ------------------------------
// Events
// ------------------------------

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        addTask();

    }

});
// ============================================
// Task - To Do List Application
// Part 2
// ============================================

// ------------------------------
// Event Delegation
// ------------------------------

taskList.addEventListener("click", function (e) {

    const item = e.target.closest(".task-item");

    if (!item) return;

    const id = Number(item.dataset.id);

    // --------------------------
    // Delete Task
    // --------------------------

    if (e.target.closest(".delete-btn")) {

        tasks = tasks.filter(task => task.id !== id);

        saveTasks();

        renderTasks();

        showToast("Task Deleted");

        return;

    }

    // --------------------------
    // Edit Task
    // --------------------------

    if (e.target.closest(".edit-btn")) {

        const task = tasks.find(task => task.id === id);

        if (!task) return;

        const updatedText = prompt("Edit your task:", task.text);

        if (updatedText === null) return;

        const text = updatedText.trim();

        if (text === "") {

            showToast("Task cannot be empty");

            return;

        }

        task.text = text;

        saveTasks();

        renderTasks();

        showToast("Task Updated");

        return;

    }

});

// ------------------------------
// Complete / Incomplete
// ------------------------------

taskList.addEventListener("change", function (e) {

    if (!e.target.classList.contains("task-check")) return;

    const item = e.target.closest(".task-item");

    const id = Number(item.dataset.id);

    const task = tasks.find(task => task.id === id);

    if (!task) return;

    task.completed = e.target.checked;

    saveTasks();

    renderTasks();

    if (task.completed) {

        showToast("Task Completed");

    } else {

        showToast("Task Marked Active");

    }

});

// ------------------------------
// Delete Completed
// ------------------------------

deleteCompletedBtn.addEventListener("click", function () {

    const completed = tasks.filter(task => task.completed);

    if (completed.length === 0) {

        showToast("No completed tasks");

        return;

    }

    tasks = tasks.filter(task => !task.completed);

    saveTasks();

    renderTasks();

    showToast("Completed Tasks Deleted");

});

// ------------------------------
// Clear All Tasks
// ------------------------------

clearAllBtn.addEventListener("click", function () {

    if (tasks.length === 0) {

        showToast("No tasks available");

        return;

    }

    const confirmDelete = confirm(
        "Are you sure you want to delete all tasks?"
    );

    if (!confirmDelete) return;

    tasks = [];

    saveTasks();

    renderTasks();

    showToast("All Tasks Cleared");

});
// ============================================
// Task - To Do List Application
// Part 3 (Final)
// ============================================

// ------------------------------
// Search Tasks
// ------------------------------

searchInput.addEventListener("input", function () {

    searchText = this.value.trim();

    renderTasks();

});

// ------------------------------
// Filter Tasks
// ------------------------------

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        this.classList.add("active");

        currentFilter = this.dataset.filter;

        renderTasks();

    });

});

// ------------------------------
// Dark Mode
// ------------------------------

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark");

    themeToggle.innerHTML = `<i class="fa-solid fa-sun"></i>`;

}

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

        themeToggle.innerHTML = `<i class="fa-solid fa-sun"></i>`;

        showToast("Dark Mode Enabled");

    } else {

        localStorage.setItem("theme", "light");

        themeToggle.innerHTML = `<i class="fa-solid fa-moon"></i>`;

        showToast("Light Mode Enabled");

    }

});

// ------------------------------
// Initial Render
// ------------------------------

renderTasks();

// ------------------------------
// Window Load Animation
// ------------------------------

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});

// ------------------------------
// Optional Keyboard Shortcut
// Press Escape to clear search
// ------------------------------

document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {

        searchInput.value = "";

        searchText = "";

        renderTasks();

    }

});