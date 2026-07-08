const mysql = require('mysql2/promise');
require('dotenv').config();

// Criamos o pool de conexões usando as variáveis do arquivo .env
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Testamos a conexão assim que o servidor inicia
pool.getConnection()
    .then(conn => {
        console.log('✅ Conexão com o MySQL Workbench realizada com sucesso!');
        conn.release(); // Libera a conexão de volta para o pool
    })
    .catch(err => {
        console.error('❌ Erro ao conectar no MySQL Workbench:', err.message);
    });

module.exports = pool;