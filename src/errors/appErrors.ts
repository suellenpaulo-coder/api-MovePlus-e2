// ERRO OPERACIONAL: USADO QUANDO A PRÓPRIA APLICAÇÃO PRECISA INTERROMPER
// A REQUISIÇÃO POR UMA CAUSA DE NEGÓCIO CONHECIDA (NÃO UM ERRO INESPERADO)
export class AppError extends Error {
    public readonly statusCode: number;

    constructor(statusCode: number, mensagem: string) {
        super(mensagem);
        this.statusCode = statusCode;
        this.name = "AppError";
        Object.setPrototypeOf(this, AppError.prototype);
    }
}
