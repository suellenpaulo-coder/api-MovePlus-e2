
import mongoose, { Schema } from "mongoose";
import { randomUUID } from "node:crypto";

const usuarioSchema = new Schema(
    {
        id: {
            type: String,
            required: true,
            unique: true,
            default: () => randomUUID()
        },
        nome: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },
        senha: {
            type: String,
            required: true
        }
    },
    {
        versionKey: false,
        timestamps: true
    }
);

const Usuario = mongoose.models.Usuario ||
    mongoose.model("Usuario", usuarioSchema);

export default Usuario;
