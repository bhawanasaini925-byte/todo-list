let tasks = 
JSON.parse(localStorage.getItem("tasks")) || [];

function showTasks() {
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");
        li.innerHTML = task;

        // ✔ complete mark
        li.onclick = function () {
            li.style.textDecoration = "line-through";
        };

        // ❌ delete button
        let btn = document.createElement("button");
        btn.innerHTML = "Delete";

        btn.onclick = function () {
            tasks.splice(index, 1);
            localStorage.setItem("tasks", JSON.stringify(tasks));
            showTasks();
        };

        li.appendChild(btn);
        taskList.appendChild(li);
    });
}

function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;

    if (task === "") {
        alert("Enter task!");
        return;
    }

    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    input.value = "";
    showTasks();
}

// page load hote hi tasks dikhaye
showTasks();