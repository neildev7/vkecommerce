const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');

// 🔹 Rotas
router.post('/usuarios', userController.cadastrar);
router.post('/login', userController.login);

module.exports = router;