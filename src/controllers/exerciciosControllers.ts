
import type { Request, Response, NextFunction } from "express";

import type {
    ExercicioDTO,
    FiltroExercicioDTO,
    IExercicioRepository
} from "../repositories/IExercicioRepository.js";

class ExerciciosController {

    private repository: IExercicioRepository;

    constructor(repository: IExercicioRepository) {
        this.repository = repository;
    }

    // GET - LISTAR CATÁLOGO DE EXERCÍCIOS
    listar = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const listaExercicios = await this.repository.listar();

            return res.status(200).json(listaExercicios);
        } catch (error) {
            return next(error);
        }
    }

    // GET - FILTRAR EXERCÍCIOS POR CRITÉRIOS OPCIONAIS (QUERY STRING)
    buscarPorFiltro = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { name, muscleGroup } = req.query;

            const filtro: FiltroExercicioDTO = {};

            if (name) filtro.name = String(name);
            if (muscleGroup) filtro.muscleGroup = String(muscleGroup);

            const exercicios = await this.repository.buscarPorFiltro(filtro);

            return res.status(200).json(exercicios);
        } catch (error) {
            return next(error);
        }
    }

    // GET - BUSCAR EXERCÍCIO DO CATÁLOGO PELO ID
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

    // POST - CADASTRAR TIPO DE EXERCÍCIO NO CATÁLOGO
    cadastrar = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { name, muscleGroup } = req.body;

            const dados: ExercicioDTO = { name, muscleGroup };

            const novoExercicio = await this.repository.cadastrar(dados);

            return res.status(201).json(novoExercicio[0]);
        } catch (error) {
            return next(error);
        }
    }

    // PUT - ATUALIZAR EXERCÍCIO DO CATÁLOGO COMPLETAMENTE
    atualizar = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = req.params;
            const { name, muscleGroup } = req.body;

            if (typeof id !== "string") {
                return res.status(400).json({
                    mensagem: "ID do exercício inválido"
                });
            }

            const dados: ExercicioDTO = { name, muscleGroup };

            const exercicio = await this.repository.atualizar(id, dados);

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

    // PATCH - ATUALIZAR EXERCÍCIO DO CATÁLOGO PARCIALMENTE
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

            const camposPermitidos = ["name", "muscleGroup"];

            const atualizacoes = Object.fromEntries(
                Object.entries(dados).filter(([campo]) =>
                    camposPermitidos.includes(campo)
                )
            ) as Partial<ExercicioDTO>;

            if (Object.keys(atualizacoes).length === 0) {
                return res.status(400).json({
                    mensagem: "Nenhum campo válido foi informado"
                });
            }

            const exercicio = await this.repository.atualizarParcial(
                id,
                atualizacoes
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

    // DELETE - DELETAR EXERCÍCIO DO CATÁLOGO
    deletar = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = req.params;

            if (typeof id !== "string") {
                return res.status(400).json({
                    mensagem: "ID do exercício inválido"
                });
            }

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
