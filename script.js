let buttonAdd = document.getElementById("buttonAdd");
let buttonErase = document.getElementById("eraseTasks");
let show = document.getElementById("showTask");

buttonAdd.addEventListener('click', addTask)

function addTask() {
    let inputName = document.getElementById("taskName").value;
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    if (inputName == "") {
        show.innerHTML = `<p>Introduce valores válidos</p>`
    } else {
    tasks.push(inputName);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
    }
}

function renderTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    show.innerHTML = "";


    tasks.forEach((task, index) => {
        show.innerHTML += `<p>${task} <button onclick="eraseTask(${index})"><i class="fa-solid fa-xmark"></i></button></p>`;
    });

}

function eraseTask(index) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

renderTasks();