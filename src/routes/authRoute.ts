import {Router} from "express";
import PrismaUsuarioRepository from "../repositories/PrismaUsuarioRepository.js";
import {AuthController} from "../controllers/authController.js";

const authRoutes = Router();

const usuarioRepository = new PrismaUsuarioRepository();
const authController = new AuthController(usuarioRepository);

authRoutes.post("/register", authController.register);

export default authRoutes;