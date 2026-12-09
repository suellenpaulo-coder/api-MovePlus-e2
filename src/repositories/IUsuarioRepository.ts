
export interface UsuarioDTO {
    id: string;
    nome: string;
    email: string;
    senha: string;
}

export interface NovoUsuarioDTO {
    nome: string;
    email: string;
    senha: string;
}

export interface FiltroUsuarioDTO {
    nome?: string;
    email?: string;
}

export interface IUsuarioRepository {
    listar(): Promise<UsuarioDTO[]>;

    buscarPorId(id: string): Promise<UsuarioDTO | null>;

    buscarPorEmail(email: string): Promise<UsuarioDTO | null>;

    buscarPorFiltro(
        filtros: FiltroUsuarioDTO
    ): Promise<UsuarioDTO[]>;

    cadastrar(dados: NovoUsuarioDTO): Promise<UsuarioDTO[]>;

    atualizar(
        id: string,
        dados: Partial<NovoUsuarioDTO>
    ): Promise<UsuarioDTO[]>;

    atualizarParcial(
        id: string,
        dados: Partial<NovoUsuarioDTO>
    ): Promise<UsuarioDTO[] | null>;

    deletar(id: string): Promise<boolean>;
}
