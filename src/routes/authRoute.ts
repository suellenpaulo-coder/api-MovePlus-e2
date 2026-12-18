
import { Router } from "express";

import {
    criarUsuarioRepository,
    criarAlunoRepository
} from "../repositories/RepositoryFactory.js";
import { AuthController } from "../controllers/authController.js";

const authRoutes = Router();

const usuarioRepository = criarUsuarioRepository();
const alunoRepository = criarAlunoRepository();

const authController = new AuthController(usuarioRepository, alunoRepository);

authRoutes.post("/register", authController.register);

authRoutes.post("/login", authController.login);

export default authRoutes;
