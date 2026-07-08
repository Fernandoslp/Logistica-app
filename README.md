# 📦 Sistema de Controle de Ativos Logísticos (MVP)

Um sistema Full Stack focado na rastreabilidade, cadastro e movimentação de equipamentos de TI (hardware como roteadores, switches, notebooks e servidores) entre a base interna e clientes. 

Este projeto resolve o problema comum de falta de rastreabilidade de números de serial e tags patrimoniais em planilhas manuais, automatizando o fluxo operacional.

## 🛠️ Tecnologias Utilizadas

*   **Front-end:** React.js, Vite, CSS3 (Layout Responsivo/Dashboard Grid).
*   **Back-end:** Node.js, Express.js (Arquitetura REST com Controllers e Routes separados).
*   **Banco de Dados:** MySQL (Persistência relacional utilizando queries otimizadas).
*   **Comunicação:** Axios (Consumo de APIs e verbos HTTP `GET`, `POST`, `PUT`).

## 📁 Estrutura do Projeto

```text
logistica-app/
├── backend/          # API REST em Node.js & Express
│   ├── src/
│   │   ├── config/   # Conexão com o banco de dados
│   │   ├── controllers/ # Regras de negócio e SQL (CRUD)
│   │   ├── routes/   # Definição dos endpoints (/api/equipamentos)
│   │   └── server.js # Inicialização do servidor
│   └── .env          # Variáveis de ambiente (Credenciais ocultas)
│
└── frontend/         # Interface SPA em React
    ├── src/
    │   ├── App.jsx   # Estado global, consumo de API e Componentes
    │   └── index.css # Estilização customizada (Layout Enterprise)

Como Executar o Projeto Localmente
Pré-requisitos
Ter o Node.js e o MySQL (ou Workbench/XAMPP) rodando em sua máquina.

1. Configurando o Banco de Dados
Crie o banco de dados executando a seguinte query no seu terminal MySQL:

CREATE DATABASE logistica;
USE logistica;

CREATE TABLE equipamentos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    modelo VARCHAR(50) NOT NULL,
    serial VARCHAR(100) NOT NULL UNIQUE,
    tag VARCHAR(50) UNIQUE,
    localizacao ENUM('base', 'cliente') DEFAULT 'base',
    comentarios TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

2. Iniciando o Back-end
Crie um arquivo .env dentro da pasta backend/ seguindo o modelo:

Plaintext
DB_HOST=localhost
DB_USER=seu_usuario
DB_PASS=sua_senha
DB_NAME=logistica
PORT=3000
Em seguida, execute no terminal:

Bash
cd backend
npm install
npm start
3. Iniciando o Front-end
Em um segundo terminal, execute:

Bash
cd frontend
npm install
npm run dev
Abra o navegador no endereço indicado (geralmente http://localhost:5173).