window.onload=loadTasks()
function addTask() {
    const taskInput = document.getElementById('taskInput');
    const addbutton = document.getElementById('addbutton');
    const taskText = taskInput.value.trim();

    if (taskText == '') {
        alert('Please enter a task');
        return;
    }

    const task = {
        text: taskText,
        completed: false
    };

    saveTaskToLocal(task); 
    renderTask(task);      
    taskInput.value = '';
}


function saveTaskToLocal(task) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => renderTask(task));
}

function renderTask(task) {
    const taskList = document.getElementById('taskList');
    const taskInput = document.getElementById('taskInput');
    const addbutton = document.getElementById('addbutton');

    const listItem = document.createElement('li');

    const taskSpan = document.createElement('div');
    taskSpan.textContent = task.text;
    if (task.completed) taskSpan.classList.add("completed");

    // Done button
    const completeButton = document.createElement('button');
    completeButton.innerHTML = 'Done';
    completeButton.onclick = () => {
        taskSpan.classList.toggle('completed');
        updateLocalStorage();
    };

    // Edit button
    const editButton = document.createElement('button');
    editButton.textContent = 'Edit';
    editButton.classList.add('edit-btn');
    editButton.onclick = () => {
        taskInput.value = taskSpan.textContent;
        taskInput.focus();
        addbutton.textContent = "Update";

        addbutton.onclick = () => {
            const newText = taskInput.value.trim();
            if (newText === '') {
                alert("Task cannot be empty");
                return;
            }
            taskSpan.textContent = newText;

            updateLocalStorage(); 
            taskInput.value = "";
            addbutton.textContent = "Add Task";
            addbutton.onclick = addTask;
        };
    };

    // Remove button
    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remove';
    removeButton.className = 'remove-btn';
    removeButton.onclick = () => {
        listItem.remove();
        updateLocalStorage();
    };

    listItem.appendChild(taskSpan);
    listItem.appendChild(editButton);
    listItem.appendChild(completeButton);
    listItem.appendChild(removeButton);

    taskList.appendChild(listItem);
}

function updateLocalStorage() {
    let updatedTasks = [];
    const allTasks = document.querySelectorAll("#taskList li");

    allTasks.forEach(li => {
        updatedTasks.push({
            text: li.querySelector("div").textContent,
            completed: li.querySelector("div").classList.contains("completed")
        });
    });

    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
}
