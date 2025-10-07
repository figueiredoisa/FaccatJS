let nomeProduto = prompt("Digite o nome do produto:");
let quantProduto = Number(prompt("Digite a quantidade do produto:"));
let precoUnitario = Number(prompt("Digite o preço do produto:"));

let percentualDesconto;

if (quantProduto <= 5) {
    percentualDesconto = 2 / 100;
} else if (quantProduto <= 10) {
    percentualDesconto = 3 / 100;
} else {
    percentualDesconto = 5 / 100;
}

let subTotal = quantProduto * precoUnitario;
let totalCompra = subTotal - (subTotal * percentualDesconto);

alert("O total da compra foi de R$ " + totalCompra.toFixed(2));
