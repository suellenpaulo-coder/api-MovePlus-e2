
import { z } from "zod";

// VALIDAÇÃO DO CATÁLOGO DE TIPOS DE EXERCÍCIO
export const exercicioSchema = z.object({
    name: z.string()
        .trim()
        .min(1, "O nome do exercício é obrigatório"),

    muscleGroup: z.string()
        .trim()
        .min(1, "O grupo muscular é obrigatório")
});

export const exercicioAtualizacaoSchema = exercicioSchema
    .partial()
    .refine((dados) => Object.keys(dados).length > 0, {
        message: "Informe pelo menos um campo para atualizar"
    });
