let lado1 = Number(prompt("Digite o valor do 1° lado:"));
let lado2 = Number(prompt("Digite o valor do 2° lado:"));
let lado3 = Number(prompt("Digite o valor do 3° lado:"));

let mens;

if ((lado1 < lado2 + lado3) && (lado2 < lado1 + lado3) && (lado3 < lado1 + lado2)) {
    if (lado1 === lado2 && lado2 === lado3) {
        mens = "Triângulo Equilátero";
    } else if (lado1 === lado2 || lado2 === lado3 || lado1 === lado3) {
        mens = "Triângulo Isósceles";
    } else {
        mens = "Triângulo Escaleno";
    }
} else {
    mens = "Não possível formar um triângulo";
}

alert(mens);
