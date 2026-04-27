exports.processarCompra = (usuarioLogado) => {
    // 1. Verifica se o usuário está autenticado
    if (!usuarioLogado) {
        throw new Error('Acesso negado: Você precisa fazer login para finalizar a compra.');
    }

    // 2. Lógica da estimativa de frete aleatória
    // Gera um prazo de entrega aleatório entre 2 e 12 dias
    const diasFrete = Math.floor(Math.random() * 11) + 2; 
    
    // Gera um valor de frete aleatório entre R$ 15,00 e R$ 45,00
    const valorFrete = (Math.random() * 30 + 15).toFixed(2);

    // 3. Retorna o sucesso da operação com os dados dinâmicos
    return {
        status: 'Sucesso',
        mensagem: 'Compra enviada com sucesso!',
        cliente: usuarioLogado.nome,
        frete: {
            prazo: `${diasFrete} dias úteis`,
            valor: `R$ ${valorFrete}`
        }
    };
};