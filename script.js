// Funções de inicialização: busca dados existentes ou cria arrays vazios
let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
let produtos = JSON.parse(localStorage.getItem('produtos')) || [];
let pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];

// Função para Inserir Usuário
function inserirUsuario() {
    const nome = document.getElementById('userName').value;
    if (!nome) return alert("Digite um nome!");

    const novoUser = { id: usuarios.length + 1, nome: nome };
    usuarios.push(novoUser);
    salvarEAtualizar();
    document.getElementById('userName').value = "";
}

// Função para Inserir Produto
function inserirProduto() {
    const nome = document.getElementById('prodName').value;
    const preco = document.getElementById('prodPrice').value;
    if (!nome || !preco) return alert("Preencha o produto e preço!");

    const novoProd = { id: produtos.length + 1, nome: nome, preco: preco };
    produtos.push(novoProd);
    salvarEAtualizar();
    document.getElementById('prodName').value = "";
    document.getElementById('prodPrice').value = "";
}

// Função para Inserir Pedido (Relacionando IDs)
function inserirPedido() {
    const userId = document.getElementById('orderUserId').value;
    const prodId = document.getElementById('orderProdId').value;

    if (!userId || !prodId) return alert("Preencha os IDs!");

    const novoPedido = { id: pedidos.length + 1, userId: userId, prodId: prodId };
    pedidos.push(novoPedido);
    salvarEAtualizar();
}

// Salva no LocalStorage e renderiza na tela
function salvarEAtualizar() {
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    localStorage.setItem('produtos', JSON.stringify(produtos));
    localStorage.setItem('pedidos', JSON.stringify(pedidos));
    renderizarTabelas();
}

function renderizarTabelas() {
    renderizarUmaTabela('tableUsers', usuarios, ['id', 'nome']);
    renderizarUmaTabela('tableProducts', produtos, ['id', 'nome', 'preco']);
    renderizarUmaTabela('tableOrders', pedidos, ['id', 'userId', 'prodId']);
}

function renderizarUmaTabela(idTabela, dados, campos) {
    const tbody = document.querySelector(`#${idTabela} tbody`);
    tbody.innerHTML = "";
    dados.forEach(item => {
        let linha = "<tr>";
        campos.forEach(campo => linha += `<td>${item[campo]}</td>`);
        linha += "</tr>";
        tbody.innerHTML += linha;
    });
}

// Carregar ao abrir a página
renderizarTabelas();