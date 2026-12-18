import mongoose, { Schema, type InferSchemaType } from "mongoose";
import { proximoId } from "./counter.js";

// ASSINATURA DE UM USUÁRIO A UM PLANO DE UMA ACADEMIA
const assinaturaSchema = new Schema(
    {
        id: {
            type: Number,
            unique: true
        },
        usuarioId: {
            type: String,
            required: true
        },
        academiaId: {
            type: Number,
            required: true
        },
        tipoPlano: {
            type: String,
            required: true,
            trim: true
        },
        dataInicio: {
            type: Date,
            required: true,
            default: Date.now
        },
        dataFim: {
            type: Date,
            required: false
        },
        ativa: {
            type: Boolean,
            required: true,
            default: true
        }
    },
    {
        versionKey: false,
        timestamps: true,
        id: false
    }
);

// GERA O ID SEQUENCIAL AUTOMATICAMENTE ANTES DE SALVAR UMA NOVA ASSINATURA
assinaturaSchema.pre("validate", async function () {
    if (this.isNew && this.id === undefined) {
        this.id = await proximoId("assinatura");
    }
});

// EXTRAÇÃO AUTOMÁTICA DO TIPO
export type InterfaceAssinatura = InferSchemaType<typeof assinaturaSchema>;

// CRIAÇÃO DO MODEL (MONGOOSE)
const Assinatura = mongoose.model("Assinatura", assinaturaSchema);

// DISPONIBILIZA O MÓDULO PARA SER IMPORTADO EM OUTROS ARQUIVOS
export default Assinatura;
