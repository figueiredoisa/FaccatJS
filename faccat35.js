let nota1 = Number(prompt("Digite o valor da 1° nota:"));
let nota2 = Number(prompt("Digite o valor da 2° nota:"));
let nota3 = Number(prompt("Digite o valor da 3° nota:"));
let mediaExercicios = Number(prompt("Digite o valor da média dos exercícios:"));

let mediaAproveitamento = (nota1 + (nota2 * 2) + (nota3 * 3) + mediaExercicios) / 7;

let conceito;

if (mediaAproveitamento >= 9) {
    conceito = "A";
} else if (mediaAproveitamento >= 7.5 && mediaAproveitamento < 9) {
    conceito = "B";
} else if (mediaAproveitamento >= 6 && mediaAproveitamento < 7.5) {
    conceito = "C";
} else {
    conceito = "D";
}

alert("A média de aproveitamento foi de " + mediaAproveitamento.toFixed(2) + " e o conceito atribuído foi " + conceito);
