let votos_brancos = Number(prompt("Digite a quantidade total de votos BRANCOS:"));
let votos_nulos = Number(prompt("Digite a quantidade total de votos NULOS:"));
let votos_validos = Number(prompt("Digite a quantidade total de votos VÁLIDOS:"));

// cálculo do total
let total_votos = votos_brancos + votos_nulos + votos_validos;

// cálculo dos percentuais
let percentual_brancos = (votos_brancos * 100) / total_votos;
let percentual_nulos = (votos_nulos * 100) / total_votos;
let percentual_validos = (votos_validos * 100) / total_votos;

// exibição dos resultados
alert("A quantidade total de eleitores é de " + total_votos);
alert("O percentual de votos BRANCOS é de " + percentual_brancos.toFixed(2) + "%");
alert("O percentual de votos NULOS é de " + percentual_nulos.toFixed(2) + "%");
alert("O percentual de votos VÁLIDOS é de " + percentual_validos.toFixed(2) + "%");
