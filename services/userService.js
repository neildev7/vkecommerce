const User = require('../models/User');
const userRepository = require('../repositories/userRepository');
const bcrypt = require('bcryptjs'); // 🔹 Importando a biblioteca

exports.cadastrarUsuario = async (dados) => {
    if (!dados.nome || !dados.email || !dados.senha) {
        throw new Error('Todos os campos (nome, email e senha) são obrigatórios.');
    }

    // Verifica se o email já existe
    const usuarioExistente = await userRepository.buscarPorEmail(dados.email);
    if (usuarioExistente) {
        throw new Error('Este email já está cadastrado.');
    }

    // 🔹 A MÁGICA DA CRIPTOGRAFIA:
    // O número 10 é o "salt" (quantas vezes ele vai embaralhar). 10 é o padrão perfeito de segurança e velocidade.
    const senhaCriptografada = await bcrypt.hash(dados.senha, 10);

    // Substituímos a senha em texto puro pela senha embaralhada antes de mandar pro Model
    dados.senha = senhaCriptografada;

    const novoUsuario = new User(dados);
    return await userRepository.salvar(novoUsuario);
};

exports.autenticarUsuario = async (email, senha) => {
    const usuario = await userRepository.buscarPorEmail(email);

    if (!usuario) {
        throw new Error('Usuário não encontrado.');
    }

    // 🔹 COMPARANDO A SENHA: O bcrypt testa a senha que o cara digitou no form contra o hash do banco
    const senhaValida = await bcrypt.compare(senha, usuario.senha);

    if (!senhaValida) {
        throw new Error('E-mail ou senha incorretos.'); // Mensagem genérica por segurança
    }

    // Dica de ouro: Nunca devolva a senha (nem mesmo o hash) para o Controller/Front-end
    const { senha: _, ...usuarioSeguro } = usuario;

    return usuarioSeguro; // Retorna o usuário sem a coluna da senha
};