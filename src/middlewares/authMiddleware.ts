
import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import type { JwtPayload } from "jsonwebtoken";
import { rlsStorage } from "../config/prismaClient.js";

// AMPLIA A TIPAGEM DO REQUEST DO EXPRESS PARA INCLUIR O ID DO USUÁRIO AUTENTICADO
declare global {
    namespace Express {
        interface Request {
            userId?: string;
        }
    }
}

export function authMiddleware(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            message: "Token de autenticação não informado."
        });
    }

    const [scheme, token] = authHeader.split(" ");

    if (scheme !== "Bearer" || !token) {
        return res.status(401).json({
            message: "Formato de token inválido. Utilize Bearer Token."
        });
    }

    const secret = process.env.JWT_SECRET;

    if (!secret) {
        return res.status(500).json({
            message: "Chave JWT não configurada."
        });
    }

    try {
        const decoded = jwt.verify(token, secret) as JwtPayload | string;

        if (typeof decoded === "string" || !decoded.sub) {
            return res.status(401).json({
                message: "Token inválido."
            });
        }

        // DISPONIBILIZA O ID DO USUÁRIO AUTENTICADO PARA OS CONTROLLERS SEGUINTES
        req.userId = decoded.sub;

        // PROPAGA O ID DO USUÁRIO PELO CONTEXTO ASSÍNCRONO DA REQUISIÇÃO, PARA QUE
        // O RLS DO POSTGRES (EM PRISMACLIENT.TS) CONSIGA USAR ESSE VALOR NAS CONSULTAS
        return rlsStorage.run(decoded.sub, () => next());

    } catch {
        return res.status(401).json({
            message: "Token inválido ou expirado."
        });
    }
}
