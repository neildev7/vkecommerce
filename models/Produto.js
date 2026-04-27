class Produto {
    // Usamos a desestruturação (chaves {}) para receber um objeto.
    // Isso evita que você tenha que lembrar a ordem exata dos parâmetros.
    constructor({ id, nome, preco, imagem }) {
        this.id = id; // Fundamental para o banco de dados
        this.nome = nome;
        this.preco = preco;
        this.imagem = imagem;
    }
}

module.exports = Produto;