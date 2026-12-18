
import type { Request, Response, NextFunction } from "express";

import type {
    AlunoDTO,
    FiltroAlunoDTO,
    IAlunoRepository
} from "../repositories/IAlunoRepository.js";

class AlunosController {

    private repository: IAlunoRepository;

    constructor(repository: IAlunoRepository) {
        this.repository = repository;
    }

    // GET - LISTAR TODOS OS ALUNOS
    listar = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const listaAlunos = await this.repository.listar();

            return res.status(200).json(listaAlunos);
        } catch (error) {
            return next(error);
        }
    }

    // GET - BUSCAR UM ÚNICO ALUNO PELO ID
    buscar = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = req.params;

            if (typeof id !== "string") {
                return res.status(400).json({
                    mensagem: "ID inválido"
                });
            }

            const aluno = await this.repository.buscarPorId(id);

            if (!aluno) {
                return res.status(404).json({
                    mensagem: "Aluno não encontrado"
                });
            }

            return res.status(200).json(aluno);
        } catch (error) {
            return next(error);
        }
    }

    // GET - FILTRAR ALUNOS POR CRITÉRIOS OPCIONAIS (QUERY STRING)
    buscarPorFiltro = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { name } = req.query;

            const filtro: FiltroAlunoDTO = {};

            if (name) filtro.name = String(name);

            const alunos = await this.repository.buscarPorFiltro(filtro);

            return res.status(200).json(alunos);
        } catch (error) {
            return next(error);
        }
    }

    // POST - CADASTRAR ALUNO
    cadastrar = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { name, usuarioId } = req.body;

            if (!name) {
                return res.status(400).json({
                    mensagem: "Informe o nome do aluno"
                });
            }

            if (!usuarioId) {
                return res.status(400).json({
                    mensagem: "Informe o usuarioId do aluno"
                });
            }

            // O ID É GERADO AUTOMATICAMENTE PELO BANCO DE DADOS
            const dados: AlunoDTO = { name, usuarioId };

            const novoAluno = await this.repository.cadastrar(dados);

            return res.status(201).json(novoAluno[0]);
        } catch (error) {
            return next(error);
        }
    }

    // PUT - ATUALIZAR ALUNO COMPLETAMENTE
    atualizar = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = req.params;
            const { name, usuarioId } = req.body;

            if (typeof id !== "string") {
                return res.status(400).json({
                    mensagem: "ID inválido"
                });
            }

            if (!name) {
                return res.status(400).json({
                    mensagem: "O nome do aluno é obrigatório"
                });
            }

            if (!usuarioId) {
                return res.status(400).json({
                    mensagem: "Informe o usuarioId do aluno"
                });
            }

            const dados: AlunoDTO = {
                id: Number(id),
                name,
                usuarioId
            };

            const aluno = await this.repository.atualizar(id, dados);

            if (aluno.length === 0) {
                return res.status(404).json({
                    mensagem: "Aluno não encontrado"
                });
            }

            return res.status(200).json(aluno[0]);
        } catch (error) {
            return next(error);
        }
    }

    // PATCH - ATUALIZAR PARCIALMENTE UM ALUNO
    atualizarParcialmente = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = req.params;
            const { name } = req.body;

            if (typeof id !== "string") {
                return res.status(400).json({
                    mensagem: "ID inválido"
                });
            }

            if (!name) {
                return res.status(400).json({
                    mensagem: "Informe o nome para atualização"
                });
            }

            const aluno = await this.repository.atualizarParcial(id, {
                name
            });

            if (!aluno || aluno.length === 0) {
                return res.status(404).json({
                    mensagem: "Aluno não encontrado"
                });
            }

            return res.status(200).json(aluno[0]);
        } catch (error) {
            return next(error);
        }
    }

    // DELETE - DELETAR ALUNO
    deletar = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = req.params;

            if (typeof id !== "string") {
                return res.status(400).json({
                    mensagem: "ID inválido"
                });
            }

            const deletado = await this.repository.deletar(id);

            if (!deletado) {
                return res.status(404).json({
                    mensagem: "Aluno não encontrado"
                });
            }

            return res.status(200).json({
                mensagem: "Aluno deletado com sucesso"
            });
        } catch (error) {
            return next(error);
        }
    }
}

export default AlunosController;
