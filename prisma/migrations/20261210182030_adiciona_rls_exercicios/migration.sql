-- AlterTable
ALTER TABLE "Exercicio" ADD COLUMN     "userId" TEXT DEFAULT NULLIF(current_setting('app.current_user_id', true), '');

-- AddForeignKey
ALTER TABLE "Exercicio" ADD CONSTRAINT "Exercicio_userId_fkey" FOREIGN KEY ("userId") REFERENCES "Usuario"("id") ON DELETE CASCADE ON UPDATE CASCADE;
