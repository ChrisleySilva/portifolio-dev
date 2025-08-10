// const formLogin = document.getElementById("formLogin");
// formLogin.addEventListener("submit", () => {
//     const inUser = document.querySelector("#inUser").value;
//     const inEmail = document.querySelector("#inEmail").value;
//     const inPassword = document.querySelector("#inPassword").value;

//     const infLogin = (document.getElementById("infLogin").innerText =
//         "Nome: " + inUser + "\nEmail: " + inEmail + "\nSenha: " + inPassword);

//     const btnReset = document.createElement("button");
//     btnReset.type = "button";
//     btnReset.innerText = "Limpar Formulário";
//     btnReset.addEventListener("click", () => {
//         formLogin.reset();
//     });

//     formLogin.append(btnReset);

//     // document.getElementById("inUser").value = "";
//     // document.getElementById("inEmail").value = "";
//     // document.getElementById("inPassword").value = "";
// });

// const btnSwitchBack = document.querySelector("#btnSwitchBack");
// btnSwitchBack.addEventListener("click", () => {
//     const element =
//         document.querySelector(".container") ||
//         document.querySelector(".otherBackground");

//     if (element) {
//         element.classList.toggle("container");
//         element.classList.toggle("otherBackground");
//     }
// });

// const btnSwitchFont = document.querySelector("#btnSwitchFont");
// btnSwitchFont.addEventListener("click", () => {
//     const fontSwitch =
//         document.querySelector(".container") ||
//         document.querySelector(".switchFont");

//     if (fontSwitch) {
//         fontSwitch.classList.toggle("container");
//         fontSwitch.classList.toggle("switchFont");
//     }
// });

const password = document.querySelector("#inPassword");
const input = password.getAttribute("id");
console.log(input);
