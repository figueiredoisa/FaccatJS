// Solicita os dois números
let numero1 = Number(prompt("IDENTIFICAR SE OS VALORES INFORMADOS SÃO MAIOR OU MENOR\nInforme o primeiro número:"));
let numero2 = Number(prompt("Informe o segundo número:"));

// Compara os números
if (numero1 < numero2) {
    alert("O NÚMERO 1 é menor que o NÚMERO 2");
} else if (numero1 > numero2) {
    alert("O NÚMERO 1 é maior que o NÚMERO 2");
} else {
    alert("Os dois números são iguais");
}
