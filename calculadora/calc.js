const input = document.querySelector("#input");
const resultInput = document.querySelector("#result");
const main = document.querySelector("main");
const root = document.querySelector(":root");

const allowedKeys = [
    "7",
    "8",
    "9",
    "/",
    "4",
    "5",
    "6",
    "*",
    "1",
    "2",
    "3",
    "-",
    "0",
    ".",
    "+",
    "",
];

document.querySelectorAll(".charKey").forEach((charKeyBtn) => {
    charKeyBtn.addEventListener("click", (ev) => {
        const value = charKeyBtn.dataset.value;
        input.value += value;
    });
});

input.addEventListener("keydown", (ev) => {
    ev.preventDefault();

    if (allowedKeys.includes(ev.key)) {
        input.value += ev.key;
        return;
    }

    if (ev.key === "Backspace") {
        input.value = input.value.slice(0, -1);
        return;
    }

    if (ev.key === "Enter") {
        calculate();
    }
});

document.querySelector("#clear").addEventListener("click", () => {
    input.value = "";
    input.focus();
    return;
});

document.querySelector("#equal").addEventListener("click", calculate);

function calculate() {
    const result = eval(input.value);
    resultInput.value = result;
}

document.querySelector("#btnSwicthTheme").addEventListener("click", () => {
    const main = document.querySelector("main");
    const root = document.documentElement;

    const isDark = main.dataset.theme === "dark";

    if (isDark) {
        // Tema CLARO
        root.style.setProperty("--color-bg", "#f9f9f9");
        root.style.setProperty("--color-font", "#333333");
        root.style.setProperty("--color-border", "#dddddd");
        root.style.setProperty("--bg-button", "#ffffff");
        root.style.setProperty("--hover-button", "#f0f0f0");
        root.style.setProperty("--color-result", "#00b894");
        main.dataset.theme = "light"; // CORRIGIDO
    } else {
        // Tema ESCURO
        root.style.setProperty("--color-bg", "#1e1e1e");
        root.style.setProperty("--color-font", "#f5f5f5");
        root.style.setProperty("--color-border", "#444444");
        root.style.setProperty("--bg-button", "#2d2d2d");
        root.style.setProperty("--hover-button", "#3a3a3a");
        root.style.setProperty("--color-result", "#00ffcc");
        main.dataset.theme = "dark"; // CORRIGIDO
    }
});
