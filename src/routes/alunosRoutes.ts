import { Router } from "express";

import AlunosController from "../controllers/alunosControllers.js";
import validarSchema from "../middlewares/validarSchema.js";
import { criarAlunoRepository } from "../repositories/RepositoryFactory.js";
import {
    alunoSchema,
    alunoAtualizacaoSchema
} from "../validators/alunosValidator.js";

const router = Router();

// INJEÇÃO DE DEPENDÊNCIA: INSTANCIA O REPOSITÓRIO E INJETA NO CONTROLLER
const alunosController = new AlunosController(criarAlunoRepository());

// ROTAS DOS ALUNOS

//1° - ROTAS FIXAS E DE BUSCA
router.get("/", alunosController.listar);

router.get("/busca", alunosController.buscarPorFiltro);

//2° - ROTAS DE BUSCA COM PARÂMETRO DINÂMICO
router.get("/:id", alunosController.buscar);

//3° - ROTAS DE ESCRITA E REMOÇÃO (ESTÁTICAS E DINÂMICAS)
router.post(
    "/",
    validarSchema(alunoSchema),
    alunosController.cadastrar
);

router.put(
    "/:id",
    validarSchema(alunoSchema),
    alunosController.atualizar
);

router.patch(
    "/:id",
    validarSchema(alunoAtualizacaoSchema),
    alunosController.atualizarParcialmente
);

router.delete("/:id", alunosController.deletar);

export default router;