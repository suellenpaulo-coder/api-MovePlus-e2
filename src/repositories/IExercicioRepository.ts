
// CATÁLOGO DE TIPOS DE EXERCÍCIO (COMPARTILHADO, SEM DONO)
export interface ExercicioDTO {
    id?: number;
    name: string;
    muscleGroup: string;
}

export interface FiltroExercicioDTO {
    name?: string;
    muscleGroup?: string;
}

export interface IExercicioRepository {
    listar(): Promise<ExercicioDTO[]>;
    buscarPorId(id: string): Promise<ExercicioDTO | null>;
    buscarPorFiltro(filtros: FiltroExercicioDTO): Promise<ExercicioDTO[]>;
    cadastrar(dados: ExercicioDTO): Promise<any[]>;
    atualizar(id: string, dados: ExercicioDTO): Promise<ExercicioDTO[]>;
    atualizarParcial(
        id: string,
        dados: Partial<ExercicioDTO>
    ): Promise<ExercicioDTO[] | null>;
    deletar(id: string): Promise<boolean>;
}
