import { Router } from "express";
import AcademiaController from "../controllers/academiaControllers.js";
import validarSchema from "../middlewares/validarSchema.js";
import { criarAcademiaRepository } from "../repositories/RepositoryFactory.js";
import {
    academiaSchema,
    academiaAtualizacaoSchema
} from "../validators/academiaValidator.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = Router();

// INJEÇÃO DE DEPENDÊNCIA: INSTANCIA O REPOSITÓRIO E INJETA NO CONTROLLER
const academiaController = new AcademiaController(criarAcademiaRepository());

// ROTAS DA ACADEMIA

//1° - ROTAS FIXAS E DE BUSCA
router.get("/", academiaController.listar);

router.get("/busca", academiaController.buscarPorFiltro);

//2° - ROTAS DE BUSCA COM PARÂMETRO DINÂMICO
router.get("/:id", academiaController.buscar);

//3° - ROTAS DE ESCRITA E REMOÇÃO (ESTÁTICAS E DINÂMICAS, PROTEGIDAS POR AUTENTICAÇÃO)
router.post(
    "/",
    authMiddleware,
    validarSchema(academiaSchema),
    academiaController.cadastrar
);

router.put(
    "/:id",
    authMiddleware,
    validarSchema(academiaSchema),
    academiaController.atualizar
);

router.patch(
    "/:id",
    authMiddleware,
    validarSchema(academiaAtualizacaoSchema),
    academiaController.atualizarParcialmente
);

router.delete("/:id", authMiddleware, academiaController.deletar);

export default router;