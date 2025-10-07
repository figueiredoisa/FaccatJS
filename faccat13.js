// Solicita o ano atual e o ano de nascimento
let ano = Number(prompt("CONFIRMAÇÃO: PODE OU NÃO VOTAR\nDigite o ano atual:"));
let nascimento = Number(prompt("Digite o ano de nascimento:"));

// Calcula a idade
let idade = ano - nascimento;

// Verifica se pode votar
if (idade < 16) {
    alert("Você não tem idade suficiente para votar.");
} else {
    alert("Você pode votar!");
}
