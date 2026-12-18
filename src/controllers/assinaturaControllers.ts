
import type { Request, Response, NextFunction } from "express";

import type { IAssinaturaRepository } from "../repositories/IAssinaturaRepository.js";
import type { IAcademiaRepository } from "../repositories/IAcademiaRepository.js";
import { AppError } from "../errors/appErrors.js";

class AssinaturaController {

    private repository: IAssinaturaRepository;
    private academiaRepository: IAcademiaRepository;

    constructor(
        repository: IAssinaturaRepository,
        academiaRepository: IAcademiaRepository
    ) {
        this.repository = repository;
        this.academiaRepository = academiaRepository;
    }

    // GARANTE QUE A ASSINATURA EXISTE E PERTENCE AO USUÁRIO AUTENTICADO
    private async garantirPermissao(id: string, userId: string | undefined) {
        const assinatura = await this.repository.buscarPorId(id);

        if (!assinatura) {
            throw new AppError(404, "Assinatura não encontrada");
        }

        if (assinatura.usuarioId !== userId) {
            throw new AppError(
                403,
                "Você não tem permissão para acessar esta assinatura."
            );
        }

        return assinatura;
    }

    // GET - LISTAR ASSINATURAS DO USUÁRIO AUTENTICADO
    listar = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const assinaturas = await this.repository.buscarPorFiltro({
                ...(req.userId !== undefined ? { usuarioId: req.userId } : {})
            });

            return res.status(200).json(assinaturas);
        } catch (error) {
            return next(error);
        }
    }

    // GET - BUSCAR ASSINATURA PELO ID
    buscar = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = req.params;

            if (typeof id !== "string") {
                return res.status(400).json({
                    mensagem: "ID da assinatura inválido"
                });
            }

            const assinatura = await this.garantirPermissao(id, req.userId);

            return res.status(200).json(assinatura);
        } catch (error) {
            return next(error);
        }
    }

    // POST - ASSINAR UM PLANO DE UMA ACADEMIA
    cadastrar = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { academiaId, tipoPlano } = req.body;

            const academia = await this.academiaRepository.buscarPorId(
                String(academiaId)
            );

            if (!academia) {
                return res.status(404).json({
                    mensagem: "Academia não encontrada"
                });
            }

            const novaAssinatura = await this.repository.cadastrar({
                usuarioId: req.userId!,
                academiaId: Number(academiaId),
                tipoPlano
            });

            return res.status(201).json(novaAssinatura[0]);
        } catch (error) {
            return next(error);
        }
    }

    // PATCH - ATUALIZAR ASSINATURA (EX. CANCELAR)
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
                    mensagem: "ID da assinatura inválido"
                });
            }

            await this.garantirPermissao(id, req.userId);

            const camposPermitidos = ["ativa", "dataFim"];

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

            const assinatura = await this.repository.atualizarParcial(
                id,
                atualizacoes
            );

            if (!assinatura || assinatura.length === 0) {
                return res.status(404).json({
                    mensagem: "Assinatura não encontrada"
                });
            }

            return res.status(200).json(assinatura[0]);
        } catch (error) {
            return next(error);
        }
    }

    // DELETE - CANCELAR/REMOVER ASSINATURA
    deletar = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = req.params;

            if (typeof id !== "string") {
                return res.status(400).json({
                    mensagem: "ID da assinatura inválido"
                });
            }

            await this.garantirPermissao(id, req.userId);

            const deletado = await this.repository.deletar(id);

            if (!deletado) {
                return res.status(404).json({
                    mensagem: "Assinatura não encontrada"
                });
            }

            return res.status(200).json({
                mensagem: "Assinatura removida com sucesso"
            });
        } catch (error) {
            return next(error);
        }
    }
}

export default AssinaturaController;
