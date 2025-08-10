const btnAddTask = document.querySelector("#btnAddTask");
btnAddTask.addEventListener("click", () => {
    const inputTask = document.querySelector("#input").value;
    const listTask = document.querySelector("#listTask");

    const itemList = document.createElement("li");
    itemList.id = "itemList";
    itemList.innerText = inputTask;

    const btnRemoveTask = document.createElement("button");
    btnRemoveTask.type = "button";
    btnRemoveTask.innerText = "Remover";
    btnRemoveTask.classList.add("btn-remove");
    btnRemoveTask.addEventListener("click", () => {
        listTask.removeChild(itemList);
    });
    itemList.appendChild(btnRemoveTask);
    listTask.appendChild(itemList);

    document.querySelector("#input").value = "";
});

const btnSwitchTheme = document.querySelector("#btnSwitchTheme");

btnSwitchTheme.addEventListener("click", () => {
    const main = document.querySelector("main");
    const root = document.querySelector(":root");

    if (main.dataset.theme === "dark") {
        main.dataset.theme = "light";
        root.style.setProperty("--color-bg", "#f9f9f9");
        root.style.setProperty("--color-font", "#222222");
        root.style.setProperty("--color-border", "#dddddd");
        root.style.setProperty("--bg-button", "#ffffff");
        btnSwitchTheme.innerText = "Tema Escuro";
    } else {
        main.dataset.theme = "dark";
        root.style.setProperty("--color-bg", "#121212");
        root.style.setProperty("--color-font", "#f5f5f5");
        root.style.setProperty("--color-border", "#333333");
        root.style.setProperty("--bg-button", "#1e1e1e");
        btnSwitchTheme.innerText = "Tema Claro";
    }
});
