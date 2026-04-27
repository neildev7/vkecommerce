const express = require('express');
const app = express();

// 🔹 Middleware importantíssimo: permite que sua API entenda dados enviados no formato JSON (como os dados do req.body)
app.use(express.json());

// Permite que o Node sirva seus arquivos HTML, CSS e JS estáticos
app.use(express.static('public'));

// 🔹 Importando as suas rotas
const produtoRoutes = require('./routes/produtoRoutes');
const userRoutes = require('./routes/userRoutes');
const compraRoutes = require('./routes/compraRoutes');

// 🔹 Ligando as rotas ao servidor (todas ficarão com o prefixo /api, ex: /api/produtos)
app.use('/api', produtoRoutes);
app.use('/api', userRoutes);
app.use('/api', compraRoutes);

// 🔹 Iniciando o servidor
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor do mini e-commerce VK rodando na porta ${PORT}`);
});