// ERRO OPERACIONAL: USADO QUANDO A PRÓPRIA APLICAÇÃO PRECISA INTERROMPER
// A REQUISIÇÃO POR UMA CAUSA DE NEGÓCIO CONHECIDA (NÃO UM ERRO INESPERADO)
export class AppError extends Error {
    public readonly statusCode: number;

    // MARCA O ERRO COMO "ESPERADO" PELA APLICAÇÃO (AO CONTRÁRIO DE UM BUG OU
    // FALHA DE INFRAESTRUTURA), PARA O MIDDLEWARE GLOBAL DECIDIR O QUE LOGAR
    public readonly isOperational: boolean;

    constructor(statusCode: number, mensagem: string) {
        super(mensagem);
        this.statusCode = statusCode;
        this.isOperational = true;
        this.name = "AppError";
        Object.setPrototypeOf(this, AppError.prototype);
        Error.captureStackTrace(this, this.constructor);
    }
}
