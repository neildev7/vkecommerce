const Produto = require('../models/Produto');
const produtoRepository = require('../repositories/produtoRepository');

exports.criarProduto = async (dados) => {
    // Validação de negócio básica
    if (!dados.nome || !dados.preco) {
        throw new Error('O nome e o preço são obrigatórios.');
    }

    // Instanciando passando o objeto "dados" direto, graças à mudança no Model
    const produto = new Produto(dados);

    // Espera o banco salvar e retorna o resultado
    return await produtoRepository.salvar(produto);
};

exports.listarProdutos = async () => {
    return await produtoRepository.buscarTodos();
};