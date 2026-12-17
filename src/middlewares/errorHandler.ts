import type { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { Prisma } from "../generated/prisma/client.js";
import { AppError } from "../errors/appErrors.js";

// TRADUZ UM CÓDIGO DE ERRO CONHECIDO DO PRISMA PARA UMA RESPOSTA HTTP PADRONIZADA
function tratarErroPrisma(
    erro: Prisma.PrismaClientKnownRequestError
): { status: number; mensagem: string } {
    switch (erro.code) {
        case "P2025":
            return { status: 404, mensagem: "Registro não encontrado." };

        case "P2002": {
            const alvo = erro.meta?.target;
            const campo = Array.isArray(alvo) ? alvo.join(", ") : alvo;

            return {
                status: 409,
                mensagem: campo
                    ? `Já existe um registro cadastrado com este valor de campo: ${campo}.`
                    : "Já existe um registro com esse valor único."
            };
        }

        case "P2003":
            return { status: 400, mensagem: "Referência inválida." };

        default:
            return {
                status: 400,
                mensagem: "Erro ao processar a operação no banco de dados."
            };
    }
}

// ROTA NÃO ENCONTRADA: ENCAMINHA PARA O MESMO MIDDLEWARE GLOBAL DE ERROS,
// EM VEZ DE RESPONDER DIRETO, PARA MANTER UM ÚNICO PONTO DE FORMATAÇÃO DE ERRO
export function notFoundHandler(req: Request, res: Response, next: NextFunction) {
    next(new AppError(404, `Rota não encontrada: ${req.method} ${req.originalUrl}`));
}

// MIDDLEWARE GLOBAL DE TRATAMENTO DE ERROS (SEMPRE REGISTRADO POR ÚLTIMO NO APP.TS)
export function errorHandler(
    err: unknown,
    req: Request,
    res: Response,
    next: NextFunction
) {
    if (res.headersSent) {
        return next(err);
    }

    if (err instanceof AppError) {
        return res.status(err.statusCode).json({ mensagem: err.message });
    }

    if (err instanceof ZodError) {
        return res.status(400).json({
            mensagem: "Erro de validação dos dados.",
            erros: err.issues.map((issue) => ({
                campo: issue.path.join("."),
                mensagem: issue.message
            }))
        });
    }

    if (err instanceof Prisma.PrismaClientKnownRequestError) {
        const { status, mensagem } = tratarErroPrisma(err);
        return res.status(status).json({ mensagem });
    }

    if (err instanceof Prisma.PrismaClientValidationError) {
        return res.status(400).json({
            mensagem: "Dados inválidos para o banco de dados."
        });
    }

    if (
        err instanceof SyntaxError &&
        "type" in err &&
        (err as { type?: string }).type === "entity.parse.failed"
    ) {
        return res.status(400).json({
            mensagem: "JSON inválido no corpo da requisição."
        });
    }

    console.error(err);

    return res.status(500).json({
        mensagem: "Erro interno do servidor."
    });
}
