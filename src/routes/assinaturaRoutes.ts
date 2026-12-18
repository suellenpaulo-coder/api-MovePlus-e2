
import { Router } from "express";
import AssinaturaController from "../controllers/assinaturaControllers.js";
import validarSchema from "../middlewares/validarSchema.js";

import {
    criarAssinaturaRepository,
    criarAcademiaRepository
} from "../repositories/RepositoryFactory.js";

import {
    assinaturaSchema,
    assinaturaAtualizacaoSchema
} from "../validators/assinaturaValidator.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = Router();

// INJEÇÃO DE DEPENDÊNCIA
const assinaturaController = new AssinaturaController(
    criarAssinaturaRepository(),
    criarAcademiaRepository()
);

// TODAS AS ROTAS DE ASSINATURA EXIGEM USUÁRIO AUTENTICADO
router.use(authMiddleware);

router.get("/", assinaturaController.listar);
router.get("/:id", assinaturaController.buscar);

router.post(
    "/",
    validarSchema(assinaturaSchema),
    assinaturaController.cadastrar
);

router.patch(
    "/:id",
    validarSchema(assinaturaAtualizacaoSchema),
    assinaturaController.atualizarParcialmente
);

router.delete("/:id", assinaturaController.deletar);

// EXPORTAÇÃO
export default router;
