
import type { Request, Response, NextFunction } from "express";

import type {
    AcademiaDTO,
    FiltroAcademiaDTO,
    IAcademiaRepository
} from "../repositories/IAcademiaRepository.js";

const camposAcademia = [
    "name",
    "plans",
    "activities",
    "phone",
    "description",
    "cnpj",
    "email",
    "address",
    "openingHours",
    "isActive",
    "modalities",
    "capacity",
    "usuarioId"
] as const;

class AcademiaController {

    private repository: IAcademiaRepository;

    constructor(repository: IAcademiaRepository) {
        this.repository = repository;
    }

    // GET - LISTAR TODAS AS ACADEMIAS
    listar = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const academias = await this.repository.listar();

            return res.status(200).json(academias);
        } catch (error) {
            return next(error);
        }
    }

    // GET - BUSCAR ACADEMIA PELO ID
    buscar = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = req.params;
            const numeroId = Number(id);

            if (
                typeof id !== "string" ||
                !Number.isInteger(numeroId) ||
                numeroId <= 0
            ) {
                return res.status(400).json({
                    mensagem: "ID inválido."
                });
            }

            const academia = await this.repository.buscarPorId(id);

            if (!academia) {
                return res.status(404).json({
                    mensagem: "Academia não encontrada."
                });
            }

            return res.status(200).json(academia);
        } catch (error) {
            return next(error);
        }
    }

    // GET - FILTRAR ACADEMIAS POR CRITÉRIOS OPCIONAIS (QUERY STRING)
    buscarPorFiltro = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { name, email, cnpj } = req.query;

            const filtro: FiltroAcademiaDTO = {};

            if (name) filtro.name = String(name);
            if (email) filtro.email = String(email);
            if (cnpj) filtro.cnpj = String(cnpj);

            const academias = await this.repository.buscarPorFiltro(filtro);

            return res.status(200).json(academias);
        } catch (error) {
            return next(error);
        }
    }

    // POST - CADASTRAR ACADEMIA
    cadastrar = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dados = req.body;

            if (!dados || typeof dados !== "object" || Array.isArray(dados)) {
                return res.status(400).json({
                    mensagem: "Envie os dados da academia em formato JSON."
                });
            }

            const camposObrigatorios = camposAcademia;

            for (const campo of camposObrigatorios) {
                if (dados[campo] === undefined || dados[campo] === null) {
                    return res.status(400).json({
                        mensagem: `O campo ${campo} é obrigatório.`
                    });
                }
            }

            const dadosPermitidos = Object.fromEntries(
                Object.entries(dados).filter(([campo]) =>
                    camposAcademia.includes(
                        campo as typeof camposAcademia[number]
                    )
                )
            );

            // O ID É GERADO AUTOMATICAMENTE PELO BANCO DE DADOS
            const novaAcademia: AcademiaDTO = dadosPermitidos as unknown as AcademiaDTO;

            const resultado = await this.repository.cadastrar(novaAcademia);

            return res.status(201).json({
                mensagem: "Academia cadastrada com sucesso!",
                academia: resultado[0]
            });
        } catch (error) {
            return next(error);
        }
    }

    // PUT - ATUALIZAR TODOS OS DADOS DA ACADEMIA
    atualizar = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = req.params;
            const numeroId = Number(id);

            if (
                typeof id !== "string" ||
                !Number.isInteger(numeroId) ||
                numeroId <= 0
            ) {
                return res.status(400).json({
                    mensagem: "ID inválido."
                });
            }

            const dados = req.body;

            if (!dados || typeof dados !== "object" || Array.isArray(dados)) {
                return res.status(400).json({
                    mensagem: "Envie os dados em formato JSON."
                });
            }

            for (const campo of camposAcademia) {
                if (dados[campo] === undefined || dados[campo] === null) {
                    return res.status(400).json({
                        mensagem: `O campo ${campo} é obrigatório para atualização completa.`
                    });
                }
            }

            const atualizacao = Object.fromEntries(
                camposAcademia.map(campo => [campo, dados[campo]])
            );

            const dadosAtualizados: AcademiaDTO = {
                ...atualizacao,
                id: numeroId
            } as AcademiaDTO;

            const resultado = await this.repository.atualizar(
                id,
                dadosAtualizados
            );

            if (resultado.length === 0) {
                return res.status(404).json({
                    mensagem: "Academia não encontrada."
                });
            }

            return res.status(200).json({
                mensagem: "Academia atualizada com sucesso!",
                academia: resultado[0]
            });
        } catch (error) {
            return next(error);
        }
    }

    // PATCH - ATUALIZAR PARCIALMENTE A ACADEMIA
    atualizarParcialmente = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = req.params;
            const numeroId = Number(id);

            if (
                typeof id !== "string" ||
                !Number.isInteger(numeroId) ||
                numeroId <= 0
            ) {
                return res.status(400).json({
                    mensagem: "ID inválido."
                });
            }

            const dados = req.body;

            if (!dados || typeof dados !== "object" || Array.isArray(dados)) {
                return res.status(400).json({
                    mensagem: "Envie os dados em formato JSON."
                });
            }

            const atualizacao = Object.fromEntries(
                Object.entries(dados).filter(([campo]) =>
                    camposAcademia.includes(
                        campo as typeof camposAcademia[number]
                    )
                )
            ) as Partial<AcademiaDTO>;

            if (Object.keys(atualizacao).length === 0) {
                return res.status(400).json({
                    mensagem: "Informe pelo menos um campo válido para atualizar."
                });
            }

            const academiaAtualizada =
                await this.repository.atualizarParcial(id, atualizacao);

            if (!academiaAtualizada || academiaAtualizada.length === 0) {
                return res.status(404).json({
                    mensagem: "Academia não encontrada."
                });
            }

            return res.status(200).json({
                mensagem: "Academia atualizada parcialmente!",
                academia: academiaAtualizada[0]
            });
        } catch (error) {
            return next(error);
        }
    }

    // DELETE - EXCLUIR ACADEMIA
    deletar = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = req.params;
            const numeroId = Number(id);

            if (
                typeof id !== "string" ||
                !Number.isInteger(numeroId) ||
                numeroId <= 0
            ) {
                return res.status(400).json({
                    mensagem: "ID inválido."
                });
            }

            const excluida = await this.repository.deletar(id);

            if (!excluida) {
                return res.status(404).json({
                    mensagem: "Academia não encontrada."
                });
            }

            return res.status(200).json({
                mensagem: "Academia excluída com sucesso!"
            });
        } catch (error) {
            return next(error);
        }
    }
}

export default AcademiaController;
