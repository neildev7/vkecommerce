const db = require('../config/db');

// 🔹 Salvar produto no banco
exports.salvar = (produto) => {
    return new Promise((resolve, reject) => {
        const sql = 'INSERT INTO produtos (nome, preco, imagem) VALUES (?, ?, ?)';

        db.query(
            sql,
            [produto.nome, produto.preco, produto.imagem],
            (err, result) => {
                if (err) {
                    return reject(err);
                }
                resolve(result);
            }
        );
    });
};

// 🔹 Buscar todos os produtos
exports.buscarTodos = () => {
    return new Promise((resolve, reject) => {
        const sql = 'SELECT * FROM produtos';

        db.query(sql, (err, results) => {
            if (err) {
                return reject(err);
            }
            resolve(results);
        });
    });
};

// Buscar produto por ID
exports.buscarPorId = (id) => {
    return new Promise((resolve, reject) => {
        db.query(
            'SELECT * FROM produtos WHERE id = ?',
            [id],
            (err, result) => {
                if (err) return reject(err);
                resolve(result[0]);
            }
        );
    });
};