
import Usuario from "../models/usuarios.js";

import type {
    IUsuarioRepository,
    UsuarioDTO,
    NovoUsuarioDTO,
    FiltroUsuarioDTO
} from "./IUsuarioRepository.js";

export default class MongoUsuarioRepository implements IUsuarioRepository {

    async listar(): Promise<UsuarioDTO[]> {
        return await Usuario.find().lean() as UsuarioDTO[];
    }

    async buscarPorId(id: string): Promise<UsuarioDTO | null> {
        const usuario = await (Usuario as any)
            .findOne({ id })
            .lean();

        return usuario as UsuarioDTO | null;
    }

    async buscarPorEmail(email: string): Promise<UsuarioDTO | null> {
        const usuario = await (Usuario as any).findOne({
            email: email.trim().toLowerCase()
        }).lean();

        return usuario as UsuarioDTO | null;
    }

    async buscarPorFiltro(
        filtros: FiltroUsuarioDTO
    ): Promise<UsuarioDTO[]> {
        const consulta: any = {};

        if (filtros.nome) {
            consulta.nome = {
                $regex: filtros.nome,
                $options: "i"
            };
        }

        if (filtros.email) {
            consulta.email = {
                $regex: filtros.email,
                $options: "i"
            };
        }

        return await Usuario.find(consulta).lean() as UsuarioDTO[];
    }

    async cadastrar(dados: NovoUsuarioDTO): Promise<UsuarioDTO[]> {
        const usuario = await Usuario.create(dados);

        return [usuario.toObject() as UsuarioDTO];
    }

    async atualizar(
        id: string,
        dados: Partial<NovoUsuarioDTO>
    ): Promise<UsuarioDTO[]> {
        const usuario = await (Usuario as any).findOneAndUpdate(
            { id },
            { $set: dados },
            {
                new: true,
                runValidators: true
            }
        ).lean();

        return usuario ? [usuario as UsuarioDTO] : [];
    }

    async atualizarParcial(
        id: string,
        dados: Partial<NovoUsuarioDTO>
    ): Promise<UsuarioDTO[] | null> {
        const usuario = await (Usuario as any).findOneAndUpdate(
            { id },
            { $set: dados },
            {
                new: true,
                runValidators: true
            }
        ).lean();

        return usuario ? [usuario as UsuarioDTO] : null;
    }

    async deletar(id: string): Promise<boolean> {
        const resultado = await Usuario.deleteOne({ id } as any);

        return resultado.deletedCount > 0;
    }
}
