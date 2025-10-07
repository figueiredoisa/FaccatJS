let numero1 = Number(prompt("Digite o 1° número:"));
let numero2 = Number(prompt("Digite o 2° número:"));
let numero3 = Number(prompt("Digite o 3° número:"));

let soma = numero1 + numero2 + numero3;

let numeroMenor;

if (numero1 < numero2 && numero1 < numero3) {
    numeroMenor = numero1;
} else if (numero2 < numero1 && numero2 < numero3) {
    numeroMenor = numero2;
} else {
    numeroMenor = numero3;
}

let resultado = soma - numeroMenor;

alert("A soma dos dois maiores valores é: " + resultado);
