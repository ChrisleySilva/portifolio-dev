const products = [
    {
        nome: "PC Gamer",
        processador: "AMD Ryzen",
        placaDeVideo: "Nvidia",
        // price: 3500,
    },
];

const [{ nome: nomePc }] = products;
console.log(nomePc);

const [{ processador, price = 4000 }] = products;
console.log(processador);
console.log(price);

const aluno = {
    nome: "Ana",
    endereco: {
        cidade: "Salvador",
        rua: "Av. Central",
    },
};

const {
    endereco: { cidade, rua },
} = aluno;
console.log(cidade);
console.log(rua);

const matrícula = {
    nome: "Caio Icaro",
    id: Math.floor(Math.random() * 100),
    pais: {
        mae: "Anne Ellen",
        pai: "Chrisley",
    },
};

const {
    pais: { mae, pai },
} = matrícula;
const { id } = matrícula;
console.log(mae);
console.log(pai);
console.log(id);

const frase = "Olá Mundo";
console.log(...frase);

const newMatricula = { ...matrícula };
console.log(newMatricula);

const nomes = [
    "Ana",
    "Carlos",
    "Beatriz",
    "Lucas",
    "Juliana",
    "Marcos",
    "Fernanda",
    "Pedro",
    "Camila",
    "Rafael",
];

const nomeNew = [...nomes];
nomeNew.push("Chrisley");
console.log({ nomes, nomeNew });

const names = {
    nome1: "Ana",
    nome2: "Carlos",
    nome3: "Beatriz",
    nome4: "Lucas",
    nome5: "Juliana",
    nome6: "Marcos",
    nome7: "Fernanda",
    nome8: "Pedro",
    nome9: "Camila",
    nome10: "Rafael",
};

const nameNew = { ...names };
nameNew.nome11 = "Caio Icaro";
console.log({ names, nameNew });
