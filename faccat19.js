let salario = Number(prompt("Digite o valor do seu salário:"));
let valor_vendas = Number(prompt("Digite o valor das vendas:"));

let salario_final;

if (valor_vendas > 1500) {
    salario_final = salario + ((salario + valor_vendas) * 0.05);
} else {
    salario_final = salario + ((salario + valor_vendas) * 0.03);
}

alert("Seu salário total é: R$ " + salario_final.toFixed(2));
