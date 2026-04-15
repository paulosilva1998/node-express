const express = require("express");
const morgan = require("morgan");
const app = express();
const PORT = 3000;

// --- MIDDLEWARES (Configurações Gerais) ---
app.use(morgan("dev")); // Log detalhado no console
app.use(express.json()); // Permite ler corpo JSON em requisições POST
app.use(express.urlencoded({ extended: true })); // Permite ler dados de formulários

// Middleware de Autenticação para o Dashboard
const checkAuth = (req, res, next) => {
    const autenticado = true; 
    if (autenticado) {
        next(); // Continua para a rota
    } else {
        res.status(401).json({ message: "Acesso negado" }); // Erro 401
    }
};

// --- ROTAS ---

// Rota Raiz
app.get("/", (req, res) => {
    res.json({ message: "Página inicial" });
});

// Rota com Middleware Específico
app.get("/dashboard", checkAuth, (req, res) => {
    res.json({ message: "Bem-vindo ao painel" });
});

// Rota com Parâmetro de Rota (:id)
app.get("/usuarios/:id", (req, res) => {
    const { id } = req.params; // Extrai o ID da URL
    res.json({ message: `Buscando o usuário com ID: ${id}` });
});

// Rota com Query Strings (?categoria=...)
app.get("/produtos", (req, res) => {
    const { categoria, precoMaximo } = req.query; // Extrai valores da query string
    res.json({
        message: "Listando produtos",
        filtros: {
            categoria: categoria || "Todas",
            precoMaximo: precoMaximo || "Sem limite"
        }
    });
});

// Rota POST para capturar o corpo (body)
app.post("/produtos", (req, res) => {
    const { nome, preco } = req.body;
    res.json({
        message: "Produto recebido com sucesso!",
        dados: { nome, preco }
    });
});

// --- INICIALIZAÇÃO ---
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});