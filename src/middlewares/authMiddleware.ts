
import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export function authMiddleware(
    req: Request,
    res: Response,
    next: NextFunction
) {
    console.log("AUTH MIDDLEWARE EXECUTADO");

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
        jwt.verify(token, secret);

        return next();

    } catch {
        return res.status(401).json({
            message: "Token inválido ou expirado."
        });
    }
}
