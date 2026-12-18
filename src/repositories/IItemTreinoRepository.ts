
// UM EXERCÍCIO DO CATÁLOGO ESCOLHIDO DENTRO DE UM TREINO, COM STATUS
export interface ItemTreinoDTO {
    id?: number;
    treinoId: number;
    exercicioId: number;
    sets: number;
    repetitions: number;
    weight?: number;
    notes?: string;
    iniciadoEm?: Date;
    finalizadoEm?: Date;
}

export interface FiltroItemTreinoDTO {
    treinoId?: number;
}

export interface IItemTreinoRepository {
    listar(): Promise<ItemTreinoDTO[]>;
    buscarPorId(id: string): Promise<ItemTreinoDTO | null>;
    buscarPorFiltro(filtros: FiltroItemTreinoDTO): Promise<ItemTreinoDTO[]>;
    cadastrar(dados: ItemTreinoDTO): Promise<ItemTreinoDTO[]>;
    atualizarParcial(
        id: string,
        dados: Partial<ItemTreinoDTO>
    ): Promise<ItemTreinoDTO[] | null>;
    deletar(id: string): Promise<boolean>;
}
