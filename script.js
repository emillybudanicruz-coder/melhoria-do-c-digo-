function verificarCodigo() {
    const codigo = document.getElementById("codigo").value;
    const mensagem = document.getElementById("mensagem");

    const codigoCorreto = "1234";

    if (codigo === codigoCorreto) {
        mensagem.textContent = "✅ Acesso autorizado!";
        mensagem.style.color = "#00ff66";
    } else {
        mensagem.textContent = "❌ Código incorreto!";
        mensagem.style.color = "#ff4444";
    }
}
