
import type { Request, Response, NextFunction } from "express";

import type {
    ExercicioDTO,
    FiltroExercicioDTO,
    IExercicioRepository
} from "../repositories/IExercicioRepository.js";
import type { IAlunoRepository } from "../repositories/IAlunoRepository.js";
import { AppError } from "../errors/appErrors.js";

class ExerciciosController {

    private repository: IExercicioRepository;
    private alunoRepository: IAlunoRepository;

    constructor(repository: IExercicioRepository, alunoRepository: IAlunoRepository) {
        this.repository = repository;
        this.alunoRepository = alunoRepository;
    }

    // GARANTE QUE O EXERCÍCIO EXISTE E PERTENCE AO USUÁRIO AUTENTICADO
    // (EXERCÍCIOS SEM DONO REGISTRADO, DE ANTES DESSA REGRA, NÃO SÃO BLOQUEADOS)
    private async garantirPermissao(id: string, userId: string | undefined) {
        const exercicio = await this.repository.buscarPorId(id);

        if (!exercicio) {
            throw new AppError(404, "Exercício não encontrado");
        }

        if (exercicio.userId && exercicio.userId !== userId) {
            throw new AppError(
                403,
                "Você não tem permissão para alterar este exercício."
            );
        }

        return exercicio;
    }

    // GET - LISTAR TODOS OS EXERCÍCIOS
    listar = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const listaExercicios = await this.repository.listar();

