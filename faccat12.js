// Solicita as notas do aluno
let nota1 = Number(prompt("MÉDIA DO ALUNO\nDigite a nota da primeira avaliação:"));
let nota2 = Number(prompt("Digite a nota da segunda avaliação:"));

// Calcula a média
let media = (nota1 + nota2) / 2;

// Verifica aprovação ou reprovação
let resultado = "Sua média é " + media.toFixed(2) + ". ";
if (media > 6) {
    resultado += "Você foi aprovado!";
} else {
    resultado += "Você foi reprovado.";
}

// Exibe o resultado
alert(resultado);
