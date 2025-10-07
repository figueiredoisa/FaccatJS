const anoAtual = 2025;

let codigoFuncionario = prompt("Digite seu código de funcionário:");
let anoNascimentoFuncionario = Number(prompt("Digite o ano de nascimento:"));
let anoIngressoNaEmpresa = Number(prompt("Digite o ano de seu ingresso na empresa:"));

let idade = anoAtual - anoNascimentoFuncionario;
let tempoServico = anoAtual - anoIngressoNaEmpresa;

if (idade < 0 || tempoServico < 0) {
    alert("Erro: ano de nascimento ou ano de ingresso inválido.");
} else {
    let regra1 = idade >= 65;                     // 65 anos ou mais
    let regra2 = tempoServico >= 30;             // 30 anos de serviço ou mais
    let regra3 = idade >= 60 && tempoServico >= 25; // 60 anos E 25 anos de serviço

    alert("Idade: " + idade + "  Tempo de serviço: " + tempoServico);

    if (regra1 || regra2 || regra3) {
        alert("Requerer aposentadoria");
    } else {
        alert("Não requerer aposentadoria");
    }
}
