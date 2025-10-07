// Solicita a quantidade de maçãs
let quantMacas = Number(prompt("Digite a quantidade de maçãs:"));

// Calcula o total da compra
let totalCompra;
if (quantMacas < 12) {
    totalCompra = quantMacas * 1.30;
} else {
    totalCompra = quantMacas * 1.00;
}

// Exibe o resultado
alert("O total da sua compra foi de R$ " + totalCompra.toFixed(2));
