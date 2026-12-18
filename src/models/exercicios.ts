import mongoose, { Schema, type InferSchemaType } from "mongoose";
import { proximoId } from "./counter.js";

// CATÁLOGO DE TIPOS DE EXERCÍCIO (COMPARTILHADO, SEM DONO)
const exercicioSchema = new Schema(
    {
        id: {
            type: Number,
            unique: true
        },
        name: {
            type: String,
            required: true,
            trim: true
        },
        muscleGroup: {
            type: String,
            required: true,
            trim: true
        }
    },
    {
        versionKey: false,
        timestamps: true,
        id: false
    }
);

// GERA O ID SEQUENCIAL AUTOMATICAMENTE ANTES DE SALVAR UM NOVO EXERCÍCIO
exercicioSchema.pre("validate", async function () {
    if (this.isNew && this.id === undefined) {
        this.id = await proximoId("exercicio");
    }
});

// EXTRAÇÃO AUTOMÁTICA DO TIPO
export type InterfaceExercicio = InferSchemaType<typeof exercicioSchema>;

// CRIAÇÃO DO MODEL (MONGOOSE)
const Exercicio = mongoose.model("Exercicio", exercicioSchema);

// DISPONIBILIZA O MÓDULO PARA SER IMPORTADO EM OUTROS ARQUIVOS
export default Exercicio;
