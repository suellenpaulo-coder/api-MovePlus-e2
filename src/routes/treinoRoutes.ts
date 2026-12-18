
import { Router } from "express";
import TreinoController from "../controllers/treinoControllers.js";
import validarSchema from "../middlewares/validarSchema.js";

import {
    criarTreinoRepository,
    criarItemTreinoRepository,
    criarAlunoRepository,
    criarExercicioRepository
} from "../repositories/RepositoryFactory.js";

import { treinoSchema } from "../validators/treinoValidator.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = Router();

// INJEÇÃO DE DEPENDÊNCIA
const treinoController = new TreinoController(
    criarTreinoRepository(),
    criarItemTreinoRepository(),
    criarAlunoRepository(),
    criarExercicioRepository()
);

// TODAS AS ROTAS DE TREINO EXIGEM USUÁRIO AUTENTICADO
router.use(authMiddleware);

router.get("/", treinoController.listar);
router.get("/:id", treinoController.buscar);

router.post("/", validarSchema(treinoSchema), treinoController.cadastrar);

router.patch("/:treinoId/itens/:itemId/iniciar", treinoController.iniciarItem);
router.patch("/:treinoId/itens/:itemId/finalizar", treinoController.finalizarItem);

router.delete("/:id", treinoController.deletar);

// EXPORTAÇÃO
export default router;
