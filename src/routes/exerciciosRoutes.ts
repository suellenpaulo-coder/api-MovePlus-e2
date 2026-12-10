
import { Router } from "express";
import ExerciciosController from "../controllers/exerciciosControllers.js";
import validarSchema from "../middlewares/validarSchema.js";

import { criarExercicioRepository } from "../repositories/RepositoryFactory.js";

import {
    exercicioSchema,
    exercicioAtualizacaoSchema
} from "../validators/exerciciosValidator.js";

// 
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = Router();

// INJEÇÃO DE DEPENDÊNCIA
const exerciciosController = new ExerciciosController(
    criarExercicioRepository()
);

// ROTAS DE CONSULTA
router.get("/", exerciciosController.listar);
router.get("/busca", exerciciosController.buscarPorFiltro);
router.get("/aluno/:alunoId", exerciciosController.listarPorAluno);
router.get("/:id", exerciciosController.buscar);

// ROTA DE CADASTRO
router.post(
    "/",
    validarSchema(exercicioSchema),
    exerciciosController.cadastrar
);

// ROTA DE ATUALIZAÇÃO
router.put(
    "/:id",
    validarSchema(exercicioSchema),
    exerciciosController.atualizar
);

// ROTA DE ATUALIZAÇÃO PARCIAL
router.patch(
    "/:id",
    validarSchema(exercicioAtualizacaoSchema),
    exerciciosController.atualizarParcialmente
);

// ROTA DE EXCLUSÃO
router.delete("/:id", exerciciosController.deletar);

// EXPORTAÇÃO
export default router;
