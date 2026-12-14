import mongoose, { Schema } from "mongoose";

// CONTADOR GENÉRICO USADO PARA GERAR IDS NUMÉRICOS SEQUENCIAIS NO MONGODB
// (O MONGODB NÃO TEM AUTO-INCREMENTO NATIVO COMO O POSTGRES)
const counterSchema = new Schema(
    {
        _id: { type: String, required: true },
        valorAtual: { type: Number, required: true, default: 0 }
    },
    { versionKey: false }
);

const Counter = mongoose.models.Counter || mongoose.model("Counter", counterSchema);

// INCREMENTA E RETORNA O PRÓXIMO ID DISPONÍVEL PARA A COLEÇÃO INFORMADA
export async function proximoId(nomeContador: string): Promise<number> {
    const contador: any = await (Counter.findOneAndUpdate as any)(
        { _id: nomeContador },
        { $inc: { valorAtual: 1 } },
        { new: true, upsert: true }
    ).lean();

    return contador.valorAtual;
}

export default Counter;
