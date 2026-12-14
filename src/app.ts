
import express from "express";
import swaggerUi from "swagger-ui-express";

// IMPORTANDO AS ROTAS
import academiaRoutes from "./routes/academiaRoutes.js";
import alunosRoutes from "./routes/alunosRoutes.js";
import exerciciosRoutes from "./routes/exerciciosRoutes.js";
import authRoutes from "./routes/authRoute.js";

// IMPORTANDO A DOCUMENTAÇÃO
import { swaggerDocument } from "./docs/swagger.js";

// IMPORTANDO O MIDDLEWARE GLOBAL DE ERROS
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();

// MIDDLEWARE PARA RECEBER JSON
app.use(express.json());

// ROTA INICIAL
app.get("/", (req, res) => {
    return res.status(200).send("MovePlus funcionando!");
});

// DOCUMENTAÇÃO SWAGGER
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// REGISTRANDO AS ROTAS
app.use("/academias", academiaRoutes);

console.log("REGISTRANDO ROTAS DE ALUNOS");
app.use("/alunos", alunosRoutes);

app.use("/exercicios", exerciciosRoutes);

// ROTAS DE AUTENTICAÇÃO
app.use("/", authRoutes);

// ROTA NÃO ENCONTRADA (QUALQUER REQUISIÇÃO QUE NÃO BATEU EM NENHUMA ROTA ACIMA)
app.use((req, res) => {
    res.status(404).json({ mensagem: "Rota não encontrada." });
});

// MIDDLEWARE GLOBAL DE ERROS (SEMPRE POR ÚLTIMO)
app.use(errorHandler);

export default app;
