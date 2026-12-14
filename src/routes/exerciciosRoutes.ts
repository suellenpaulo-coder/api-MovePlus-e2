
import { Router } from "express";
import ExerciciosController from "../controllers/exerciciosControllers.js";
import validarSchema from "../middlewares/validarSchema.js";

import {
    criarExercicioRepository,
    criarAlunoRepository
} from "../repositories/RepositoryFactory.js";

import {
    exercicioSchema,
    exercicioAtualizacaoSchema
} from "../validators/exerciciosValidator.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = Router();

// INJEÇÃO DE DEPENDÊNCIA
const exerciciosController = new ExerciciosController(
    criarExercicioRepository(),
    criarAlunoRepository()
);

// ROTAS DE CONSULTA
router.get("/", exerciciosController.listar);
router.get("/busca", exerciciosController.buscarPorFiltro);
router.get("/aluno/:alunoId", exerciciosController.listarPorAluno);
router.get("/:id", exerciciosController.buscar);

// ROTA DE CADASTRO (PROTEGIDA POR AUTENTICAÇÃO)
router.post(
    "/",
    authMiddleware,
    validarSchema(exercicioSchema),
    exerciciosController.cadastrar
);

// ROTA DE ATUALIZAÇÃO (PROTEGIDA POR AUTENTICAÇÃO)
router.put(
    "/:id",
    authMiddleware,
    validarSchema(exercicioSchema),
    exerciciosController.atualizar
);

// ROTA DE ATUALIZAÇÃO PARCIAL (PROTEGIDA POR AUTENTICAÇÃO)
router.patch(
    "/:id",
    authMiddleware,
    validarSchema(exercicioAtualizacaoSchema),
    exerciciosController.atualizarParcialmente
);

// ROTA DE EXCLUSÃO (PROTEGIDA POR AUTENTICAÇÃO)
router.delete("/:id", authMiddleware, exerciciosController.deletar);

// EXPORTAÇÃO
export default router;
