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
        if (task.completed) {
            taskDrawn.classList.add("complete");
        }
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
        if (task.completed) {completeTaskBtn.textContent = "Mark Incomplete"
            completeTaskBtn.addEventListener("click", () => {incompleteTask(task.id)});
        }
        else {completeTaskBtn.textContent = "Mark Complete"
            completeTaskBtn.addEventListener("click", () => {completeTask(task.id)});
        }
        completeTaskBtn.id = "completeTask" + task.id;
        completeTaskBtn.classList.add("completeTask", "taskBtn");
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
        task.children.forEach((child) => {
            let subtaskDrawn = drawTask(child);
            subtaskDrawn.classList.add("subtask", "task" + task.id);
            taskChildren.appendChild(subtaskDrawn);
        });
        taskDrawn.appendChild(taskChildren);
    return taskDrawn;
}

const tasksRendered = [];
function renderTasks(reload) {
    tasks.forEach((task) => {
        if (!tasksRendered.includes(task.id)) {
        tasksBox.appendChild(drawTask(task));
        tasksRendered.push(task.id);
        console.log("Rendered task" + task.id);
        }
        else if (reload) {
            document.getElementById("task" + task.id).innerHTML = drawTask(task).innerHTML;
            console.log("Reloaded task" + task.id);
        }
    });
}
renderTasks();
renderTasks(true);
renderTasks(true);

function showNotes(taskId) {};
function completeTask(taskId) {};
function incompleteTask(taskId) {};
function editTask(taskId) {};
function addSubtask(taskId) {};
function addTask() {};