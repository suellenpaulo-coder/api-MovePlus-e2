
import prisma from "../config/prismaClient.js";
import type {
    ItemTreinoDTO,
    FiltroItemTreinoDTO,
    IItemTreinoRepository
} from "./IItemTreinoRepository.js";

class PrismaItemTreinoRepository implements IItemTreinoRepository {

    async listar(): Promise<any[]> {
        return await prisma.itemTreino.findMany({ include: { exercicio: true } });
    }

    async buscarPorId(id: string): Promise<any | null> {
        return await prisma.itemTreino.findUnique({
            where: { id: Number(id) },
            include: { exercicio: true }
        });
    }

    async buscarPorFiltro(filtros: FiltroItemTreinoDTO): Promise<any[]> {
        const where: { treinoId?: number } = {};

        if (filtros.treinoId !== undefined) where.treinoId = filtros.treinoId;

        return await prisma.itemTreino.findMany({
            where,
            include: { exercicio: true }
        });
    }

    async cadastrar(dados: ItemTreinoDTO): Promise<any[]> {
        const novoItem = await prisma.itemTreino.create({ data: dados });
        return [novoItem];
    }

    async atualizarParcial(
        id: string,
        dados: Partial<ItemTreinoDTO>
    ): Promise<any[] | null> {
        const item = await prisma.itemTreino.update({
            where: { id: Number(id) },
            data: dados
        });
        return [item];
    }

    async deletar(id: string): Promise<boolean> {
        const deleted = await prisma.itemTreino.delete({
            where: { id: Number(id) }
        });
        return deleted !== null;
    }
}

export default PrismaItemTreinoRepository;
