function mostrarMensagem(texto) {
    let msg = document.getElementById("mensagem");

    msg.textContent = texto;
    msg.classList.add("ativa");

    setTimeout(() => {
        msg.classList.remove("ativa");
    }, 2000);
}