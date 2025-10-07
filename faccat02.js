let idade_anos = Number(prompt("Informe a sua idade em anos:"));
let idade_meses = Number(prompt("Informe a sua idade em meses:"));
let idade_dias = Number(prompt("Informe a sua idade em dias:"));

let soma = (idade_anos * 365) + (idade_meses * 30) + idade_dias;

alert("O resultado da idade em dias é " + soma);
