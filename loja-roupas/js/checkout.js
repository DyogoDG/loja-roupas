function confirmarPedido() {
  let nome = document.getElementById("nome");
  let endereco = document.getElementById("endereco");
  let pagamento = document.getElementById("pagamento");
  let erroPagamento = document.getElementById("erro-pagamento");
  erroPagamento.textContent = "";

  // remover erros antigos
  nome.classList.remove("erro");
  endereco.classList.remove("erro");
  pagamento.classList.remove("erro");

  let erro = false;

  if (!nome.value) {
    nome.classList.add("erro");
     erroPagamento.textContent = "Preencha com nome completo";
    erro = true;
  }

  if (!endereco.value) {
    endereco.classList.add("erro");
    erroPagamento.textContent = "Preencha com endereço valido";
    erro = true;
  }

  if (!pagamento.value) {
    pagamento.classList.add("erro");
    erroPagamento.textContent = "Selecione uma forma de pagamento";
    erro = true;
  }

  if (erro) {
    mostrarMensagem("Preencha os campos obrigatórios!");
    return;
  }

  let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];

  let novoPedido = {
    cliente: nome.value,
    endereco: endereco.value,
    pagamento: pagamento.value,
    itens: carrinho,
    data: new Date().toLocaleString(),
  };

  pedidos.push(novoPedido);

  localStorage.setItem("pedidos", JSON.stringify(pedidos));
  localStorage.setItem("enderecoUsuario", endereco.value);
  localStorage.removeItem("carrinho");

  mostrarMensagem("Pedido realizado com sucesso!");

  setTimeout(() => {
    window.location.href = "pedidos.html";
  }, 1500);
}

function carregarResumo() {
  let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  let resumo = document.getElementById("resumo");

  let total = 0;
  let html = "<h3>Resumo do Pedido</h3>";

  carrinho.forEach((item) => {
    let subtotal = item.preco * item.quantidade;
    total += subtotal;

    html += `
            <p>${item.nome} (x${item.quantidade}) - R$ ${subtotal.toFixed(2)}</p>
        `;
  });

  html += `<strong>Total: R$ ${total.toFixed(2)}</strong>`;

  resumo.innerHTML = html;
}

carregarResumo();

function preencherDados() {
  let nomeSalvo = localStorage.getItem("nomeUsuario");

  if (nomeSalvo) {
    document.getElementById("nome").value = nomeSalvo;
  }
  let enderecoSalvo = localStorage.getItem("enderecoUsuario");

  if (enderecoSalvo) {
    document.getElementById("endereco").value = enderecoSalvo;
  }
}

preencherDados();
