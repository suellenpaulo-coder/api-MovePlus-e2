
import Assinatura from "../models/assinatura.js";

import type {
    AssinaturaDTO,
    FiltroAssinaturaDTO,
    IAssinaturaRepository
} from "./IAssinaturaRepository.js";

class MongoAssinaturaRepository implements IAssinaturaRepository {

    async listar(): Promise<any[]> {
        return await Assinatura.find({});
    }

    async buscarPorId(id: string): Promise<any | null> {
        return await Assinatura.findOne({ id: Number(id) });
    }

    async buscarPorFiltro(filtros: FiltroAssinaturaDTO): Promise<any[]> {
        return await Assinatura.find(filtros);
    }

    async cadastrar(dados: AssinaturaDTO): Promise<any[]> {
        const nova = await Assinatura.create(dados);
        return [nova];
    }

    async atualizarParcial(
        id: string,
        dados: Partial<AssinaturaDTO>
    ): Promise<any[] | null> {
        const assinatura = await Assinatura.findOneAndUpdate(
            { id: Number(id) },
            { $set: dados },
            { new: true, runValidators: true }
        );

        return assinatura ? [assinatura] : null;
    }

    async deletar(id: string): Promise<boolean> {
        const assinatura = await Assinatura.findOneAndDelete({
            id: Number(id)
        });

        return assinatura !== null;
    }
}

export default MongoAssinaturaRepository;
