
import { getDbType } from "../config/dbConnect.js";

// ACADEMIA
import MongoAcademiaRepository from "./MongoAcademiaRepository.js";
import PrismaAcademiaRepository from "./PrismaAcademiaRepository.js";
import type { IAcademiaRepository } from "./IAcademiaRepository.js";

// ALUNO
import MongoAlunoRepository from "./MongoAlunoRepository.js";
import PrismaAlunoRepository from "./PrismaAlunoRepository.js";
import type { IAlunoRepository } from "./IAlunoRepository.js";

// EXERCÍCIO
import MongoExercicioRepository from "./MongoExercicioRepository.js";
import PrismaExercicioRepository from "./PrismaExercicioRepository.js";
import type { IExercicioRepository } from "./IExercicioRepository.js";

// USUÁRIO
import MongoUsuarioRepository from "./MongoUsuarioRepository.js";
import PrismaUsuarioRepository from "./PrismaUsuarioRepository.js";
import type { IUsuarioRepository } from "./IUsuarioRepository.js";

// FÁBRICA DE ACADEMIA
export function criarAcademiaRepository(): IAcademiaRepository {
    return getDbType() === "MONGO"
        ? new MongoAcademiaRepository()
        : new PrismaAcademiaRepository();
}

// FÁBRICA DE ALUNO
export function criarAlunoRepository(): IAlunoRepository {
    return getDbType() === "MONGO"
        ? new MongoAlunoRepository()
        : new PrismaAlunoRepository();
}

// FÁBRICA DE EXERCÍCIO
export function criarExercicioRepository(): IExercicioRepository {
    return getDbType() === "MONGO"
        ? new MongoExercicioRepository()
        : new PrismaExercicioRepository();
}

// FÁBRICA DE USUÁRIO
export function criarUsuarioRepository(): IUsuarioRepository {
    return getDbType() === "MONGO"
        ? new MongoUsuarioRepository()
        : new PrismaUsuarioRepository();
}
