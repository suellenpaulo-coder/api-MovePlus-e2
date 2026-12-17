import mongoose, { Schema, type InferSchemaType } from "mongoose";
import { proximoId } from "./counter.js";

// DEFINIÇÃO DO SCHEMA MAPEANDO OS CAMPOS
const alunoSchema = new Schema(
    {
        id: {
            type: Number,
            unique: true
        },
        name: {
            type: String,
            required: true,
            trim: true,
            minlength: 3
        },
        usuarioId: {
            type: String,
            required: true,
            unique: true
        }
    },
    {
        versionKey: false,
        timestamps: true,
        id: false
    }
);

// GERA O ID SEQUENCIAL AUTOMATICAMENTE ANTES DE SALVAR UM NOVO ALUNO
alunoSchema.pre("validate", async function () {
    if (this.isNew && this.id === undefined) {
        this.id = await proximoId("aluno");
    }
});

// EXTRAÇÃO AUTOMÁTICA DO TIPO
export type InterfaceAluno = InferSchemaType<typeof alunoSchema>;

// CRIAÇÃO DO MODEL (MONGOOSE)
const Aluno = mongoose.model("Aluno", alunoSchema);

// DISPONIBILIZA O MÓDULO PARA SER IMPORTADO EM OUTROS ARQUIVOS
export default Aluno;