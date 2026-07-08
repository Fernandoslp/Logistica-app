const db = require('../config/db');

// 1. FUNÇÃO PARA CADASTRAR EQUIPAMENTO (INSERT)
async function criarEquipamento(req, res) {
    // Pegamos os dados que o usuário digitou na tela (React enviará no corpo da requisição)
    const { nome, categoria, modelo, serial, tag, comentarios } = req.body;

    // A sua query do Workbench adaptada para o Node.js (os '?' evitam SQL Injection)
    const sql = `INSERT INTO equipamentos (nome, categoria, modelo, serial, tag, comentarios) 
                 VALUES (?, ?, ?, ?, ?, ?)`;

    try {
        const [resultado] = await db.execute(sql, [nome, categoria, modelo, serial, tag, comentarios]);
        
        // Retorna sucesso e o ID do item gerado pelo Auto_Increment
        return res.status(201).json({
            mensagem: 'Equipamento cadastrado com sucesso!',
            id: resultado.insertId
        });
    } catch (erro) {
        // Se o serial ou tag forem repetidos, o banco vai rejeitar e cairá aqui
        return res.status(500).json({ 
            erro: 'Erro ao salvar no banco. Verifique se o Serial ou Tag já existem.',
            detalhe: erro.message 
        });
    }
}

// 2. FUNÇÃO PARA LISTAR TODOS OS EQUIPAMENTOS (SELECT)
async function listarEquipamentos(req, res) {
    const sql = 'SELECT * FROM equipamentos ORDER BY created_at DESC';

    try {
        const [linhas] = await db.execute(sql);
        return res.status(200).json(linhas); // Devolve a lista de peças em formato JSON para o React
    } catch (erro) {
        return res.status(500).json({ erro: erro.message });
    }
}

// 3. FUNÇÃO PARA MOVIMENTAR EQUIPAMENTO (UPDATE)
async function movimentarEquipamento(req, res) {
    const { id } = req.params; // Pegamos o ID do equipamento pela URL
    const { localizacao, comentarios } = req.body; // Pegamos o novo status e observação

    const sql = `UPDATE equipamentos 
                 SET localizacao = ?, comentarios = ? 
                 WHERE id = ?`;

    try {
        const [resultado] = await db.execute(sql, [localizacao, comentarios, id]);
        
        if (resultado.affectedRows === 0) {
            return res.status(404).json({ erro: 'Equipamento não encontrado.' });
        }

        return res.status(200).json({ mensagem: 'Movimentação registrada com sucesso!' });
    } catch (erro) {
        return res.status(500).json({ erro: erro.message });
    }
}

// Exportamos as funções para as rotas poderem usar
module.exports = {
    criarEquipamento,
    listarEquipamentos,
    movimentarEquipamento
};