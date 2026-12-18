
import Treino from "../models/treino.js";

import type {
    TreinoDTO,
    FiltroTreinoDTO,
    ITreinoRepository
} from "./ITreinoRepository.js";

class MongoTreinoRepository implements ITreinoRepository {

    async listar(): Promise<any[]> {
        return await Treino.find({});
    }

    async buscarPorId(id: string): Promise<any | null> {
        return await Treino.findOne({ id: Number(id) });
    }

    async buscarPorFiltro(filtros: FiltroTreinoDTO): Promise<any[]> {
        return await Treino.find(filtros);
    }

    async cadastrar(dados: TreinoDTO): Promise<any[]> {
        const novoTreino = await Treino.create(dados);
        return [novoTreino];
    }

    async atualizarParcial(
        id: string,
        dados: Partial<TreinoDTO>
    ): Promise<any[] | null> {
        const treino = await Treino.findOneAndUpdate(
            { id: Number(id) },
            { $set: dados },
            { new: true, runValidators: true }
        );

        return treino ? [treino] : null;
    }

    async deletar(id: string): Promise<boolean> {
        const treino = await Treino.findOneAndDelete({
            id: Number(id)
        });

        return treino !== null;
    }
}

export default MongoTreinoRepository;
