let numero1 = Number(prompt("Digite o 1° número:"));
let numero2 = Number(prompt("Digite o 2° número:"));
let numero3 = Number(prompt("Digite o 3° número:"));

let numeroMaior;

if (numero1 > numero2 && numero1 > numero3) {
    numeroMaior = numero1;
} else if (numero2 > numero3) {
    numeroMaior = numero2;
} else {
    numeroMaior = numero3;
}

alert("O maior número foi: " + numeroMaior);
