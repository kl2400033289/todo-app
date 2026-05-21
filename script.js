const taskInput =
document.getElementById("task-input");

const addTaskBtn =
document.getElementById("add-task-btn");

const taskList =
document.getElementById("task-list");

const filterButtons =
document.querySelectorAll("[data-filter]");

let tasks =
JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {

        filteredTasks =
        tasks.filter(task => !task.completed);

    }

    else if (
        currentFilter === "completed"
    ) {

        filteredTasks =
        tasks.filter(task => task.completed);

    }

    filteredTasks.forEach((task, index) => {

        const li =
        document.createElement("li");

        li.classList.add("task-item");

        li.innerHTML = `
            <span class="${
                task.completed ? "completed" : ""
            }">
                ${task.text}
            </span>

            <div>

                <button
                    class="complete-btn"
                    data-index="${index}">

                    ✓
                </button>

                <button
                    class="delete-btn"
                    data-index="${index}">

                    ✕
                </button>

            </div>
        `;

        taskList.appendChild(li);

    });

}

function addTask() {

    const taskText =
    taskInput.value.trim();

    if (taskText === "") return;

    tasks.push({

        text: taskText,
        completed: false

    });

    saveTasks();

    renderTasks();

    taskInput.value = "";

}

addTaskBtn.addEventListener(
    "click",
    addTask
);

taskList.addEventListener(
    "click",
    (event) => {

        const index =
        event.target.dataset.index;

        if (
            event.target.classList.contains(
                "delete-btn"
            )
        ) {

            tasks.splice(index, 1);

        }

        if (
            event.target.classList.contains(
                "complete-btn"
            )
        ) {

            tasks[index].completed =
            !tasks[index].completed;

        }

        saveTasks();

        renderTasks();

    }
);

filterButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            currentFilter =
            button.dataset.filter;

            renderTasks();

        }
    );

});

renderTasks();