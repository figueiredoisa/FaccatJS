const usuarioCorreto = "1234";
const senhaCorreta = "0000";

let usuario = prompt("Digite seu usuário:");

if (usuario === usuarioCorreto) {
    let senha = prompt("Digite sua senha:");
    if (senha === senhaCorreta) {
        alert("Acesso permitido");
    } else {
        alert("Senha incorreta");
    }
} else {
    alert("Usuário inválido");
}
