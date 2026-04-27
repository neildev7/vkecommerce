document.addEventListener('DOMContentLoaded', () => {
    carregarProdutos();
});

async function carregarProdutos() {
    const vitrine = document.getElementById('vitrine-produtos');

    try {
        const response = await fetch('/api/produtos');
        const produtos = await response.json();

        if (produtos.length === 0) {
            vitrine.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; padding: 20px;">Nenhum produto cadastrado no momento.</p>';
            return;
        }

        vitrine.innerHTML = ''; 

        produtos.forEach(produto => {
            const divProduto = document.createElement('div');
            divProduto.classList.add('produto-card');
            
            const imgUrl = produto.imagem || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=300&q=80';

            divProduto.innerHTML = `
                <div style="overflow: hidden;">
                    <img src="${imgUrl}" alt="${produto.nome}">
                </div>
                <div class="produto-info">
                    <h3>${produto.nome}</h3>
                    <p>R$ ${parseFloat(produto.preco).toFixed(2)}</p>
                    <button class="btn-add">Adicionar ao Carrinho</button>
                </div>
            `;
            
            // 🔹 JEITO CERTO E SEGURO DE ADICIONAR O EVENTO DO CLIQUE
            const btnAdd = divProduto.querySelector('.btn-add');
            btnAdd.addEventListener('click', () => {
                // Passamos a imagem tratada para garantir que não dê erro no carrinho
                produto.imagemFinal = imgUrl; 
                adicionarAoCarrinho(produto);
            });

            vitrine.appendChild(divProduto);
        });
    } catch (error) {
        console.error('Erro:', error);
        vitrine.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: red;">Erro ao carregar produtos.</p>';
    }
}

// 🔹 Lógica de Salvar e Mostrar Notificação Bonita
function adicionarAoCarrinho(produto) {
    let carrinho = JSON.parse(localStorage.getItem('vk_carrinho')) || [];
    
    // Adiciona o produto inteiro de forma segura
    carrinho.push(produto);
    localStorage.setItem('vk_carrinho', JSON.stringify(carrinho));
    
    mostrarToast(`${produto.nome} foi para o carrinho!`);
}

function mostrarToast(mensagem) {
    let toast = document.getElementById('toast-notificacao');
    
    // Se o HTML do toast ainda não existir, cria na hora
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast-notificacao';
        toast.className = 'toast-notificacao';
        document.body.appendChild(toast);
    }
    
    toast.textContent = "✓ " + mensagem;
    toast.classList.add('show');
    
    // Some sozinho depois de 3 segundos
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}