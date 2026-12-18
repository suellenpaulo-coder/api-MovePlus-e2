
import express from "express";
import swaggerUi from "swagger-ui-express";
import cors from "cors";
import helmet from "helmet";

// IMPORTANDO AS ROTAS
import academiaRoutes from "./routes/academiaRoutes.js";
import alunosRoutes from "./routes/alunosRoutes.js";
import exerciciosRoutes from "./routes/exerciciosRoutes.js";
import treinoRoutes from "./routes/treinoRoutes.js";
import assinaturaRoutes from "./routes/assinaturaRoutes.js";
import authRoutes from "./routes/authRoute.js";

// IMPORTANDO A DOCUMENTAÇÃO
import { swaggerDocument } from "./docs/swagger.js";

// IMPORTANDO OS MIDDLEWARES DE ERRO
import {
    notFoundHandler,
    errorHandler
} from "./middlewares/errorHandler.js";

const app = express();

// PROTEÇÃO DOS CABEÇALHOS HTTP COM HELMET
app.use(helmet());

// CONFIGURAÇÃO DO CORS
app.use(cors());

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

app.use("/alunos", alunosRoutes);

app.use("/exercicios", exerciciosRoutes);

app.use("/treinos", treinoRoutes);

app.use("/assinaturas", assinaturaRoutes);

// ROTAS DE AUTENTICAÇÃO
app.use("/", authRoutes);

// TRATAMENTO DE ROTAS NÃO ENCONTRADAS
app.use(notFoundHandler);

// TRATAMENTO GLOBAL DE ERROS (SEMPRE POR ÚLTIMO)
app.use(errorHandler);

export default app;
