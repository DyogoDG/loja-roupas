let produtoSelecionado = JSON.parse(localStorage.getItem("produtoSelecionado"));

if (produtoSelecionado) {
    document.getElementById("img-produto").src = produtoSelecionado.img;
    document.getElementById("nome-produto").textContent = produtoSelecionado.nome;
    document.getElementById("preco-produto").textContent = "R$ " + produtoSelecionado.preco.toFixed(2);
}

function adicionarAoCarrinho() {
    adicionarCarrinho(produtoSelecionado.nome, produtoSelecionado.preco);
    mostrarMensagem("Produto adicionado!");
}