
// ASSINATURA DE UM USUÁRIO A UM PLANO DE UMA ACADEMIA
export interface AssinaturaDTO {
    id?: number;
    usuarioId: string;
    academiaId: number;
    tipoPlano: string;
    dataInicio?: Date;
    dataFim?: Date;
    ativa?: boolean;
}

export interface FiltroAssinaturaDTO {
    usuarioId?: string;
    academiaId?: number;
    ativa?: boolean;
}

export interface IAssinaturaRepository {
    listar(): Promise<AssinaturaDTO[]>;
    buscarPorId(id: string): Promise<AssinaturaDTO | null>;
    buscarPorFiltro(filtros: FiltroAssinaturaDTO): Promise<AssinaturaDTO[]>;
    cadastrar(dados: AssinaturaDTO): Promise<AssinaturaDTO[]>;
    atualizarParcial(
        id: string,
        dados: Partial<AssinaturaDTO>
    ): Promise<AssinaturaDTO[] | null>;
    deletar(id: string): Promise<boolean>;
}
