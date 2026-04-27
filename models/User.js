class User {
    constructor({ id, nome, email, senha }) {
        this.id = id; // Todo usuário precisa de um identificador único
        this.nome = nome;
        this.email = email;
        this.senha = senha;
    }
}

module.exports = User;