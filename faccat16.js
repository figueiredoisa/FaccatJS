let hora_inicial = Number(prompt("CALCULAR A DURAÇÃO DE UM JOGO DE XADREZ\nDigite o horário que iniciou o jogo):"));
let hora_encerramento = Number(prompt("Digite o horário que encerrou o jogo (em horas):"));

let hora_jogo = hora_encerramento - hora_inicial;

if (hora_jogo < 0) {
    hora_jogo += 24;
}

alert("A duração do jogo foi: " + hora_jogo + " hora(s)");
