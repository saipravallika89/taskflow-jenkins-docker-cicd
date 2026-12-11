
const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("taskflowTasks")) || [
    {
        id: 1,
        title: "Build Jenkins CI/CD Pipeline",
        project: "DevOps Internship",
        dueDate: "2026-12-25",
        priority: "High",
        status: "In Progress"
    },
    {
        id: 2,
        title: "Configure Docker Containers",
        project: "Cloud Deployment",
        dueDate: "2026-12-28",
        priority: "Medium",
        status: "To Do"
    },
    {
        id: 3,
        title: "Deploy Application on AWS",
        project: "DevOps Internship",
        dueDate: "2026-12-30",
        priority: "High",
        status: "Completed"
    }
];

function saveTasks() {
    localStorage.setItem("taskflowTasks", JSON.stringify(tasks));
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function renderTasks() {
    const search = document.getElementById("search").value.toLowerCase();
    const statusFilter = document.getElementById("statusFilter").value;
    const priorityFilter = document.getElementById("priorityFilter").value;

    const filtered = tasks.filter(task => {
        const matchesSearch =
            task.title.toLowerCase().includes(search) ||
            task.project.toLowerCase().includes(search);

        const matchesStatus =
            statusFilter === "All" || task.status === statusFilter;

        const matchesPriority =
            priorityFilter === "All" || task.priority === priorityFilter;

        return matchesSearch && matchesStatus && matchesPriority;
    });

    taskList.innerHTML = filtered.map(task => `
        <tr>
            <td><strong>${escapeHTML(task.title)}</strong></td>
            <td>${escapeHTML(task.project)}</td>
            <td>${escapeHTML(task.dueDate)}</td>
            <td>
                <span class="badge ${task.priority.toLowerCase()}">
                    ${escapeHTML(task.priority)}
                </span>
            </td>
            <td>
                <span class="badge ${task.status.toLowerCase().replace(" ", "-")}">
                    ${escapeHTML(task.status)}
                </span>
            </td>
            <td>
                <div class="actions">
                    <button data-action="edit" data-id="${task.id}">Edit</button>
                    <button class="delete" data-action="delete"
                        data-id="${task.id}">Delete</button>
                </div>
            </td>
        </tr>
    `).join("");

    document.getElementById("emptyMessage")
        .classList.toggle("hidden", filtered.length > 0);

    document.getElementById("taskCount").textContent =
        `${filtered.length} tasks`;

    updateDashboard();
}

function updateDashboard() {
    const today = new Date().toLocaleDateString("en-CA");

    document.getElementById("total").textContent = tasks.length;

    document.getElementById("completed").textContent =
        tasks.filter(t => t.status === "Completed").length;

    document.getElementById("progress").textContent =
        tasks.filter(t => t.status === "In Progress").length;

    document.getElementById("overdue").textContent =
        tasks.filter(t =>
            t.status !== "Completed" && t.dueDate < today
        ).length;
}

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = document.getElementById("taskId").value;

    const task = {
        id: id ? Number(id) : Date.now(),
        title: document.getElementById("title").value.trim(),
        project: document.getElementById("project").value.trim(),
        dueDate: document.getElementById("dueDate").value,
        priority: document.getElementById("priority").value,
        status: document.getElementById("status").value
    };

    if (!task.title || !task.project || !task.dueDate) {
        alert("Please complete all required fields.");
        return;
    }

    if (id) {
        tasks = tasks.map(t => t.id === Number(id) ? task : t);
    } else {
        tasks.unshift(task);
    }

    saveTasks();
    taskForm.reset();
    resetForm();
    renderTasks();
});

function editTask(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    document.getElementById("taskId").value = task.id;
    document.getElementById("title").value = task.title;
    document.getElementById("project").value = task.project;
    document.getElementById("dueDate").value = task.dueDate;
    document.getElementById("priority").value = task.priority;
    document.getElementById("status").value = task.status;

    document.getElementById("form-heading").textContent = "Edit Task";
    document.getElementById("submitBtn").textContent = "Update Task";
    document.getElementById("cancelBtn").classList.remove("hidden");

    document.getElementById("task-form").scrollIntoView({
        behavior: "smooth"
    });
}

function deleteTask(id) {
    if (!confirm("Are you sure you want to delete this task?")) return;

    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    renderTasks();
}

function resetForm() {
    document.getElementById("taskId").value = "";
    document.getElementById("form-heading").textContent = "Create a New Task";
    document.getElementById("submitBtn").textContent = "+ Add Task";
    document.getElementById("cancelBtn").classList.add("hidden");
}

taskList.addEventListener("click", function(event) {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const id = Number(button.dataset.id);

    if (button.dataset.action === "edit") {
        editTask(id);
    }

    if (button.dataset.action === "delete") {
        deleteTask(id);
    }
});

document.getElementById("cancelBtn").addEventListener("click", () => {
    taskForm.reset();
    resetForm();
});

["search", "statusFilter", "priorityFilter"].forEach(id => {
    document.getElementById(id).addEventListener("input", renderTasks);
});

saveTasks();
renderTasks();
