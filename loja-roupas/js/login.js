function fazerLogin() {
  let usuario = document.getElementById("usuario").value;
  let senha = document.getElementById("senha").value;

  if (usuario === "admin" && senha === "123") {
    localStorage.setItem("usuarioLogado", usuario);
    localStorage.setItem("nomeUsuario", usuario);
    mostrarMensagem("Login realizado com sucesso!");
    window.location.href = "index.html";
  } else {
    mostrarMensagem("Usuário ou senha incorretos!");
  }
}

function verificarLogin() {
  let usuario = localStorage.getItem("usuarioLogado");

  if (usuario) {
    let header = document.querySelector("header");

    if (!header) return;

    let info = document.createElement("p");
    info.textContent = "Logado como: " + usuario;

    let botao = document.createElement("button");
    botao.textContent = "Sair";
    botao.onclick = logout;

    header.appendChild(info);
    header.appendChild(botao);
  }
}

function logout() {
  localStorage.removeItem("usuarioLogado");
  mostrarMensagem("Você saiu!");

  setTimeout(() => {
    window.location.reload();
  }, 1500);
}
