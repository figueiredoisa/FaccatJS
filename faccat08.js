// Solicita as notas do usuário
let nota_peso2 = Number(prompt("CÁLCULO DE MÉDIA\nInforme a nota de peso 2:"));
let nota_peso3 = Number(prompt("Informe a nota de peso 3:"));
let nota_peso5 = Number(prompt("Informe a nota de peso 5:"));

// Calcula a média ponderada
let media_final = (nota_peso2 * 2 + nota_peso3 * 3 + nota_peso5 * 5) / 10;

// Exibe o resultado
alert("O resultado da sua média final é: " + media_final.toFixed(2));
