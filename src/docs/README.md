# MovePlus API — Documentação Técnica

## 1. Sobre o projeto

O MovePlus é uma API REST desenvolvida para auxiliar no gerenciamento de academias, alunos e exercícios físicos.

A aplicação permite cadastrar, consultar, atualizar e excluir informações, além de oferecer autenticação de usuários por meio de tokens JWT.

## 2. Tecnologias utilizadas

- **Node.js:** ambiente de execução JavaScript.
- **TypeScript:** linguagem utilizada no desenvolvimento.
- **Express 5:** framework para criação das rotas e gerenciamento das requisições HTTP.
- **MongoDB:** banco de dados NoSQL.
- **Mongoose:** integração com MongoDB.
- **PostgreSQL:** banco de dados relacional.
- **Prisma ORM:** acesso e gerenciamento dos dados no PostgreSQL.
- **JWT (JSON Web Token):** autenticação e autorização.
- **Bcrypt:** criptografia de senhas.
- **Zod:** validação dos dados recebidos pela API.
- **Swagger UI:** documentação interativa dos endpoints.
- **Helmet:** proteção dos cabeçalhos HTTP.
- **CORS:** configuração do acesso entre diferentes origens.

## 3. Arquitetura do projeto

O projeto utiliza uma arquitetura organizada em camadas, separando as responsabilidades da aplicação.

Principais diretórios:

```text
src/
├── config/
│   ├── dbConnect.ts
│   └── prismaClient.ts
├── controllers/
│   ├── academiaControllers.ts
│   ├── alunosControllers.ts
│   ├── exerciciosControllers.ts
│   └── authController.ts
├── docs/
│   ├── swagger.ts
│   └── README.md
├── middlewares/
│   ├── authMiddleware.ts
│   └── validarSchema.ts
├── models/
├── repositories/
├── routes/
│   ├── academiaRoutes.ts
│   ├── alunosRoutes.ts
│   ├── exerciciosRoutes.ts
│   └── authRoute.ts
├── validators/
├── app.ts
└── server.ts
```

### Responsabilidades das camadas

- **Config:** configurações de conexão com os bancos de dados.
- **Controllers:** recebem as requisições e controlam as respostas.
- **Models:** representam as estruturas dos dados.
- **Repositories:** realizam as operações de persistência.
- **Routes:** definem os endpoints da API.
- **Middlewares:** executam autenticação, validação e tratamento de requisições.
- **Validators:** definem regras de validação utilizando Zod.
- **Docs:** concentra a documentação da API.

## 4. Instalação e configuração

### Pré-requisitos

- Node.js instalado.
- npm instalado.
- MongoDB ou PostgreSQL configurado.
- Git instalado.

### Clonar o projeto

```bash
git clone https://github.com/suellenpaulo-coder/api-MovePlus-e2.git
```

Acessar a pasta:

```bash
cd api-MovePlus-e2
```

### Instalar dependências

```bash
npm install
```

## 5. Variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto, utilizando o `.env.example` como referência.

Exemplo:

```env
PORT=3000

# Banco de dados: MONGO ou POSTGRES
DB_TYPE=MONGO

# MongoDB
MONGODB_URI=mongodb://localhost:27017/moveplus

# PostgreSQL
DATABASE_URL=postgresql://usuario:senha@localhost:5432/moveplus

# PostgreSQL em tempo de execução
RUNTIME_DATABASE_URL=postgresql://usuario:senha@localhost:5432/moveplus

# Chave secreta JWT
JWT_SECRET=sua_chave_secreta
```

**Importante:** substitua os valores de conexão pelos dados reais dos seus bancos. Não compartilhe o arquivo `.env` com informações confidenciais.

A variável `DB_TYPE` define o banco de dados utilizado:

- `MONGO`: utiliza MongoDB.
- `POSTGRES`: utiliza PostgreSQL por meio do Prisma.

## 6. Executar a aplicação

### Ambiente de desenvolvimento

```bash
npm run dev
```

O servidor será iniciado na porta configurada, utilizando a porta 3000 como padrão.

### Compilar o projeto

```bash
npm run build
```

### Executar a versão compilada

```bash
npm start
```

O comando de produção executa as migrations do Prisma antes de iniciar o servidor.

## 7. Endpoints principais

A API possui os seguintes grupos de rotas:

| Recurso | Caminho | Descrição |
|---|---|---|
| Academias | `/academias` | Gerenciamento de academias |
| Alunos | `/alunos` | Gerenciamento de alunos |
| Exercícios | `/exercicios` | Gerenciamento de exercícios |
| Cadastro | `/register` | Cadastro de usuários |
| Login | `/login` | Autenticação de usuários |

As operações disponíveis incluem consultas, cadastros, atualizações e exclusões, conforme cada recurso.

## 8. Autenticação e segurança

A API utiliza JWT para autenticação.

Após realizar o login com credenciais válidas, o usuário recebe um token de acesso.

As rotas protegidas exigem o envio do token no cabeçalho HTTP:

```http
Authorization: Bearer SEU_TOKEN_JWT
```

O projeto também utiliza:

- Bcrypt para proteção das senhas.
- Zod para validação dos dados.
- Helmet para proteção dos cabeçalhos HTTP.
- CORS para configuração de acesso entre origens.

## 9. Documentação Swagger

A documentação interativa da API é disponibilizada pelo Swagger UI.

Com o servidor em execução, acesse:

http://localhost:3000/docs

Por meio do Swagger é possível visualizar os endpoints, consultar os parâmetros, verificar os modelos de dados e testar as requisições documentadas.

## 10. Tratamento de erros

A aplicação possui middlewares responsáveis pelo tratamento de rotas não encontradas e erros gerais.

As respostas de erro são utilizadas para informar problemas durante o processamento das requisições.

## 11. Considerações finais

O MovePlus foi desenvolvido com o objetivo de organizar e facilitar o gerenciamento de academias, alunos e atividades físicas.

A arquitetura em camadas, a integração com diferentes bancos de dados, a autenticação JWT e a documentação Swagger contribuem para a organização, manutenção e utilização da API.