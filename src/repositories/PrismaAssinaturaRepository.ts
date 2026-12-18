
import prisma from "../config/prismaClient.js";
import type {
    AssinaturaDTO,
    FiltroAssinaturaDTO,
    IAssinaturaRepository
} from "./IAssinaturaRepository.js";

class PrismaAssinaturaRepository implements IAssinaturaRepository {

    async listar(): Promise<any[]> {
        return await prisma.assinatura.findMany({ include: { academia: true } });
    }

    async buscarPorId(id: string): Promise<any | null> {
        return await prisma.assinatura.findUnique({
            where: { id: Number(id) },
            include: { academia: true }
        });
    }

    async buscarPorFiltro(filtros: FiltroAssinaturaDTO): Promise<any[]> {
        const where: {
            usuarioId?: string;
            academiaId?: number;
            ativa?: boolean;
        } = {};

        if (filtros.usuarioId) where.usuarioId = filtros.usuarioId;
        if (filtros.academiaId !== undefined) where.academiaId = filtros.academiaId;
        if (filtros.ativa !== undefined) where.ativa = filtros.ativa;

        return await prisma.assinatura.findMany({
            where,
            include: { academia: true }
        });
    }

    async cadastrar(dados: AssinaturaDTO): Promise<any[]> {
        const nova = await prisma.assinatura.create({ data: dados });
        return [nova];
    }

    async atualizarParcial(
        id: string,
        dados: Partial<AssinaturaDTO>
    ): Promise<any[] | null> {
        const assinatura = await prisma.assinatura.update({
            where: { id: Number(id) },
            data: dados
        });
        return [assinatura];
    }

    async deletar(id: string): Promise<boolean> {
        const deleted = await prisma.assinatura.delete({
            where: { id: Number(id) }
        });
        return deleted !== null;
    }
}

export default PrismaAssinaturaRepository;
