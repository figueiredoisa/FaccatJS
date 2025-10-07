let nomeTime1 = prompt("Digite o nome do 1° time:");
let quantGols1 = Number(prompt("Digite a quantidade de gols que o " + nomeTime1 + " fez:"));

let nomeTime2 = prompt("Digite o nome do 2° time:");
let quantGols2 = Number(prompt("Digite a quantidade de gols que o " + nomeTime2 + " fez:"));

if (quantGols1 > quantGols2) {
    alert("O time vencedor foi: " + nomeTime1);
} else if (quantGols1 === quantGols2) {
    alert("O resultado do jogo foi EMPATE");
} else {
    alert("O time vencedor foi: " + nomeTime2);
}
