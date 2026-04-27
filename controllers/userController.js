const userService = require('../services/userService');

// 🔹 Cadastro de usuário
exports.cadastrar = async (req, res) => {
    try {
        // Ajustado para o nome correto do service
        const usuario = await userService.cadastrarUsuario(req.body); 
        res.status(201).json({ mensagem: 'Usuário criado com sucesso!' });
    } catch (err) {
        res.status(400).json({ erro: err.message });
    }
};

// 🔹 Login
exports.login = async (req, res) => {
    try {
        const { email, senha } = req.body;

        // ... (parte inicial do login)
        const usuario = await userService.autenticarUsuario(email, senha);

        // Gera token simulado
        const token = Buffer.from(`${usuario.id}-${usuario.email}`).toString('base64');

        // Envia o usuário devolvido pelo Service
        res.json({ mensagem: 'Login bem-sucedido!', token, usuario }); 
    } catch (err) {
        res.status(401).json({ erro: err.message }); 
    }
}
