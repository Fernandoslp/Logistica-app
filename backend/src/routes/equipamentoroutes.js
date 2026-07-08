const express = require('express');
const router = express.Router();
const equipamentoController = require('../controllers/equipamentoController');

// Quando o React fizer um POST para /api/equipamentos, roda a função de criar
router.post('/equipamentos', equipamentoController.criarEquipamento);

// Quando o React fizer um GET para /api/equipamentos, roda a função de listar
router.get('/equipamentos', equipamentoController.listarEquipamentos);

// Quando o React quiser atualizar, ele chamará, por exemplo: /api/equipamentos/5
router.put('/equipamentos/:id', equipamentoController.movimentarEquipamento);

module.exports = router;