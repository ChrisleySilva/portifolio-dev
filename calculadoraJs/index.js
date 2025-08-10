// Referenciando elementos (HTML)
const main = document.querySelector("main");
const input = document.getElementById("input");
const root = document.querySelector(":root");
const inputResult = document.getElementById("result");

// Array de caracteres permitidos na calculadora
const allowedKey = [
    "(",
    ")",
    "/",
    "*",
    "-",
    "+",
    "9",
    "8",
    "7",
    "6",
    "5",
    "4",
    "3",
    "2",
    "1",
    "0",
    ".",
    "%",
    " ",
];

// Evento para liberar as teclas ao serem clicadas
document.querySelectorAll(".charKey").forEach((charKeyBtn) => {
    charKeyBtn.addEventListener("click", () => {
        const value = charKeyBtn.dataset.value;
        input.value += value;
    });
});

// Evento para apagar o que foi digitado
document.getElementById("clear").addEventListener("click", () => {
    input.value = "";
    input.focus();
});

// Evento para quando pressionado a tecla permitir apenas caracteres válidos que estão dentro do array criado [allowedLKey]
input.addEventListener("keydown", (ev) => {
    ev.preventDefault();

    // Inclui apenas teclas permitidas
    if (allowedKey.includes(ev.key)) {
        input.value += ev.key;
        return;
    }

    // Apagar caracteres pressionando a tecla 'Backspace'
    if (ev.key === "Backspace") {
        input.value = input.value.slice(0, -1);
        return;
    }
    // Calcular os resultado ao clicar Enter
    if (ev.key === "Enter") {
        calculate();
    }
});

// Referenciando o botão de igual para quando for clicado executar a função (calculate)
document.getElementById("equal").addEventListener("click", calculate);

// Função para efetuar os cálculos
function calculate() {
    inputResult.value = "ERROR";
    inputResult.classList.add("error");
    const result = eval(input.value);
    inputResult.value = result;
    inputResult.classList.remove("error");
}

// Referenciando o botão de copiar
document.getElementById("copyToClipboard").addEventListener("click", () => {
    const button = ev.currentTarget;
    if (button.innerText === "Copy") {
        button.innerText = "Copied";
        button.classList.add("success");
        navigator.clipboard.writeText(inputResult.value);
    } else {
        button.innerText = "Copy";
        button.classList.remove("success");
    }
});

// Evento para trocar o tema da calculadora
document.getElementById("themeSwitcher").addEventListener("click", () => {
    if (main.dataset.theme === "dark") {
        root.style.setProperty("--bg-color", "#f1f5f9");
        root.style.setProperty("--border-color", "#aaa");
        root.style.setProperty("--font-color", "#212529");
        root.style.setProperty("--primary-color", "#26834a");
        main.dataset.theme = "light";
    } else {
        root.style.setProperty("--bg-color", "#212529");
        root.style.setProperty("--border-color", "#666");
        root.style.setProperty("--font-color", "#f1f5f9");
        root.style.setProperty("--primary-color", "#4dff91");
        main.dataset.theme = "dark";
    }
});
