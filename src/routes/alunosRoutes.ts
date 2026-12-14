
import { Router } from "express";

import AlunosController from "../controllers/alunosControllers.js";
import validarSchema from "../middlewares/validarSchema.js";
import { criarAlunoRepository } from "../repositories/RepositoryFactory.js";

import {
    alunoSchema,
    alunoAtualizacaoSchema
} from "../validators/alunosValidator.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = Router();

const alunosController = new AlunosController(
    criarAlunoRepository()
);

// ROTAS DOS ALUNOS

router.get("/", alunosController.listar);

router.get("/busca", alunosController.buscarPorFiltro);

router.get("/:id", alunosController.buscar);

router.post(
    "/",
    authMiddleware,
    validarSchema(alunoSchema),
    alunosController.cadastrar
);

router.put(
    "/:id",
    authMiddleware,
    validarSchema(alunoSchema),
    alunosController.atualizar
);

router.patch(
    "/:id",
    authMiddleware,
    validarSchema(alunoAtualizacaoSchema),
    alunosController.atualizarParcialmente
);

router.delete("/:id", authMiddleware, alunosController.deletar);

export default router;
