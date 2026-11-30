
import "dotenv/config";
import app from "./app.js";
import { conectarMongo, conectarPostgres, getDbType } from "./config/dbConnect.js";
import  prisma from "./config/prismaClient.js";


const porta = Number(process.env.PORT) || 3000;
const dbType = (process.env.DB_TYPE || "mongo").toUpperCase(); // Processar a variável de ambiente DB_TYPE 


async function iniciarServidor() {
    try {
        if (dbType === "POSTGRES") {
            await prisma.$connect();
            console.log("PostgreSQL conectado com sucesso!");
        }


       // const dbType = getDbType();

        if (dbType === "MONGO") {
            await conectarMongo();
            console.log("MongoDB conectado com sucesso!");
        } else {
            await conectarPostgres();
            console.log("PostgreSQL conectado com sucesso!");
        }

        app.listen(porta, () => {
            console.log(`Servidor em execução na porta ${porta} utilizando [ ${dbType.toUpperCase()}]...`);
        });
    } catch (error) {
        console.error("Erro ao iniciar o servidor:", error);
        process.exit(1);
    }
}

iniciarServidor();
