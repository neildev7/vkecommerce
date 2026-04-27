const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'neilnicoly13',
    database: 'vibek'
});

connection.connect((err) => {
    if (err) {
        console.error('Erro no banco:', err);
    } else {
        console.log('MySQL conectado 🔥');
    }
});

module.exports = connection;