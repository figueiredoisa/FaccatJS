let quantMorango = Number(prompt("Digite quantos Kg de morango:"));
let quantMaca = Number(prompt("Digite quantos Kg de maça:"));

let valorMorango, valorMaca;

if (quantMorango <= 5) {
    valorMorango = 2.50;
} else {
    valorMorango = 2.20;
}

if (quantMaca <= 5) {
    valorMaca = 1.80;
} else {
    valorMaca = 1.50;
}

let subTotalFrutas = (quantMorango * valorMorango) + (quantMaca * valorMaca);
let totalKg = quantMorango + quantMaca;

if (subTotalFrutas > 25 || totalKg > 8) {
    subTotalFrutas = subTotalFrutas - (subTotalFrutas * 0.10);
}

alert("O total a ser pago é R$ " + subTotalFrutas.toFixed(2));
