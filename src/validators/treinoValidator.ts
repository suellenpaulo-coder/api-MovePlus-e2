
import { z } from "zod";

// VALIDAÇÃO DE UM ITEM DO TREINO (UM EXERCÍCIO ESCOLHIDO)
const itemTreinoSchema = z.object({
    exercicioId: z.coerce.number()
        .int()
        .positive("O ID do exercício deve ser positivo"),

    sets: z.coerce.number()
        .int()
        .min(1, "Deve haver pelo menos uma série"),

    repetitions: z.coerce.number()
        .int()
        .min(1, "Deve haver pelo menos uma repetição"),

    weight: z.coerce.number()
        .min(0, "O peso não pode ser negativo")
        .optional(),

    notes: z.string()
        .trim()
        .optional()
});

// VALIDAÇÃO DO CADASTRO DE UM TREINO (SESSÃO COM OS EXERCÍCIOS ESCOLHIDOS)
export const treinoSchema = z.object({
    itens: z.array(itemTreinoSchema)
        .min(1, "Escolha pelo menos um exercício para o treino")
});
