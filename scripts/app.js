const tasks = [
    {id: 1,
        title: "Take care of the animals",
        notes: "Remember to walk the dog before noon!",
        groups: ["pets", "chores"],
        created: 2026-12-16,
        completed: false,
        children: [
            {id: 1,
            title: "Walk the dog",
            notes: "Remember to walk the dog before noon!",
            created: 2026-12-16,
            completed: false,
            children: []
            },
            {id: 2,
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
            {id: 1,
            title: "Gather them in the sink",
            notes: "Carefully!",
            created: 2026-12-15,
            completed: true,
            children: []
            },
            {id: 2,
            title: "Scrub",
            notes: "Make sure they're sparkly clean!",
            created: 2026-12-16,
            completed: false,
            children: [
                {id: 1,
                title: "Wash the cups",
                notes: "Get deep in there...",
                created: 2026-12-15,
                completed: true,
                children: []
                },
                {id: 2,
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

function drawTask(id) {
    let task = `
    <div class="task">
    <p class="taskLabel">${tasks[id - 1].title}</p>
    <button class="notes taskBtn" title="${tasks[id - 1].notes}">Notes 𓂃✍︎</button>
    <button class="completeTask taskBtn">Mark Complete</button>
    <button class="editTask taskBtn">Edit Task</button>
    <button class="addSubtask taskBtn">Add subtask</button>
    ${drawTask((id - 1).children[1])}
    </div>
    `;
    return task;
}

function renderTasks() {
    tasksBox.innerHTML = drawTask(1);
}
renderTasks();