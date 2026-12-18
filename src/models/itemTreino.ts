import mongoose, { Schema, type InferSchemaType } from "mongoose";
import { proximoId } from "./counter.js";

// UM EXERCÍCIO DO CATÁLOGO ESCOLHIDO DENTRO DE UM TREINO, COM STATUS
// (SEM INICIADOEM = PENDENTE; COM INICIADOEM E SEM FINALIZADOEM = EM ANDAMENTO; COM AMBOS = CONCLUÍDO)
const itemTreinoSchema = new Schema(
    {
        id: {
            type: Number,
            unique: true
        },
        treinoId: {
            type: Number,
            required: true
        },
        exercicioId: {
            type: Number,
            required: true
        },
        sets: {
            type: Number,
            required: true,
            min: 1
        },
        repetitions: {
            type: Number,
            required: true,
            min: 1
        },
        weight: {
            type: Number,
            required: false,
            min: 0
        },
        notes: {
            type: String,
            required: false,
            trim: true
        },
        iniciadoEm: {
            type: Date,
            required: false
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

// GERA O ID SEQUENCIAL AUTOMATICAMENTE ANTES DE SALVAR UM NOVO ITEM DE TREINO
itemTreinoSchema.pre("validate", async function () {
    if (this.isNew && this.id === undefined) {
        this.id = await proximoId("itemTreino");
    }
});

// EXTRAÇÃO AUTOMÁTICA DO TIPO
export type InterfaceItemTreino = InferSchemaType<typeof itemTreinoSchema>;

// CRIAÇÃO DO MODEL (MONGOOSE)
const ItemTreino = mongoose.model("ItemTreino", itemTreinoSchema);

// DISPONIBILIZA O MÓDULO PARA SER IMPORTADO EM OUTROS ARQUIVOS
export default ItemTreino;
