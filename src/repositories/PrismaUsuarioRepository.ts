
import prisma from "../config/prismaClient.js";

import type {
    IUsuarioRepository,
    UsuarioDTO,
    NovoUsuarioDTO,
    FiltroUsuarioDTO
} from "./IUsuarioRepository.js";

export default class PrismaUsuarioRepository implements IUsuarioRepository {

    async listar(): Promise<UsuarioDTO[]> {
        return await prisma.usuario.findMany();
    }

    async buscarPorId(id: string): Promise<UsuarioDTO | null> {
        return await prisma.usuario.findUnique({
            where: { id }
        });
    }

    async buscarPorEmail(email: string): Promise<UsuarioDTO | null> {
        return await prisma.usuario.findUnique({
            where: {
                email: email.trim().toLowerCase()
            }
        });
    }

    async buscarPorFiltro(
        filtros: FiltroUsuarioDTO
    ): Promise<UsuarioDTO[]> {
        return await prisma.usuario.findMany({
            where: {
                ...(filtros.nome && {
                    nome: {
                        contains: filtros.nome,
                        mode: "insensitive"
                    }
                }),
                ...(filtros.email && {
                    email: {
                        contains: filtros.email,
                        mode: "insensitive"
                    }
                })
            }
        });
    }

    async cadastrar(dados: NovoUsuarioDTO): Promise<UsuarioDTO[]> {
        const usuario = await prisma.usuario.create({
            data: dados
        });

        return [usuario];
    }

    async atualizar(
        id: string,
        dados: Partial<NovoUsuarioDTO>
    ): Promise<UsuarioDTO[]> {
        const resultado = await prisma.usuario.updateMany({
            where: { id },
            data: dados
        });

        if (resultado.count === 0) {
            return [];
        }

        const usuario = await prisma.usuario.findUnique({
            where: { id }
        });

        return usuario ? [usuario] : [];
    }

    async atualizarParcial(
        id: string,
        dados: Partial<NovoUsuarioDTO>
    ): Promise<UsuarioDTO[] | null> {
        const resultado = await prisma.usuario.updateMany({
            where: { id },
            data: dados
        });

        if (resultado.count === 0) {
            return null;
        }

        const usuario = await prisma.usuario.findUnique({
            where: { id }
        });

        return usuario ? [usuario] : null;
    }

    async deletar(id: string): Promise<boolean> {
        const resultado = await prisma.usuario.deleteMany({
            where: { id }
        });

        return resultado.count > 0;
    }
}
