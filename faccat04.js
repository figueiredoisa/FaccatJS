let salario = Number(prompt("Informe o valor total do seu salário:"));
let porcentagem = Number(prompt("Informe a porcentagem do reajuste (%):"));

let reajuste = (salario * porcentagem / 100) + salario;

alert("O valor total do salário reajustado é: R$ " + reajuste.toFixed(2));
