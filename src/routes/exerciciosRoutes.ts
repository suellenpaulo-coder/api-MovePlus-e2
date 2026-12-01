import { Router } from "express";
import ExerciciosController from "../controllers/exerciciosControllers.js";
import validarSchema from "../middlewares/validarSchema.js";
import { criarExercicioRepository } from "../repositories/RepositoryFactory.js";
import {
    exercicioSchema,
    exercicioAtualizacaoSchema
} from "../validators/exerciciosValidator.js";

const router = Router();

// INJEÇÃO DE DEPENDÊNCIA: INSTANCIA O REPOSITÓRIO E INJETA NO CONTROLLER
const exerciciosController = new ExerciciosController(criarExercicioRepository());

// ROTAS DOS EXERCÍCIOS

//1° - ROTAS FIXAS E DE BUSCA
router.get("/", exerciciosController.listar);
router.get("/busca", exerciciosController.buscarPorFiltro);
router.get("/aluno/:alunoId", exerciciosController.listarPorAluno);

//2° - ROTAS DE BUSCA COM PARÂMETRO DINÂMICO
router.get("/:id", exerciciosController.buscar);

//3° - ROTAS DE ESCRITA E REMOÇÃO (ESTÁTICAS E DINÂMICAS)
router.post(
    "/",
    validarSchema(exercicioSchema),
    exerciciosController.cadastrar
);

router.put(
    "/:id",
    validarSchema(exercicioSchema),
    exerciciosController.atualizar
);