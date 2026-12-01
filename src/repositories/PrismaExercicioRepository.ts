
import prisma from "../config/prismaClient.js";
import type {
    ExercicioDTO,
    FiltroExercicioDTO,
    IExercicioRepository
} from "./IExercicioRepository.js";

class PrismaExercicioRepository implements IExercicioRepository {

    async listar(): Promise<any[]> {
        return await prisma.exercicio.findMany();
    }

    async buscarPorId(id: string): Promise<any | null> {
        return await prisma.exercicio.findUnique({ where: { id: Number(id) } });
    }

    async buscarPorFiltro(filtros: FiltroExercicioDTO): Promise<any[]> {
        const where: {
            alunoId?: number;
            name?: { contains: string; mode: "insensitive" };
            muscleGroup?: { contains: string; mode: "insensitive" };
        } = {};

        if (filtros.alunoId !== undefined) where.alunoId = filtros.alunoId;
        if (filtros.name) where.name = { contains: filtros.name, mode: "insensitive" };
        if (filtros.muscleGroup) where.muscleGroup = { contains: filtros.muscleGroup, mode: "insensitive" };

        return await prisma.exercicio.findMany({ where });
    }

    async cadastrar(dados: ExercicioDTO): Promise<any[]> {
        const novo = await prisma.exercicio.create({ data: dados });
        return [novo];
    }

    async atualizar(id: string, dados: ExercicioDTO): Promise<any[]> {
        const exercicio = await prisma.exercicio.update({
            where: { id: Number(id) },
            data: dados
        });
        return [exercicio];
    }

    async atualizarParcial(
        id: string,
        dados: Partial<ExercicioDTO>
    ): Promise<any[] | null> {
        const exercicio = await prisma.exercicio.update({
            where: { id: Number(id) },
            data: dados
        });
        return [exercicio];
    }

    async deletar(id: string): Promise<boolean> {
        const deleted = await prisma.exercicio.delete({
            where: { id: Number(id) }
        });
        return deleted !== null;
    }
}

export default PrismaExercicioRepository;
