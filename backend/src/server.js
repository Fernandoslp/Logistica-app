const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./config/db');
// Importa as rotas de equipamentos
const equipamentoRoutes = require('./routes/equipamentoRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Rota base de teste
app.get('/', (req, res) => {
    res.send('🚀 API do MVP de Logística está online e operacional!');
});

// Pluga as rotas de equipamentos prefixadas com '/api'
app.use('/api', equipamentoRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`📡 Servidor rodando na porta ${PORT}`);
});