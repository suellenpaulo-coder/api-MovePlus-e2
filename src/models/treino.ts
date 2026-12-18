import mongoose, { Schema, type InferSchemaType } from "mongoose";
import { proximoId } from "./counter.js";

// SESSÃO DE TREINO DE UM ALUNO
const treinoSchema = new Schema(
    {
        id: {
            type: Number,
            unique: true
        },
        alunoId: {
            type: Number,
            required: true
        },
        usuarioId: {
            type: String,
            required: true
        },
        iniciadoEm: {
            type: Date,
            required: true,
            default: Date.now
        },
        finalizadoEm: {
            type: Date,
            required: false
        }
    },
    {
        versionKey: false,
        timestamps: true,
        id: false
    }
);

// GERA O ID SEQUENCIAL AUTOMATICAMENTE ANTES DE SALVAR UM NOVO TREINO
treinoSchema.pre("validate", async function () {
    if (this.isNew && this.id === undefined) {
        this.id = await proximoId("treino");
    }
});

// EXTRAÇÃO AUTOMÁTICA DO TIPO
export type InterfaceTreino = InferSchemaType<typeof treinoSchema>;

// CRIAÇÃO DO MODEL (MONGOOSE)
const Treino = mongoose.model("Treino", treinoSchema);

// DISPONIBILIZA O MÓDULO PARA SER IMPORTADO EM OUTROS ARQUIVOS
export default Treino;
