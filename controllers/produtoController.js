const produtoService = require('../services/produtoService');

// 🔹 Criar produto
exports.criarProduto = async (req, res) => {
    try {
        const produto = await produtoService.criarProduto(req.body);
        res.status(201).json(produto);
    } catch (err) {
        res.status(400).json({ erro: err.message });
    }
};

// 🔹 Listar produtos
exports.listarProdutos = async (req, res) => {
    try {
        const produtos = await produtoService.listarProdutos();
        res.json(produtos);
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
};