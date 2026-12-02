import type {Response, Request} from "express";
import bcrypt from "bcrypt";
import type { IUsuarioRepository } from "../repositories/IUsuarioRepository.js";

export class AuthController {
    private usuarioRepository: IUsuarioRepository;

    constructor (usuarioRepository: IUsuarioRepository){
        this.usuarioRepository = usuarioRepository;
    }

    register = async (req: Request, res: Response): Promise<Response> => {
        try{
            const {nome, email, senha} = req.body;

            if(!nome || !email || !senha){
                return res.status(400).json({
                    message: "Nome, email e senha são obrigatórios."
                });
            }
            if(senha.length < 6){
                return res.status(400).json({
                    message: "A senha deve ter pelo menos 6 caracteres."
                })
            }
            const patternEmail = String(email).trim().toLowerCase();
            const usuariosExistentes = await this.usuarioRepository.buscarPorFiltro({
                email: patternEmail
            });

            if (usuariosExistentes.length > 0){
                return res.status(400).json({
                    message: "Usuário já cadastrado."
                });
            }
            const saltRounds = 10;
            const passwordHash = await bcrypt.hash(senha, saltRounds);

            const usuariosCriados = await this.usuarioRepository.cadastrar({
                nome: String(nome).trim(),
                email: patternEmail,
                senha: passwordHash
            });
            const novoUsuario = usuariosCriados[0]!;

            return res.status(201).json({
                message: "Usuário cadastrado com sucesso.",
                usuario: {
                    id: novoUsuario.id,
                    nome: novoUsuario.nome,
                    email: novoUsuario.email
                }
            });
        } catch (error){
            console.error("Erro ao cadastrar usuários:", error);
            return res.status(500).json({
                message: "Erro ao registrar usuário."
            });
        }
    }
}