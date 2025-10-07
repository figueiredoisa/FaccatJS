let hora_trabalhada = Number(prompt("ALGORITMO PARA CALCULAR A HORA EXTRA DE UM FUNCIONARIO\nDigite a quantidade de horas trabalhadas no mês:"));
let valor_hora = Number(prompt("Qual é o valor da sua hora?"));

let salario_final;

if (hora_trabalhada <= 160) {
    salario_final = valor_hora * hora_trabalhada;
} else {
    salario_final = (valor_hora * hora_trabalhada * 0.5) + (hora_trabalhada * valor_hora);
}

alert("O salário total do mês é: R$ " + salario_final.toFixed(2));
