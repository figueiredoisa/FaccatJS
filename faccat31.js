let idadeHomem1 = Number(prompt("Digite a idade do 1° homem:"));
let idadeHomem2 = Number(prompt("Digite a idade do 2° homem:"));
let idadeMulher1 = Number(prompt("Digite a idade da 1° mulher:"));
let idadeMulher2 = Number(prompt("Digite a idade da 2° mulher:"));

let homemMaisVelho, homemMaisNovo;
let mulherMaisVelha, mulherMaisNova;

if (idadeHomem1 > idadeHomem2) {
    homemMaisVelho = idadeHomem1;
    homemMaisNovo = idadeHomem2;
} else {
    homemMaisVelho = idadeHomem2;
    homemMaisNovo = idadeHomem1;
}

if (idadeMulher1 > idadeMulher2) {
    mulherMaisVelha = idadeMulher1;
    mulherMaisNova = idadeMulher2;
} else {
    mulherMaisVelha = idadeMulher2;
    mulherMaisNova = idadeMulher1;
}

let soma1 = homemMaisVelho + mulherMaisNova;
let soma2 = homemMaisNovo + mulherMaisVelha;

alert("A soma das idades do homem mais velho com a mulher mais nova foi de: " + soma1);
alert("A soma das idades do homem mais novo com a mulher mais velha foi de: " + soma2);
