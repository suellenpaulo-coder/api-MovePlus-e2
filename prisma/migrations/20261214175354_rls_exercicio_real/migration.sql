-- AlterTable
ALTER TABLE "Exercicio" ALTER COLUMN "userId" SET DEFAULT NULLIF(current_setting('app.current_user_id', true), '');

-- HABILITA ROW LEVEL SECURITY DE VERDADE NA TABELA EXERCICIO
ALTER TABLE "Exercicio" ENABLE ROW LEVEL SECURITY;

-- SEM FORCE, O POSTGRES IGNORA AS POLITICAS PARA A ROLE DONA DA TABELA
-- (QUE E EXATAMENTE A ROLE USADA PELA CONEXAO DO PRISMA)
ALTER TABLE "Exercicio" FORCE ROW LEVEL SECURITY;

-- LEITURA CONTINUA LIBERADA (AS ROTAS GET NAO EXIGEM AUTENTICACAO)
CREATE POLICY exercicio_select ON "Exercicio"
    FOR SELECT
    USING (true);

-- ESCRITA SO E PERMITIDA PARA O DONO DO REGISTRO (userId = USUARIO DA SESSAO)
CREATE POLICY exercicio_insert ON "Exercicio"
    FOR INSERT
    WITH CHECK ("userId" = NULLIF(current_setting('app.current_user_id', true), ''));

-- REGISTROS SEM DONO (CRIADOS ANTES DESSA REGRA EXISTIR) CONTINUAM EDITÁVEIS,
-- NO MESMO CRITÉRIO JÁ APLICADO NO CONTROLLER (exerciciosControllers.garantirPermissao)
CREATE POLICY exercicio_update ON "Exercicio"
    FOR UPDATE
    USING (
        "userId" IS NULL
        OR "userId" = NULLIF(current_setting('app.current_user_id', true), '')
    )
    WITH CHECK (
        "userId" IS NULL
        OR "userId" = NULLIF(current_setting('app.current_user_id', true), '')
    );

CREATE POLICY exercicio_delete ON "Exercicio"
    FOR DELETE
    USING (
        "userId" IS NULL
        OR "userId" = NULLIF(current_setting('app.current_user_id', true), '')
    );
