const form = document.getElementById("task-form");
const titleInput = document.getElementById("task-title");
const descInput = document.getElementById("task-desc");
const list = document.getElementById("task-list");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const title = titleInput.value.trim();
    const desc = descInput.value.trim();

    if (title === "") return;

    const li = document.createElement("li");

    const content = document.createElement("div");
    content.innerHTML = `<strong>${title}</strong><p>${desc}</p>`;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "Completar";
    completeBtn.addEventListener("click", function () {
        li.classList.toggle("completed");
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Eliminar";
    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    actions.appendChild(completeBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(content);
    li.appendChild(actions);
    list.appendChild(li);

    titleInput.value = "";
    descInput.value = "";
});
