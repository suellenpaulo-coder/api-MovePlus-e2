
import ItemTreino from "../models/itemTreino.js";

import type {
    ItemTreinoDTO,
    FiltroItemTreinoDTO,
    IItemTreinoRepository
} from "./IItemTreinoRepository.js";

class MongoItemTreinoRepository implements IItemTreinoRepository {

    async listar(): Promise<any[]> {
        return await ItemTreino.find({});
    }

    async buscarPorId(id: string): Promise<any | null> {
        return await ItemTreino.findOne({ id: Number(id) });
    }

    async buscarPorFiltro(filtros: FiltroItemTreinoDTO): Promise<any[]> {
        return await ItemTreino.find(filtros);
    }

    async cadastrar(dados: ItemTreinoDTO): Promise<any[]> {
        const novoItem = await ItemTreino.create(dados);
        return [novoItem];
    }

    async atualizarParcial(
        id: string,
        dados: Partial<ItemTreinoDTO>
    ): Promise<any[] | null> {
        const item = await ItemTreino.findOneAndUpdate(
            { id: Number(id) },
            { $set: dados },
            { new: true, runValidators: true }
        );

        return item ? [item] : null;
    }

    async deletar(id: string): Promise<boolean> {
        const item = await ItemTreino.findOneAndDelete({
            id: Number(id)
        });

        return item !== null;
    }
}

export default MongoItemTreinoRepository;
