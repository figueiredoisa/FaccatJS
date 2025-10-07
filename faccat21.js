let qtd_atual = Number(prompt("Digite a quantidade atual no estoque:"));
let qtd_maxima = Number(prompt("Digite a quantidade máxima do produto em estoque:"));
let qtd_min = Number(prompt("Digite a quantidade mínima do produto em estoque:"));

let media = (qtd_atual + qtd_min) / 2;

if (qtd_atual >= media) {
    alert("Não efetuar compra");
} else {
    alert("Efetuar compra");
}
