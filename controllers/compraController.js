const compraService = require('../services/compraService');

// 🔹 Finalizar Compra
exports.comprar = (req, res) => {
    try {
        // Em um sistema real com JWT, pegaríamos isso do header da requisição.
        // Para simplificar a sua atividade, vamos simular que o front-end envia 
        // os dados do usuário logado no corpo da requisição se ele estiver logado.
        const usuarioLogado = req.body.usuario; 

        // Chama o Service que valida o login e gera o frete
        const resultado = compraService.processarCompra(usuarioLogado);
        
        res.json(resultado);
    } catch (err) {
        // Se der erro (ex: não estiver logado), cai aqui
        res.status(401).json({ erro: err.message });
    }
};