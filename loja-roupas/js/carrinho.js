let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

function adicionarCarrinho(nome, preco) {
  let produtoExistente = carrinho.find((p) => p.nome === nome);

  if (produtoExistente) {
    produtoExistente.quantidade++;
  } else {
    carrinho.push({ nome, preco, quantidade: 1 });
  }

  salvarCarrinho();
  atualizarCarrinho();
}

function removerItem(index) {
  carrinho.splice(index, 1);
  salvarCarrinho();
  atualizarCarrinho();
}

function atualizarCarrinho() {
  let lista = document.getElementById("lista-carrinho");
  let total = document.getElementById("total");

  if (!lista || !total) return;

  lista.innerHTML = "";
  let soma = 0;

  carrinho.forEach((produto, index) => {
    let item = document.createElement("li");

    item.innerHTML = `
            ${produto.nome} (x${produto.quantidade}) - R$ ${(produto.preco * produto.quantidade).toFixed(2)}
            <button onclick="diminuirQuantidade(${index})">-</button>
            <button onclick="aumentarQuantidade(${index})">+</button>
        `;

    lista.appendChild(item);
    soma += produto.preco * produto.quantidade;
  });

  total.textContent = "Total: R$ " + soma.toFixed(2);
}

function salvarCarrinho() {
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
}

function finalizarCompra() {
    if (carrinho.length === 0) {
        mostrarMensagem("Seu carrinho está vazio!");
        return;
    }

    let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];

    let novoPedido = {
        itens: carrinho,
        data: new Date().toLocaleString()
    };

    pedidos.push(novoPedido);

    localStorage.setItem("pedidos", JSON.stringify(pedidos));

    mostrarMensagem("Compra realizada com sucesso!");

    carrinho = [];
    salvarCarrinho();
    atualizarCarrinho();
}

function aumentarQuantidade(index) {
    carrinho[index].quantidade++;
    salvarCarrinho();
    atualizarCarrinho();
}

function diminuirQuantidade(index) {
    if (carrinho[index].quantidade > 1) {
        carrinho[index].quantidade--;
    } else {
        carrinho.splice(index, 1);
    }

    salvarCarrinho();
    atualizarCarrinho();
}
