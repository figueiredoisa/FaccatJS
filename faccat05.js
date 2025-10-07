// Solicita o valor do carro de fábrica
let carro_fabrica = Number(prompt("Informe o valor do carro de fábrica:"));

// Calcula o valor final adicionando 28% e 45%
let percentual_distribuido = carro_fabrica + (carro_fabrica * 28 / 100) + (carro_fabrica * 45 / 100);

// Exibe o resultado
alert("O valor final para o consumidor é: R$ " + percentual_distribuido.toFixed(2));
