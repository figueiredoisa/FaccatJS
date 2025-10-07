let conta = prompt("Digite o número da sua conta bancária:");
let saldo = Number(prompt("Digite o valor atual do seu saldo:"));
let debito = Number(prompt("Digite o valor do seu débito:"));
let credito = Number(prompt("Digite o valor do seu crédito:"));

let saldo_atual = saldo - debito + credito;

alert("Seu saldo atual é: R$ " + saldo_atual.toFixed(2));

if (saldo_atual >= 0) {
    alert("Seu saldo é positivo");
} else {
    alert("Seu saldo é negativo");
}
