import pg from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";
import "dotenv/config";
import { AsyncLocalStorage } from "node:async_hooks";

export const rlsStorage = new AsyncLocalStorage<string>();

const pool = new pg.Pool({
    connectionString: process.env.DATABASE_URL
});

const adapter = new PrismaPg(pool);

const basePrisma = new PrismaClient({ adapter });

const prisma = basePrisma.$extends({
    query:{
        exercicio:{
            async $allOperations({args, query}) {
                const userId = rlsStorage.getStore();

                if(!userId){
                    return query (args);
                }

                const [,result] = await basePrisma.$transaction([
                    basePrisma.$executeRaw`SELECT set_config('app.current_user_id', ${userId}, true)`,
                    query(args),
                ]);

                return result;
            }
        }
    }
})

export default prisma;
