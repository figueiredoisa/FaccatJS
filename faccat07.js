// Solicita o valor em Celsius
let celcius = Number(prompt("CONVERSÃO DE CELSIUS PARA FAHRENHEIT\nDigite o valor em graus Celsius:"));

// Calcula a conversão para Fahrenheit
let fahrenheit = (celcius * 9) / 5 + 32;

// Exibe o resultado
alert("O valor convertido para Fahrenheit é: " + fahrenheit.toFixed(2) + " °F");
