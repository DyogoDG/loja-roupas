verificarLogin();
atualizarCarrinho();

function protegerPagina() {
    let usuario = localStorage.getItem("usuarioLogado");

    if (!usuario) {
        mostrarMensagem("Você precisa estar logado!");

        setTimeout(() => {
            window.location.href = "login.html";
        }, 1500);
    }
}

function abrirProduto(nome, preco, img) {
    let produto = {
        nome: nome,
        preco: preco,
        img: img
    };

    localStorage.setItem("produtoSelecionado", JSON.stringify(produto));

    window.location.href = "produto.html";
}

function filtrar(categoria) {
    let produtos = document.querySelectorAll(".produto");

    produtos.forEach(produto => {
        let cat = produto.getAttribute("data-categoria");

        if (categoria === "todos" || cat === categoria) {
            produto.style.display = "block";
        } else {
            produto.style.display = "none";
        }
    });
}

function buscarProduto() {
    let input = document.getElementById("busca").value.toLowerCase();
    let produtos = document.querySelectorAll(".produto");

    produtos.forEach(produto => {
        let nome = produto.querySelector("h3").textContent.toLowerCase();

        if (nome.includes(input)) {
            produto.style.display = "block";
        } else {
            produto.style.display = "none";
        }
    });
}

function irParaCheckout() {
    window.location.href = "checkout.html";
}