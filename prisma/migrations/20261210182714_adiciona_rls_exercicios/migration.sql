-- AlterTable
ALTER TABLE "Exercicio" ALTER COLUMN "userId" SET DEFAULT NULLIF(current_setting('app.current_user_id', true), '');
