document.addEventListener('DOMContentLoaded', () => {
    // 1. Tenta carregar o carrinho. Se vier corrompido, inicia vazio.
    let carrinho = [];
    try {
        carrinho = JSON.parse(localStorage.getItem('vk_carrinho')) || [];
    } catch (e) {
        console.error('Erro ao ler carrinho do localStorage, limpando dados...');
        localStorage.removeItem('vk_carrinho');
    }

    const listaItens = document.getElementById('lista-itens-carrinho');
    const subtotalEl = document.getElementById('subtotal');
    const totalGeralEl = document.getElementById('total-geral');
    const btnComprar = document.getElementById('btn-comprar');
    
    // 2. Verifica se o usuário está logado
    const usuarioString = localStorage.getItem('vk_usuario');
    const usuarioLogado = usuarioString ? JSON.parse(usuarioString) : null;

    const linkLogin = document.getElementById('link-login');
    if (usuarioLogado && linkLogin) {
        linkLogin.textContent = 'Sair da Conta';
        linkLogin.href = '#';
        linkLogin.addEventListener('click', () => {
            localStorage.removeItem('vk_token');
            localStorage.removeItem('vk_usuario');
            window.location.reload();
        });
    }

    // 3. Renderiza os itens
    if (!carrinho || carrinho.length === 0) {
        listaItens.innerHTML = '<p style="padding: 20px 0; color: #666; font-weight: 600;">Seu carrinho está vazio.</p>';
        if(btnComprar) {
            btnComprar.disabled = true;
            btnComprar.style.backgroundColor = '#ccc';
            btnComprar.style.cursor = 'not-allowed';
            btnComprar.textContent = 'Carrinho Vazio';
        }
    } else {
        listaItens.innerHTML = '';
        let valorTotal = 0;

        carrinho.forEach(item => {
            // Se por algum motivo o item vier sem preço, ignora para não quebrar a conta
            if (!item || item.preco === undefined) return; 

            valorTotal += parseFloat(item.preco);
            
            // Puxa a imagem com segurança
            const imagemExibir = item.imagemFinal || item.imagem || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=100&q=80';
            
            listaItens.innerHTML += `
                <div class="cart-item-row">
                    <img src="${imagemExibir}" alt="${item.nome || 'Produto'}">
                    <div class="item-info">
                        <h4>${item.nome || 'Produto da Loja'}</h4>
                    </div>
                    <div class="item-price">R$ ${parseFloat(item.preco).toFixed(2)}</div>
                </div>
            `;
        });

        subtotalEl.textContent = `R$ ${valorTotal.toFixed(2)}`;
        totalGeralEl.textContent = `R$ ${valorTotal.toFixed(2)}`;
    }

    // 4. Regra de Finalizar Compra com Trava de Login
    if (btnComprar && carrinho.length > 0) {
        btnComprar.addEventListener('click', async () => {
            
            if (!usuarioLogado) {
                const querLogar = confirm("Você precisa estar logado para finalizar a compra. Deseja fazer login agora?");
                if (querLogar) {
                    window.location.href = 'login.html';
                }
                return; 
            }

            const resultadoDiv = document.getElementById('resultado-compra');
            const statusTitulo = document.getElementById('status-titulo');
            const statusMensagem = document.getElementById('status-mensagem');
            const dadosFrete = document.getElementById('dados-frete');
            const fretePrazo = document.getElementById('frete-prazo');
            const freteValor = document.getElementById('frete-valor');

            btnComprar.textContent = 'Processando...'; 

            try {
                const response = await fetch('/api/comprar', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ usuario: usuarioLogado }) 
                });

                const data = await response.json();

                if (response.ok) {
                    resultadoDiv.style.display = 'block';
                    resultadoDiv.style.backgroundColor = "#f0fff4"; 
                    resultadoDiv.style.border = "1px solid #c6f6d5";
                    
                    statusTitulo.style.color = "#27ae60";
                    statusTitulo.textContent = "✓ " + data.status;
                    statusMensagem.textContent = `${data.mensagem} Pedido processado para ${data.cliente}.`;
                    
                    dadosFrete.style.display = 'block';
                    fretePrazo.textContent = data.frete.prazo;
                    freteValor.textContent = data.frete.valor;
                    
                    btnComprar.style.display = 'none'; 
                    localStorage.removeItem('vk_carrinho'); 
                } else {
                    alert(data.erro);
                    btnComprar.textContent = 'Finalizar Compra';
                }
            } catch (error) {
                console.error('Erro na compra:', error);
                alert("Erro ao conectar com o servidor.");
                btnComprar.textContent = 'Finalizar Compra';
            }
        });
    }
});