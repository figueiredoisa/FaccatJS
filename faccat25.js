let numero1 = Number(prompt("Digite o 1° número:"));
let numero2 = Number(prompt("Digite o 2° número:"));
let numero3 = Number(prompt("Digite o 3° número:"));

let numeroMenor, numeroMeio, numeroMaior;

if (numero1 < numero2 && numero1 < numero3) {
    numeroMenor = numero1;
    if (numero2 < numero3) {
        numeroMeio = numero2;
        numeroMaior = numero3;
    } else {
        numeroMeio = numero3;
        numeroMaior = numero2;
    }
} else if (numero2 < numero1 && numero2 < numero3) {
    numeroMenor = numero2;
    if (numero1 < numero3) {
        numeroMeio = numero1;
        numeroMaior = numero3;
    } else {
        numeroMeio = numero3;
        numeroMaior = numero1;
    }
} else {
    numeroMenor = numero3;
    if (numero1 < numero2) {
        numeroMeio = numero1;
        numeroMaior = numero2;
    } else {
        numeroMeio = numero2;
        numeroMaior = numero1;
    }
}

alert("Ordem Crescente: " + numeroMenor + " , " + numeroMeio + " , " + numeroMaior);
