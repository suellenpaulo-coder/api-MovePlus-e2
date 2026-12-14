-- AlterTable
CREATE SEQUENCE academia_id_seq;
ALTER TABLE "Academia" ALTER COLUMN "id" SET DEFAULT nextval('academia_id_seq');
ALTER SEQUENCE academia_id_seq OWNED BY "Academia"."id";

-- AlterTable
CREATE SEQUENCE aluno_id_seq;
ALTER TABLE "Aluno" ALTER COLUMN "id" SET DEFAULT nextval('aluno_id_seq');
ALTER SEQUENCE aluno_id_seq OWNED BY "Aluno"."id";

-- AlterTable
CREATE SEQUENCE exercicio_id_seq;
ALTER TABLE "Exercicio" ALTER COLUMN "id" SET DEFAULT nextval('exercicio_id_seq'),
ALTER COLUMN "userId" SET DEFAULT NULLIF(current_setting('app.current_user_id', true), '');
ALTER SEQUENCE exercicio_id_seq OWNED BY "Exercicio"."id";
