let quantLitros = Number(prompt("Digite quantos litros de combustível:"));
let tipoCombustivel = prompt("Digite o tipo de combustível (A = Álcool, G = Gasolina):");

let precoLitro, percentual;

if (tipoCombustivel === "A" || tipoCombustivel === "a") {
    precoLitro = 2.90;
    if (quantLitros <= 20) {
        percentual = 0.03;
    } else {
        percentual = 0.05;
    }
} else if (tipoCombustivel === "G" || tipoCombustivel === "g") {
    precoLitro = 3.30;
    if (quantLitros <= 20) {
        percentual = 0.04;
    } else {
        percentual = 0.06;
    }
} else {
    alert("Tipo de combustível inválido!");
}

if (precoLitro && percentual) {
    let valorTotal = quantLitros * precoLitro;
    let desconto = valorTotal * percentual;
    let valorFinal = valorTotal - desconto;

    alert("Você deve pagar: R$ " + valorFinal.toFixed(2));
}
