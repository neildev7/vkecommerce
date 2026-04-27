const db = require('../config/db');

// 🔹 Salvar usuário no banco (Para a tela de cadastro)
exports.salvar = (user) => {
    return new Promise((resolve, reject) => {
        const sql = 'INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)';

        db.query(
            sql,
            [user.nome, user.email, user.senha],
            (err, result) => {
                if (err) {
                    return reject(err);
                }
                resolve(result);
            }
        );
    });
};

// 🔹 Buscar usuário pelo email (Para a tela de login)
exports.buscarPorEmail = (email) => {
    return new Promise((resolve, reject) => {
        const sql = 'SELECT * FROM usuarios WHERE email = ?';

        db.query(
            sql,
            [email],
            (err, result) => {
                if (err) return reject(err);
                
                // Retorna result[0] porque o email é único. 
                // Se não encontrar, retorna undefined, o que é ótimo para tratarmos no Service.
                resolve(result[0]); 
            }
        );
    });
};

// 🔹 Buscar usuário por ID (Sempre útil ter na manga)
exports.buscarPorId = (id) => {
    return new Promise((resolve, reject) => {
        const sql = 'SELECT * FROM usuarios WHERE id = ?';

        db.query(
            sql,
            [id],
            (err, result) => {
                if (err) return reject(err);
                resolve(result[0]);
            }
        );
    });
};