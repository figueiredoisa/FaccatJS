// Solicita os dois números
let numero1 = Number(prompt("ORDENAÇÃO DE NÚMEROS\nInforme o primeiro número:"));
let numero2 = Number(prompt("Informe o segundo número:"));

// Verifica a ordem e exibe os números em ordem crescente
if (numero1 < numero2) {
    alert("Ordem crescente: " + numero1 + " , " + numero2);
} else if (numero1 > numero2) {
    alert("Ordem crescente: " + numero2 + " , " + numero1);
} else {
    alert("Os dois números são iguais: " + numero1);
}
