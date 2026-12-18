
import prisma from "../config/prismaClient.js";
import type {
    TreinoDTO,
    FiltroTreinoDTO,
    ITreinoRepository
} from "./ITreinoRepository.js";

class PrismaTreinoRepository implements ITreinoRepository {

    async listar(): Promise<any[]> {
        return await prisma.treino.findMany({ include: { itens: true } });
    }

    async buscarPorId(id: string): Promise<any | null> {
        return await prisma.treino.findUnique({
            where: { id: Number(id) },
            include: { itens: { include: { exercicio: true } } }
        });
    }

    async buscarPorFiltro(filtros: FiltroTreinoDTO): Promise<any[]> {
        const where: {
            alunoId?: number;
            usuarioId?: string;
        } = {};

        if (filtros.alunoId !== undefined) where.alunoId = filtros.alunoId;
        if (filtros.usuarioId) where.usuarioId = filtros.usuarioId;

        return await prisma.treino.findMany({
            where,
            include: { itens: { include: { exercicio: true } } }
        });
    }

    async cadastrar(dados: TreinoDTO): Promise<any[]> {
        const novoTreino = await prisma.treino.create({ data: dados });
        return [novoTreino];
    }

    async atualizarParcial(
        id: string,
        dados: Partial<TreinoDTO>
    ): Promise<any[] | null> {
        const treino = await prisma.treino.update({
            where: { id: Number(id) },
            data: dados
        });
        return [treino];
    }

    async deletar(id: string): Promise<boolean> {
        const deleted = await prisma.treino.delete({
            where: { id: Number(id) }
        });
        return deleted !== null;
    }
}

export default PrismaTreinoRepository;
