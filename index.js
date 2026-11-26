const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");

addBtn.onclick = function () {
    const text = input.value.trim();
    if (text === "") return;

    const li = document.createElement("li");
    li.innerHTML = `<span>${text}</span><button>Удалить</button>`;

    // отметить выполненной
    li.querySelector("span").onclick = function () {
        li.classList.toggle("done");
    };

    // удалить
    li.querySelector("button").onclick = function () {
        li.remove();
    };

    list.appendChild(li);
    input.value = "";
};