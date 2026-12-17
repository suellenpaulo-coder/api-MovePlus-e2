import mongoose, { Schema, type InferSchemaType } from "mongoose";
import { proximoId } from "./counter.js";

// DEFINIÇÃO DO SCHEMA MAPEANDO OS CAMPOS
const AcademiaSchema = new Schema(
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
        plans: {
            type: String,
            required: true,
            trim: true
        },
        activities: {
            type: String,
            required: true,
            trim: true
        },
        phone: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            required: true,
            trim: true
        },
        cnpj: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            trim: true,
            lowercase: true
        },
        address: {
            type: String,
            required: true,
            trim: true
        },
        openingHours: {
            type: String,
            required: true,
            trim: true
        },
        isActive: {
            type: Boolean,
            required: true,
            default: true
        },
        modalities: {
            type: [String],
            required: true
        },
        capacity: {
            type: Number,
            required: true,
            min: 1
        },
        usuarioId: {
            type: String,
            required: true
        }
    },
    {
        versionKey: false,
        timestamps: true,
        id: false
    }
);

// GERA O ID SEQUENCIAL AUTOMATICAMENTE ANTES DE SALVAR UMA NOVA ACADEMIA
AcademiaSchema.pre("validate", async function () {
    if (this.isNew && this.id === undefined) {
        this.id = await proximoId("academia");
    }
});

// EXTRAÇÃO AUTOMÁTICA DO TIPO
export type IAcademia = InferSchemaType<typeof AcademiaSchema>;

// CRIAÇÃO DO MODEL (MONGOOSE)
const Academia = mongoose.model("Academia", AcademiaSchema);

// DISPONIBILIZA O MÓDULO PARA SER IMPORTADO EM OUTROS ARQUIVOS
export default Academia;