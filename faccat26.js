let lado1 = Number(prompt("Digite o valor do 1° lado:"));
let lado2 = Number(prompt("Digite o valor do 2° lado:"));
let lado3 = Number(prompt("Digite o valor do 3° lado:"));

if (lado1 < lado2 + lado3 && lado2 < lado3 + lado1 && lado3 < lado1 + lado2) {
    alert("Forma o triângulo");
} else {
    alert("Não forma o triângulo");
}
