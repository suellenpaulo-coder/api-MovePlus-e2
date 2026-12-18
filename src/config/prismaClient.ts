import pg from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";
import "dotenv/config";
import { AsyncLocalStorage } from "node:async_hooks";

export const rlsStorage = new AsyncLocalStorage<string>();

// DATABASE_URL (role dona) é usada só pelo Prisma Migrate para aplicar migrations;
// as queries da aplicação em runtime usam RUNTIME_DATABASE_URL, uma role sem BYPASSRLS,
// para que as políticas de RLS do Postgres tenham efeito de verdade.
const pool = new pg.Pool({
    connectionString: process.env.RUNTIME_DATABASE_URL || process.env.DATABASE_URL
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
