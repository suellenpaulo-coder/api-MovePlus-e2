
import type { Request, Response, NextFunction } from "express";

import type { ITreinoRepository } from "../repositories/ITreinoRepository.js";
import type { IItemTreinoRepository } from "../repositories/IItemTreinoRepository.js";
import type { IAlunoRepository } from "../repositories/IAlunoRepository.js";
import type { IExercicioRepository } from "../repositories/IExercicioRepository.js";
import { AppError } from "../errors/appErrors.js";

class TreinoController {

    private treinoRepository: ITreinoRepository;
    private itemTreinoRepository: IItemTreinoRepository;
    private alunoRepository: IAlunoRepository;
    private exercicioRepository: IExercicioRepository;

    constructor(
        treinoRepository: ITreinoRepository,
        itemTreinoRepository: IItemTreinoRepository,
        alunoRepository: IAlunoRepository,
        exercicioRepository: IExercicioRepository
    ) {
        this.treinoRepository = treinoRepository;
        this.itemTreinoRepository = itemTreinoRepository;
        this.alunoRepository = alunoRepository;
        this.exercicioRepository = exercicioRepository;
    }

    // DESCOBRE O ALUNO CORRESPONDENTE AO USUÁRIO AUTENTICADO
    // (NUNCA ACEITA alunoId ARBITRÁRIO VINDO DO CORPO DA REQUISIÇÃO)
    private async buscarAlunoDoUsuario(userId: string | undefined) {
        if (!userId) {
            throw new AppError(401, "Usuário não autenticado.");
        }

        const [aluno] = await this.alunoRepository.buscarPorFiltro({ usuarioId: userId });

        if (!aluno) {
            throw new AppError(403, "Este usuário não possui cadastro de aluno.");
        }

        return aluno;
    }

    // GARANTE QUE O TREINO EXISTE E PERTENCE AO USUÁRIO AUTENTICADO
    private async garantirPermissao(id: string, userId: string | undefined) {
        const treino = await this.treinoRepository.buscarPorId(id);

        if (!treino) {
            throw new AppError(404, "Treino não encontrado");
        }

        if (treino.usuarioId !== userId) {
            throw new AppError(
                403,
                "Você não tem permissão para acessar este treino."
            );
        }

        return treino;
    }

    // GET - LISTAR TREINOS DO USUÁRIO AUTENTICADO
    listar = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const treinos = await this.treinoRepository.buscarPorFiltro({
                ...(req.userId !== undefined ? { usuarioId: req.userId } : {})
            });

            return res.status(200).json(treinos);
        } catch (error) {
            return next(error);
        }
    }

    // GET - BUSCAR TREINO PELO ID (COM OS ITENS)
    buscar = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = req.params;

            if (typeof id !== "string") {
                return res.status(400).json({
                    mensagem: "ID do treino inválido"
                });
            }

            const treino = await this.garantirPermissao(id, req.userId);

            return res.status(200).json(treino);
        } catch (error) {
            return next(error);
        }
    }

    // POST - CRIAR TREINO COM OS EXERCÍCIOS ESCOLHIDOS
    cadastrar = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { itens } = req.body as {
                itens: {
                    exercicioId: number;
                    sets: number;
                    repetitions: number;
                    weight?: number;
                    notes?: string;
                }[];
            };

            const aluno = await this.buscarAlunoDoUsuario(req.userId);

            for (const item of itens) {
                const exercicio = await this.exercicioRepository.buscarPorId(
                    String(item.exercicioId)
                );

                if (!exercicio) {
                    return res.status(404).json({
                        mensagem: `Exercício ${item.exercicioId} não encontrado no catálogo`
                    });
                }
            }

            const [novoTreino] = await this.treinoRepository.cadastrar({
                alunoId: aluno.id!,
                usuarioId: req.userId!
            });

            for (const item of itens) {
                await this.itemTreinoRepository.cadastrar({
                    treinoId: novoTreino!.id!,
                    exercicioId: item.exercicioId,
                    sets: item.sets,
                    repetitions: item.repetitions,
                    ...(item.weight !== undefined ? { weight: item.weight } : {}),
                    ...(item.notes !== undefined ? { notes: item.notes } : {})
                });
            }

            const treinoCompleto = await this.treinoRepository.buscarPorId(
                String(novoTreino!.id)
            );

            return res.status(201).json(treinoCompleto);
        } catch (error) {
            return next(error);
        }
    }

    // PATCH - INICIAR UM ITEM DO TREINO
    iniciarItem = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { treinoId, itemId } = req.params;

            if (typeof treinoId !== "string" || typeof itemId !== "string") {
                return res.status(400).json({
                    mensagem: "ID do treino ou do item inválido"
                });
            }

            await this.garantirPermissao(treinoId, req.userId);

            const item = await this.itemTreinoRepository.buscarPorId(itemId);

            if (!item || item.treinoId !== Number(treinoId)) {
                return res.status(404).json({
                    mensagem: "Item de treino não encontrado"
                });
            }

            const atualizado = await this.itemTreinoRepository.atualizarParcial(
                itemId,
                { iniciadoEm: new Date() }
            );

            return res.status(200).json(atualizado?.[0]);
        } catch (error) {
            return next(error);
        }
    }

    // PATCH - FINALIZAR UM ITEM DO TREINO (E O TREINO, SE FOR O ÚLTIMO ITEM)
    finalizarItem = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { treinoId, itemId } = req.params;

            if (typeof treinoId !== "string" || typeof itemId !== "string") {
                return res.status(400).json({
                    mensagem: "ID do treino ou do item inválido"
                });
            }

            await this.garantirPermissao(treinoId, req.userId);

            const item = await this.itemTreinoRepository.buscarPorId(itemId);

            if (!item || item.treinoId !== Number(treinoId)) {
                return res.status(404).json({
                    mensagem: "Item de treino não encontrado"
                });
            }

            const atualizado = await this.itemTreinoRepository.atualizarParcial(
                itemId,
                { finalizadoEm: new Date() }
            );

            const itens = await this.itemTreinoRepository.buscarPorFiltro({
                treinoId: Number(treinoId)
            });

            const todosFinalizados = itens.every((item) => item.finalizadoEm);

            if (todosFinalizados) {
                await this.treinoRepository.atualizarParcial(treinoId, {
                    finalizadoEm: new Date()
                });
            }

            return res.status(200).json(atualizado?.[0]);
        } catch (error) {
            return next(error);
        }
    }

    // DELETE - DELETAR TREINO
    deletar = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = req.params;

            if (typeof id !== "string") {
                return res.status(400).json({
                    mensagem: "ID do treino inválido"
                });
            }

            await this.garantirPermissao(id, req.userId);

            const deletado = await this.treinoRepository.deletar(id);

            if (!deletado) {
                return res.status(404).json({
                    mensagem: "Treino não encontrado"
                });
            }

            return res.status(200).json({
                mensagem: "Treino deletado com sucesso"
            });
        } catch (error) {
            return next(error);
        }
    }
}

export default TreinoController;
