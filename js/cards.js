const produtosCards = document.getElementById("produtosCards");
const produtosLocal = JSON.parse(localStorage.getItem("produtos")) || [];

//limpa e carrega os cards
function carregarProdutos(array) {
    produtosCards.innerHTML = "";

    array.forEach(produto => {
        const card = `
        <div class="col-md-4">
            <div class="card shadow-sm h-100">
                <div class="card-body">
                    <h5 class="card-title">${produto.item}</h5>
                    <h6 class="card-title">${produto.categoria}</h6>
                    <p class="card-text">${produto.descricao}</p>
                    <span clas="badge bg-primary"> ${produto.tipo}</span>
                    <span class="badge bg-primary">R$ ${produto.preco}</span>
                </div>
            </div>
        </div>
    `;

        produtosCards.innerHTML += card;
    });
}

//carregamento inicial
carregarProdutos(produtosLocal);
console.log(produtosLocal)
//carregamento por categoria
document.querySelectorAll("[btn-categoria]").forEach(botao => {

    botao.addEventListener("click", () => {
        const categoriaBtn = botao.getAttribute("btn-categoria").toLowerCase();

        if (categoriaBtn === "todos") {
            carregarProdutos(produtosLocal);
            return;
        }

        const filtrados = produtosLocal.filter(p => p.categoria.toLowerCase() === categoriaBtn);
        console.log(filtrados)
        carregarProdutos(filtrados);
    })
})
