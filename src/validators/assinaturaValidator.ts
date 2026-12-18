
import { z } from "zod";

// VALIDAÇÃO DOS DADOS DA ASSINATURA
export const assinaturaSchema = z.object({
    academiaId: z.coerce.number()
        .int()
        .positive("O ID da academia deve ser positivo"),

    tipoPlano: z.string()
        .trim()
        .min(1, "Informe o tipo do plano")
});

export const assinaturaAtualizacaoSchema = z.object({
    ativa: z.coerce.boolean().optional(),
    dataFim: z.coerce.date().optional()
}).refine((dados) => Object.keys(dados).length > 0, {
    message: "Informe pelo menos um campo para atualizar"
});
