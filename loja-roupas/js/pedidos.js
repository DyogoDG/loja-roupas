let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];

let lista = document.getElementById("lista-pedidos");

if (lista) {
    pedidos.slice().reverse().forEach(pedido => {
        let div = document.createElement("div");
        div.classList.add("pedido");

        let total = 0;
        let itensHTML = "";

        pedido.itens.forEach(item => {
            total += item.preco * item.quantidade;

            itensHTML += `
                <p>${item.nome} (x${item.quantidade}) - R$ ${(item.preco * item.quantidade).toFixed(2)}</p>
            `;
        });

        div.innerHTML = `
            <h3>Pedido - ${pedido.data}</h3>
            ${itensHTML}
            <strong>Total: R$ ${total.toFixed(2)}</strong>
        `;

        lista.appendChild(div);
    });
}