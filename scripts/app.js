const tasks = [
    {id: 1,
        title: "Take care of the animals",
        notes: "Remember to walk the dog before noon!",
        groups: ["pets", "chores"],
        created: 2026-12-16,
        completed: false,
        children: [
            {id: 3,
            title: "Walk the dog",
            notes: "Remember to walk the dog before noon!",
            created: 2026-12-16,
            completed: false,
            children: []
            },
            {id: 4,
            title: "Feed the birds",
            notes: "Remember to feed the birds in the morning!",
            created: 2026-12-16,
            completed: false,
            children: []
            }
        ]},
    {id: 2,
        title: "Wash the dishes",
        notes: "Remember to wash the dishes before dinner!",
        groups: ["chores"],
        created: 2026-12-15,
        completed: false,
        children: [
            {id: 5,
            title: "Gather them in the sink",
            notes: "Carefully!",
            created: 2026-12-15,
            completed: true,
            children: []
            },
            {id: 6,
            title: "Scrub",
            notes: "Make sure they're sparkly clean!",
            created: 2026-12-16,
            completed: false,
            children: [
                {id: 7,
                title: "Wash the cups",
                notes: "Get deep in there...",
                created: 2026-12-15,
                completed: true,
                children: []
                },
                {id: 8,
                title: "Clean the utensils",
                notes: "Make sure to get all of the bits off of the forks!",
                created: 2026-12-17,
                completed: false,
                children: []
                }
            ]}
        ]}
];

const tasksBox = document.getElementById("tasks");
const form = document.getElementById("newTaskBox");
const newTaskInput = document.getElementById("newTask");
const newTaskSubmit = document.getElementById("submitNewTask");

function drawTask(task) {
    let taskDrawn = document.createElement("div");
        taskDrawn.id = "task" + task.id;
        taskDrawn.classList.add("task");
    let taskLabel = document.createElement("p");
        taskLabel.textContent = task.title;
        taskLabel.id = "taskLabel" + task.id;
        taskLabel.classList.add("taskLabel");
        taskDrawn.appendChild(taskLabel);
    let notesBtn = document.createElement("button");
        notesBtn.textContent = "Notes";
        notesBtn.id = "notes" + task.id;
        notesBtn.title = task.notes;
        notesBtn.classList.add("notes", "taskBtn");
        notesBtn.addEventListener("click", () => {showNotes(task.id)});
        taskDrawn.appendChild(notesBtn);
    let completeTaskBtn = document.createElement("button");
        completeTaskBtn.textContent = "Mark Complete";
        completeTaskBtn.id = "completeTask" + task.id;
        completeTaskBtn.classList.add("completeTask", "taskBtn");
        completeTaskBtn.addEventListener("click", () => {completeTask(task.id)});
        taskDrawn.appendChild(completeTaskBtn);
    let editTaskBtn = document.createElement("button");
        editTaskBtn.textContent = "Edit Task";
        editTaskBtn.id = "editTask" + task.id;
        editTaskBtn.classList.add("editTask", "taskBtn");
        editTaskBtn.addEventListener("click", () => {editTask(task.id)});
        taskDrawn.appendChild(editTaskBtn);
    let addSubtaskBtn = document.createElement("button");
        addSubtaskBtn.textContent = "Add subtask";
        addSubtaskBtn.id = "addSubtask" + task.id;
        addSubtaskBtn.classList.add("addSubtask", "taskBtn");
        addSubtaskBtn.addEventListener("click", () => {addSubtask(task.id)});
        taskDrawn.appendChild(addSubtaskBtn);
    let taskChildren = document.createElement("div");
        task.children.forEach({
            subtaskDrawn = drawTask(child);
            subtaskDrawn.classList.add("subtask", "task" + task.id);
            taskChildren.appendChild(subtaskDrawn);
        });
        taskDrawn.appendChild(taskChildren);
    return taskDrawn;
}

function showNotes(taskId) {};
function completeTask(taskId) {};
function editTask(taskId) {};
function addSubtask(taskId) {};
function addTask() {};

function renderTasks() {
    tasksBox.appendChild(drawTask(tasks[0]));
}
renderTasks();