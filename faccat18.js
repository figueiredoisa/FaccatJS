let sexo = prompt("Escreva seu sexo abaixo (Masculino/Feminino):");
let altura = Number(prompt("Escreva sua altura abaixo (em metros (Ex: 1.70)):"));

let peso_ideal;

if (sexo.toLowerCase() === "masculino") {
    peso_ideal = (72.7 * altura) - 58;
} else {
    peso_ideal = (62.1 * altura) - 44.7;
}

alert("Seu peso ideal é: " + peso_ideal.toFixed(2) + " kg");
