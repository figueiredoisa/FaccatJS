// Solicita os dados do usuário
let salario_fixo = Number(prompt("Informe o valor do seu salário fixo:"));
let comissao_fixa = Number(prompt("Informe o valor da sua comissão fixa por carro:"));
let carros_vendidos = Number(prompt("Informe a quantidade total de carros vendidos no mês:"));
let total_vendas = Number(prompt("Informe o valor total das vendas:"));

// Calcula o salário final
let salario_final = salario_fixo + (comissao_fixa * carros_vendidos) + (total_vendas * 5 / 100);

// Exibe o resultado
alert("O salário final do vendedor é: R$ " + salario_final.toFixed(2));
