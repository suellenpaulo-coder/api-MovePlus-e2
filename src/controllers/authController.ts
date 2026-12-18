
import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import type { IUsuarioRepository } from "../repositories/IUsuarioRepository.js";
import type { IAlunoRepository } from "../repositories/IAlunoRepository.js";

export class AuthController {
    private usuarioRepository: IUsuarioRepository;
    private alunoRepository: IAlunoRepository;

    constructor(usuarioRepository: IUsuarioRepository, alunoRepository: IAlunoRepository) {
        this.usuarioRepository = usuarioRepository;
        this.alunoRepository = alunoRepository;
    }

    // CADASTRO DE USUÁRIO
    register = async (req: Request, res: Response): Promise<Response> => {
        try {
            const { nome, email, senha } = req.body;

            if (
                typeof nome !== "string" ||
                typeof email !== "string" ||
                typeof senha !== "string" ||
                !nome.trim() ||
                !email.trim() ||
                !senha
            ) {
                return res.status(400).json({
                    message: "Nome, email e senha são obrigatórios."
                });
            }

            if (senha.length < 6) {
                return res.status(400).json({
                    message: "A senha deve ter pelo menos 6 caracteres."
                });
            }

            const emailNormalizado = email.trim().toLowerCase();

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailNormalizado)) {
                return res.status(400).json({
                    message: "E-mail inválido."
                });
            }

            const usuarioExistente =
                await this.usuarioRepository.buscarPorEmail(emailNormalizado);

            if (usuarioExistente) {
                return res.status(400).json({
                    message: "Usuário já cadastrado."
                });
            }

            const passwordHash = await bcrypt.hash(senha, 10);

            const usuariosCriados = await this.usuarioRepository.cadastrar({
                nome: nome.trim(),
                email: emailNormalizado,
                senha: passwordHash
            });

            const novoUsuario = usuariosCriados[0]!;

            // O USUÁRIO NASCE TAMBÉM COMO ALUNO, PARA JÁ CONSEGUIR MONTAR TREINOS
            await this.alunoRepository.cadastrar({
                name: novoUsuario.nome,
                usuarioId: novoUsuario.id
            });

            return res.status(201).json({
                message: "Usuário cadastrado com sucesso.",
                usuario: {
                    id: novoUsuario.id,
                    nome: novoUsuario.nome,
                    email: novoUsuario.email
                }
            });

        } catch (error) {
            console.error("Erro ao cadastrar usuário:", error);

            return res.status(500).json({
                message: "Erro ao registrar usuário."
            });
        }
    };

    // LOGIN DE USUÁRIO
    login = async (req: Request, res: Response): Promise<Response> => {
        try {
            const { email, senha } = req.body;

            if (
                typeof email !== "string" ||
                typeof senha !== "string" ||
                !email.trim() ||
                !senha
            ) {
                return res.status(400).json({
                    message: "E-mail e senha são obrigatórios."
                });
            }

            const emailNormalizado = email.trim().toLowerCase();

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailNormalizado)) {
                return res.status(400).json({
                    message: "E-mail inválido."
                });
            }

            // BUSCAR USUÁRIO PELO E-MAIL
            const usuario = await this.usuarioRepository.buscarPorEmail(
                emailNormalizado
            );

            if (!usuario) {
                return res.status(401).json({
                    message: "E-mail ou senha incorretos."
                });
            }

            // COMPARAR SENHA COM HASH SALVO
            const senhaValida = await bcrypt.compare(
                senha,
                usuario.senha
            );

            if (!senhaValida) {
                return res.status(401).json({
                    message: "E-mail ou senha incorretos."
                });
            }

            // GERAR TOKEN JWT
            const jwtSecret = process.env.JWT_SECRET;

            if (!jwtSecret) {
                console.error("JWT_SECRET não configurada.");

                return res.status(500).json({
                    message: "Erro na configuração de autenticação."
                });
            }

            const token = jwt.sign(
                {
                    email: usuario.email
                },
                jwtSecret,
                {
                    subject: usuario.id,
                    expiresIn: "1d"
                }
            );

            return res.status(200).json({
                message: "Login realizado com sucesso.",
                usuario: {
                    id: usuario.id,
                    nome: usuario.nome,
                    email: usuario.email
                },
                token
            });

        } catch (error) {
            console.error("Erro ao realizar login:", error);

            return res.status(500).json({
                message: "Erro ao realizar login."
            });
        }
    };
}
