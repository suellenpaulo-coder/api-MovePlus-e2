
import { Router } from "express";

import { criarUsuarioRepository } from "../repositories/RepositoryFactory.js";
import { AuthController } from "../controllers/authController.js";

const authRoutes = Router();

const usuarioRepository = criarUsuarioRepository();

const authController = new AuthController(usuarioRepository);

authRoutes.post("/register", authController.register);

authRoutes.post("/login", authController.login);

export default authRoutes;
