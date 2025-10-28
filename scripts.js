    document.addEventListener("DOMContentLoaded", () => {
    const produtos = document.querySelectorAll(".produto");

    produtos.forEach(produto => {
        produto.addEventListener("click", () => {
        const nome = produto.querySelector("p").textContent;
        const imagem = produto.querySelector("img").src;

        abrirModal(nome, imagem);
        });
    });
    });

    function abrirModal(nome, imagem) {
    const modalHTML = `
        <div class="modal-overlay" id="modal">
        <div class="modal">
            <button class="fechar">&times;</button>
            <img src="${imagem}" alt="${nome}">
            <h2>${nome}</h2>
            <p>Descrição: Produto de alta qualidade, ideal para o seu estilo.</p>
            <p class="preco">R$ 149,90</p>
            <button class="comprar">Comprar agora</button>
        </div>
        </div>
    `;

    document.body.insertAdjacentHTML("beforeend", modalHTML);

    const modal = document.getElementById("modal");
    modal.querySelector(".fechar").addEventListener("click", () => modal.remove());
    modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.remove();
    });
    }