            return res.status(200).json(listaExercicios);
        } catch (error) {
            return next(error);
        }
    }

    // GET - LISTAR EXERCÍCIOS DE UM ALUNO
    listarPorAluno = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { alunoId } = req.params;

            if (typeof alunoId !== "string") {
                return res.status(400).json({
                    mensagem: "ID do aluno inválido"
                });
            }

            const aluno = await this.alunoRepository.buscarPorId(alunoId);

            if (!aluno) {
                return res.status(404).json({
                    mensagem: "Aluno não encontrado"
                });
            }

            const exercicios = await this.repository.buscarPorFiltro({
                alunoId: Number(alunoId)
            });

            return res.status(200).json(exercicios);
        } catch (error) {
            return next(error);
        }
    }

    // GET - FILTRAR EXERCÍCIOS POR CRITÉRIOS OPCIONAIS (QUERY STRING)
    buscarPorFiltro = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { name, muscleGroup, alunoId } = req.query;

            const filtro: FiltroExercicioDTO = {};

            if (name) filtro.name = String(name);
            if (muscleGroup) filtro.muscleGroup = String(muscleGroup);
            if (alunoId) filtro.alunoId = Number(alunoId);

            const exercicios = await this.repository.buscarPorFiltro(filtro);

            return res.status(200).json(exercicios);
        } catch (error) {
            return next(error);
        }
    }

    // GET - BUSCAR EXERCÍCIO PELO ID
    buscar = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = req.params;

            if (typeof id !== "string") {
                return res.status(400).json({
                    mensagem: "ID do exercício inválido"
                });
            }

            const exercicio = await this.repository.buscarPorId(id);

            if (!exercicio) {
                return res.status(404).json({
                    mensagem: "Exercício não encontrado"
                });
            }

            return res.status(200).json(exercicio);
        } catch (error) {
            return next(error);
        }
    }

    // POST - REGISTRAR EXERCÍCIO
    cadastrar = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const {
                alunoId,
                name,
                muscleGroup,
                date,
                sets,
                repetitions,
                weight,
                notes
            } = req.body;

            const aluno = await this.alunoRepository.buscarPorId(String(alunoId));

            if (!aluno) {
                return res.status(404).json({
                    mensagem: "Aluno não encontrado"
                });
            }

            // O ID É GERADO AUTOMATICAMENTE PELO BANCO DE DADOS, E O DONO
            // DO EXERCÍCIO É SEMPRE O USUÁRIO AUTENTICADO (NUNCA O CORPO DA REQUISIÇÃO)
            const dados: ExercicioDTO = {
                alunoId: Number(alunoId),
                name,
                muscleGroup,
                date: date ? new Date(date) : new Date(),
                sets: Number(sets),
                repetitions: Number(repetitions),
                ...(req.userId !== undefined ? { userId: req.userId } : {}),
                ...(weight !== undefined && weight !== null
                    ? { weight: Number(weight) }
                    : {}),
                ...(notes !== undefined ? { notes } : {})
            };

            const novoExercicio = await this.repository.cadastrar(dados);

            return res.status(201).json(novoExercicio[0]);
        } catch (error) {
            return next(error);
        }
    }

    // PUT - ATUALIZAR EXERCÍCIO COMPLETAMENTE
    atualizar = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = req.params;
            const dados = req.body;

            if (typeof id !== "string") {
                return res.status(400).json({
                    mensagem: "ID do exercício inválido"
                });
            }

            if (
                !dados.alunoId ||
                !dados.name ||
                !dados.muscleGroup ||
                !dados.sets ||
                !dados.repetitions
            ) {
                return res.status(400).json({
                    mensagem: "Informe os dados obrigatórios do exercício"
                });
            }

            await this.garantirPermissao(id, req.userId);

            const aluno = await this.alunoRepository.buscarPorId(String(dados.alunoId));

            if (!aluno) {
                return res.status(404).json({
                    mensagem: "Aluno não encontrado"
                });
            }

            const exercicioDados: ExercicioDTO = {
                id: Number(id),
                alunoId: Number(dados.alunoId),
                name: dados.name,
                muscleGroup: dados.muscleGroup,
                date: dados.date ? new Date(dados.date) : new Date(),
                sets: Number(dados.sets),
                repetitions: Number(dados.repetitions),
                ...(dados.weight !== undefined && dados.weight !== null
                    ? { weight: Number(dados.weight) }
                    : {}),
                ...(dados.notes !== undefined
                    ? { notes: dados.notes }
                    : {})
            };

            const exercicio = await this.repository.atualizar(
                id,
                exercicioDados
            );

            if (exercicio.length === 0) {
                return res.status(404).json({
                    mensagem: "Exercício não encontrado"
                });
            }

            return res.status(200).json(exercicio[0]);
        } catch (error) {
            return next(error);
        }
    }

    // PATCH - ATUALIZAR EXERCÍCIO PARCIALMENTE
    atualizarParcialmente = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const { id } = req.params;
            const dados = req.body;

            if (typeof id !== "string") {
                return res.status(400).json({
                    mensagem: "ID do exercício inválido"
                });
            }

            await this.garantirPermissao(id, req.userId);

            const camposPermitidos = [
                "alunoId",
                "name",
                "muscleGroup",
                "date",
                "sets",
                "repetitions",
                "weight",
                "notes"
            ];

            const atualizacoes = Object.fromEntries(
                Object.entries(dados).filter(([campo]) =>
                    camposPermitidos.includes(campo)
                )
            ) as Record<string, unknown>;

            if (Object.keys(atualizacoes).length === 0) {
                return res.status(400).json({
                    mensagem: "Nenhum campo válido foi informado"
                });
            }

            if (atualizacoes.alunoId !== undefined) {
                const aluno = await this.alunoRepository.buscarPorId(
                    String(atualizacoes.alunoId)
                );

                if (!aluno) {
                    return res.status(404).json({
                        mensagem: "Aluno não encontrado"
                    });
                }

                atualizacoes.alunoId = Number(atualizacoes.alunoId);
            }

            if (atualizacoes.date !== undefined) {
                atualizacoes.date = new Date(String(atualizacoes.date));
            }

            if (atualizacoes.sets !== undefined) {
                atualizacoes.sets = Number(atualizacoes.sets);
            }

            if (atualizacoes.repetitions !== undefined) {
                atualizacoes.repetitions = Number(atualizacoes.repetitions);
            }

            if (atualizacoes.weight !== undefined) {
                atualizacoes.weight = Number(atualizacoes.weight);
            }

            const exercicio = await this.repository.atualizarParcial(
                id,
                atualizacoes as Partial<ExercicioDTO>
            );

            if (!exercicio || exercicio.length === 0) {
                return res.status(404).json({
                    mensagem: "Exercício não encontrado"
                });
            }

            return res.status(200).json(exercicio[0]);
        } catch (error) {
            return next(error);
        }
    }

    // DELETE - DELETAR EXERCÍCIO
    deletar = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = req.params;

            if (typeof id !== "string") {
                return res.status(400).json({
                    mensagem: "ID do exercício inválido"
                });
            }

            await this.garantirPermissao(id, req.userId);

            const deletado = await this.repository.deletar(id);

            if (!deletado) {
                return res.status(404).json({
                    mensagem: "Exercício não encontrado"
                });
            }

            return res.status(200).json({
                mensagem: "Exercício deletado com sucesso"
            });
        } catch (error) {
            return next(error);
        }
    }
}

export default ExerciciosController;
