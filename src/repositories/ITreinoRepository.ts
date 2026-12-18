
// SESSÃO DE TREINO DE UM ALUNO
export interface TreinoDTO {
    id?: number;
    alunoId: number;
    usuarioId: string;
    iniciadoEm?: Date;
    finalizadoEm?: Date;
}

export interface FiltroTreinoDTO {
    alunoId?: number;
    usuarioId?: string;
}

export interface ITreinoRepository {
    listar(): Promise<TreinoDTO[]>;
    buscarPorId(id: string): Promise<TreinoDTO | null>;
    buscarPorFiltro(filtros: FiltroTreinoDTO): Promise<TreinoDTO[]>;
    cadastrar(dados: TreinoDTO): Promise<TreinoDTO[]>;
    atualizarParcial(
        id: string,
        dados: Partial<TreinoDTO>
    ): Promise<TreinoDTO[] | null>;
    deletar(id: string): Promise<boolean>;
}
