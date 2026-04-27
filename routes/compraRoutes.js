const express = require('express');
const router = express.Router();

const compraController = require('../controllers/compraController');

// 🔹 Rota para finalizar a compra
router.post('/comprar', compraController.comprar);

module.exports = router;