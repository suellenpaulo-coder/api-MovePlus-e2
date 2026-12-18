
export const swaggerDocument = {
    openapi: "3.0.0",

    info: {
        title: "API MovePlus",
        version: "1.0.0",
        description: "Documentação da API MovePlus para gerenciamento de academias, alunos, exercícios e autenticação de usuários."
    },

    servers: [
        {
            url: "http://localhost:3000",
            description: "Servidor local"
        }
    ],

    tags: [
        {
            name: "Academias",
            description: "Rotas para gerenciamento de academias"
        },
        {
            name: "Alunos",
            description: "Rotas para consulta e gerenciamento de alunos"
        },
        {
            name: "Exercícios",
            description: "Rotas para consulta e gerenciamento de exercícios"
        },
        {
            name: "Autenticação",
            description: "Cadastro de usuários e autenticação por token JWT"
        }
    ],

    paths: {
        "/academias": {
            get: {
                tags: ["Academias"],
                summary: "Listar todas as academias",
                description: "Retorna a lista de todas as academias cadastradas.",
                responses: {
                    "200": {
                        description: "Lista de academias retornada com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: {
                                        $ref: "#/components/schemas/Academia"
                                    }
                                }
                            }
                        }
                    },
                    "500": {
                        description: "Erro interno ao buscar academias",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/Erro"
                                },
                                example: {
                                    mensagem: "Erro ao buscar academias"
                                }
                            }
                        }
                    }
                }
            },

            post: {
                tags: ["Academias"],
                summary: "Cadastrar uma academia",
                description: "Cadastra uma nova academia no sistema.",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/AcademiaInput"
                            },
                            example: {
                                id: 1,
                                name: "Academia Fitness Life",
                                plans: "Mensal, Trimestral e Anual",
                                activities: "Musculação, Pilates e Funcional",
                                phone: "71999999999",
                                description: "Academia especializada em saúde e bem-estar",
                                cnpj: "12345678000199",
                                email: "contato@fitnesslife.com",
                                address: "Rua das Flores, 100, Salvador - BA",
                                openingHours: "Segunda a sábado, das 06h às 22h",
                                isActive: true,
                                modalities: [
                                    "Musculação",
                                    "Pilates",
                                    "Funcional"
                                ],
                                capacity: 200
                            }
                        }
                    }
                },
                responses: {
                    "201": {
                        description: "Academia cadastrada com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/Academia"
                                }
                            }
                        }
                    },
                    "400": {
                        description: "Erro ao cadastrar academia ou dados inválidos",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/Erro"
                                },
                                example: {
                                    mensagem: "Erro ao cadastrar academia"
                                }
                            }
                        }
                    },
                    "500": {
                        description: "Erro interno do servidor"
                    }
                }
            }
        },

        "/academias/{id}": {
            get: {
                tags: ["Academias"],
                summary: "Buscar academia pelo ID",
                description: "Busca uma academia específica utilizando seu ID.",
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        description: "ID numérico da academia",
                        schema: {
                            type: "integer",
                            example: 1
                        }
                    }
                ],
                responses: {
                    "200": {
                        description: "Academia encontrada com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/Academia"
                                }
                            }
                        }
                    },
                    "404": {
                        description: "Academia não encontrada",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/Erro"
                                },
                                example: {
                                    mensagem: "Academia não encontrada"
                                }
                            }
                        }
                    },
                    "500": {
                        description: "Erro interno ao buscar academia"
                    }
                }
            },

            put: {
                tags: ["Academias"],
                summary: "Atualizar academia completamente",
                description: "Atualiza todos os dados de uma academia existente.",
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        description: "ID da academia que será atualizada",
                        schema: {
                            type: "integer",
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/AcademiaInput"
                            },
                            example: {
                                id: 1,
                                name: "Academia Power Fitness",
                                plans: "Mensal e Anual",
                                activities: "Musculação e Funcional",
                                phone: "71988888888",
                                description: "Academia com equipamentos modernos",
                                cnpj: "12345678000199",
                                email: "contato@powerfitness.com",
                                address: "Avenida Central, 200, Salvador - BA",
                                openingHours: "Segunda a sábado, das 05h às 23h",
                                isActive: true,
                                modalities: [
                                    "Musculação",
                                    "Funcional"
                                ],
                                capacity: 300
                            }
                        }
                    }
                },
                responses: {
                    "200": {
                        description: "Academia atualizada com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/Academia"
                                }
                            }
                        }
                    },
                    "400": {
                        description: "Dados inválidos para atualização",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/Erro"
                                },
                                example: {
                                    mensagem: "Informe os dados obrigatórios da academia"
                                }
                            }
                        }
                    },
                    "404": {
                        description: "Academia não encontrada",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/Erro"
                                },
                                example: {
                                    mensagem: "Academia não encontrada"
                                }
                            }
                        }
                    },
                    "500": {
                        description: "Erro interno do servidor"
                    }
                }
            },

            patch: {
                tags: ["Academias"],
                summary: "Atualizar academia parcialmente",
                description: "Atualiza apenas os campos informados da academia.",
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        description: "ID da academia que será atualizada",
                        schema: {
                            type: "integer",
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/AcademiaAtualizacao"
                            },
                            example: {
                                plans: "Plano mensal, trimestral e anual",
                                phone: "71977777777",
                                isActive: true,
                                capacity: 250
                            }
                        }
                    }
                },
                responses: {
                    "200": {
                        description: "Academia atualizada parcialmente com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/Academia"
                                }
                            }
                        }
                    },
                    "400": {
                        description: "Nenhum campo válido foi informado",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/Erro"
                                },
                                example: {
                                    mensagem: "Nenhum campo válido foi informado"
                                }
                            }
                        }
                    },
                    "404": {
                        description: "Academia não encontrada",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/Erro"
                                },
                                example: {
                                    mensagem: "Academia não encontrada"
                                }
                            }
                        }
                    },
                    "500": {
                        description: "Erro interno do servidor"
                    }
                }
            },

            delete: {
                tags: ["Academias"],
                summary: "Excluir academia",
                description: "Remove uma academia do sistema utilizando seu ID.",
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        description: "ID da academia que será excluída",
                        schema: {
                            type: "integer",
                            example: 1
                        }
                    }
                ],
                responses: {
                    "200": {
                        description: "Academia excluída com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        mensagem: {
                                            type: "string",
                                            example: "Academia deletada com sucesso"
                                        }
                                    }
                                }
                            }
                        }
                    },
                    "404": {
                        description: "Academia não encontrada",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/Erro"
                                },
                                example: {
                                    mensagem: "Academia não encontrada"
                                }
                            }
                        }
                    },
                    "500": {
                        description: "Erro interno ao excluir academia",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/Erro"
                                },
                                example: {
                                    mensagem: "Erro ao deletar academia"
                                }
                            }
                        }
                    }
                }
            }
        },

        "/alunos": {
            get: {
                tags: ["Alunos"],
                summary: "Listar alunos",
                description: "Retorna todos os alunos cadastrados.",
                responses: {
                    "200": {
                        description: "Lista de alunos retornada com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: "#/components/schemas/Aluno" }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ["Alunos"],
                summary: "Cadastrar aluno",
                description: "Cadastra um aluno. Requer autenticação por token JWT.",
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/AlunoInput" },
                            example: { name: "Maria Eduarda" }
                        }
                    }
                },
                responses: {
                    "201": {
                        description: "Aluno cadastrado com sucesso",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/Aluno" }
                            }
                        }
                    },
                    "400": { description: "Dados inválidos" },
                    "401": { $ref: "#/components/responses/Unauthorized" }
                }
            }
        },

        "/alunos/busca": {
            get: {
                tags: ["Alunos"],
                summary: "Buscar alunos por nome",
                parameters: [
                    {
                        name: "name",
                        in: "query",
                        required: false,
                        description: "Nome ou parte do nome do aluno",
                        schema: { type: "string", example: "Maria" }
                    }
                ],
                responses: {
                    "200": {
                        description: "Alunos encontrados",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: "#/components/schemas/Aluno" }
                                }
                            }
                        }
                    }
                }
            }
        },

        "/alunos/{id}": {
            get: {
                tags: ["Alunos"],
                summary: "Buscar aluno pelo ID",
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "string", example: "1" }
                    }
                ],
                responses: {
                    "200": {
                        description: "Aluno encontrado",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/Aluno" }
                            }
                        }
                    },
                    "404": { description: "Aluno não encontrado" }
                }
            },
            put: {
                tags: ["Alunos"],
                summary: "Atualizar aluno",
                description: "Atualiza os dados do aluno. Requer autenticação JWT.",
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "string", example: "1" }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/AlunoInput" }
                        }
                    }
                },
                responses: {
                    "200": {
                        description: "Aluno atualizado",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/Aluno" }
                            }
                        }
                    },
                    "400": { description: "Dados inválidos" },
                    "401": { $ref: "#/components/responses/Unauthorized" },
                    "404": { description: "Aluno não encontrado" }
                }
            },
            patch: {
                tags: ["Alunos"],
                summary: "Atualizar aluno parcialmente",
                description: "Atualiza o nome do aluno. Requer autenticação JWT.",
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "string", example: "1" }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/AlunoInput" },
                            example: { name: "Maria Eduarda Santos" }
                        }
                    }
                },
                responses: {
                    "200": {
                        description: "Aluno atualizado",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/Aluno" }
                            }
                        }
                    },
                    "400": { description: "Dados inválidos" },
                    "401": { $ref: "#/components/responses/Unauthorized" },
                    "404": { description: "Aluno não encontrado" }
                }
            },
            delete: {
                tags: ["Alunos"],
                summary: "Excluir aluno",
                description: "Remove um aluno. Requer autenticação JWT.",
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "string", example: "1" }
                    }
                ],
                responses: {
                    "200": { description: "Aluno excluído com sucesso" },
                    "401": { $ref: "#/components/responses/Unauthorized" },
                    "404": { description: "Aluno não encontrado" }
                }
            }
        },

        "/exercicios": {
            get: {
                tags: ["Exercícios"],
                summary: "Listar exercícios",
                description: "Retorna os exercícios cadastrados.",
                responses: {
                    "200": {
                        description: "Lista de exercícios",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: "#/components/schemas/Exercicio" }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ["Exercícios"],
                summary: "Cadastrar exercício",
                description: "Cadastra um exercício para um aluno existente. Requer autenticação JWT.",
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/ExercicioInput" },
                            example: {
                                alunoId: 1,
                                name: "Supino reto",
                                muscleGroup: "Peitoral",
                                sets: 3,
                                repetitions: 12,
                                weight: 20,
                                notes: "Execução controlada"
                            }
                        }
                    }
                },
                responses: {
                    "201": {
                        description: "Exercício cadastrado",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/Exercicio" }
                            }
                        }
                    },
                    "400": { description: "Dados inválidos" },
                    "401": { $ref: "#/components/responses/Unauthorized" },
                    "404": { description: "Aluno não encontrado" }
                }
            }
        },

        "/exercicios/busca": {
            get: {
                tags: ["Exercícios"],
                summary: "Buscar exercícios por filtros",
                parameters: [
                    {
                        name: "name",
                        in: "query",
                        required: false,
                        schema: { type: "string", example: "Supino" }
                    },
                    {
                        name: "muscleGroup",
                        in: "query",
                        required: false,
                        schema: { type: "string", example: "Peitoral" }
                    },
                    {
                        name: "alunoId",
                        in: "query",
                        required: false,
                        schema: { type: "integer", example: 1 }
                    }
                ],
                responses: {
                    "200": {
                        description: "Exercícios encontrados",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: "#/components/schemas/Exercicio" }
                                }
                            }
                        }
                    }
                }
            }
        },

        "/exercicios/aluno/{alunoId}": {
            get: {
                tags: ["Exercícios"],
                summary: "Listar exercícios de um aluno",
                parameters: [
                    {
                        name: "alunoId",
                        in: "path",
                        required: true,
                        schema: { type: "integer", example: 1 }
                    }
                ],
                responses: {
                    "200": {
                        description: "Exercícios do aluno",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: "#/components/schemas/Exercicio" }
                                }
                            }
                        }
                    },
                    "404": { description: "Aluno não encontrado" }
                }
            }
        },

        "/exercicios/{id}": {
            get: {
                tags: ["Exercícios"],
                summary: "Buscar exercício pelo ID",
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "string", example: "1" }
                    }
                ],
                responses: {
                    "200": {
                        description: "Exercício encontrado",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/Exercicio" }
                            }
                        }
                    },
                    "404": { description: "Exercício não encontrado" }
                }
            },
            put: {
                tags: ["Exercícios"],
                summary: "Atualizar exercício completamente",
                description: "Atualiza os dados do exercício. Requer JWT e permissão sobre o exercício.",
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "string", example: "1" }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/ExercicioInput" }
                        }
                    }
                },
                responses: {
                    "200": {
                        description: "Exercício atualizado",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/Exercicio" }
                            }
                        }
                    },
                    "401": { $ref: "#/components/responses/Unauthorized" },
                    "403": { description: "Usuário sem permissão para alterar este exercício" },
                    "404": { description: "Exercício ou aluno não encontrado" }
                }
            },
            patch: {
                tags: ["Exercícios"],
                summary: "Atualizar exercício parcialmente",
                description: "Atualiza somente os campos enviados. Requer JWT e permissão sobre o exercício.",
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "string", example: "1" }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/ExercicioAtualizacao" },
                            example: { repetitions: 15, weight: 22.5 }
                        }
                    }
                },
                responses: {
                    "200": {
                        description: "Exercício atualizado",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/Exercicio" }
                            }
                        }
                    },
                    "400": { description: "Nenhum campo válido informado" },
                    "401": { $ref: "#/components/responses/Unauthorized" },
                    "403": { description: "Usuário sem permissão para alterar este exercício" },
                    "404": { description: "Exercício ou aluno não encontrado" }
                }
            },
            delete: {
                tags: ["Exercícios"],
                summary: "Excluir exercício",
                description: "Remove um exercício. Requer JWT e permissão sobre o exercício.",
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "string", example: "1" }
                    }
                ],
                responses: {
                    "200": { description: "Exercício excluído com sucesso" },
                    "401": { $ref: "#/components/responses/Unauthorized" },
                    "403": { description: "Usuário sem permissão para excluir este exercício" },
                    "404": { description: "Exercício não encontrado" }
                }
            }
        },

        "/register": {
            post: {
                tags: ["Autenticação"],
                summary: "Cadastrar usuário",
                description: "Cria uma conta de usuário. A senha é armazenada com hash.",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/RegisterInput" },
                            example: {
                                nome: "Maria Eduarda",
                                email: "maria@moveplus.com",
                                senha: "senha123"
                            }
                        }
                    }
                },
                responses: {
                    "201": {
                        description: "Usuário cadastrado com sucesso",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/UsuarioPublico" }
                            }
                        }
                    },
                    "400": { description: "Dados inválidos ou e-mail já cadastrado" },
                    "500": { description: "Erro interno do servidor" }
                }
            }
        },

        "/login": {
            post: {
                tags: ["Autenticação"],
                summary: "Realizar login",
                description: "Valida e-mail e senha e retorna um token JWT com validade de um dia.",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/LoginInput" },
                            example: {
                                email: "maria@moveplus.com",
                                senha: "senha123"
                            }
                        }
                    }
                },
                responses: {
                    "200": {
                        description: "Login realizado com sucesso",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/LoginResponse" }
                            }
                        }
                    },
                    "400": { description: "Dados ausentes ou e-mail inválido" },
                    "401": { description: "E-mail ou senha inválidos" },
                    "500": { description: "JWT_SECRET não configurado ou erro interno" }
                }
            }
        },
    },

    components: {
        securitySchemes: {
            bearerAuth: {
                type: "http",
                scheme: "bearer",
                bearerFormat: "JWT",
                description: "Informe o token JWT retornado pelo endpoint /login."
            }
        },

        responses: {
            Unauthorized: {
                description: "Token de autenticação ausente, inválido ou expirado."
            }
        },

        schemas: {
            Aluno: {
                type: "object",
                properties: {
                    id: { type: "integer", example: 1 },
                    name: { type: "string", example: "Maria Eduarda" }
                }
            },

            AlunoInput: {
                type: "object",
                required: ["name"],
                properties: {
                    name: { type: "string", minLength: 3, example: "Maria Eduarda" }
                }
            },

            Exercicio: {
                type: "object",
                properties: {
                    id: { type: "integer", example: 1 },
                    alunoId: { type: "integer", example: 1 },
                    name: { type: "string", example: "Supino reto" },
                    muscleGroup: { type: "string", example: "Peitoral" },
                    date: { type: "string", format: "date-time", example: "2026-12-18T10:00:00.000Z" },
                    sets: { type: "integer", example: 3 },
                    repetitions: { type: "integer", example: 12 },
                    weight: { type: "number", example: 20 },
                    notes: { type: "string", example: "Execução controlada" }
                }
            },

            ExercicioInput: {
                type: "object",
                required: ["alunoId", "name", "muscleGroup", "sets", "repetitions"],
                properties: {
                    alunoId: { type: "integer", minimum: 1, example: 1 },
                    name: { type: "string", minLength: 1, example: "Supino reto" },
                    muscleGroup: { type: "string", minLength: 1, example: "Peitoral" },
                    date: { type: "string", format: "date-time", example: "2026-12-18T10:00:00.000Z" },
                    sets: { type: "integer", minimum: 1, example: 3 },
                    repetitions: { type: "integer", minimum: 1, example: 12 },
                    weight: { type: "number", minimum: 0, example: 20 },
                    notes: { type: "string", example: "Execução controlada" }
                }
            },

            ExercicioAtualizacao: {
                type: "object",
                minProperties: 1,
                properties: {
                    alunoId: { type: "integer", minimum: 1, example: 1 },
                    name: { type: "string", minLength: 1, example: "Supino inclinado" },
                    muscleGroup: { type: "string", minLength: 1, example: "Peitoral" },
                    date: { type: "string", format: "date-time" },
                    sets: { type: "integer", minimum: 1, example: 4 },
                    repetitions: { type: "integer", minimum: 1, example: 15 },
                    weight: { type: "number", minimum: 0, example: 22.5 },
                    notes: { type: "string", example: "Aumentar carga gradualmente" }
                }
            },

            RegisterInput: {
                type: "object",
                required: ["nome", "email", "senha"],
                properties: {
                    nome: { type: "string", minLength: 1, example: "Maria Eduarda" },
                    email: { type: "string", format: "email", example: "maria@moveplus.com" },
                    senha: { type: "string", minLength: 6, example: "senha123" }
                }
            },

            LoginInput: {
                type: "object",
                required: ["email", "senha"],
                properties: {
                    email: { type: "string", format: "email", example: "maria@moveplus.com" },
                    senha: { type: "string", minLength: 1, example: "senha123" }
                }
            },

            UsuarioPublico: {
                type: "object",
                properties: {
                    message: { type: "string", example: "Usuário cadastrado com sucesso." },
                    usuario: {
                        type: "object",
                        properties: {
                            id: { type: "string", example: "usuario-id" },
                            nome: { type: "string", example: "Maria Eduarda" },
                            email: { type: "string", format: "email", example: "maria@moveplus.com" }
                        }
                    }
                }
            },

            LoginResponse: {
                type: "object",
                properties: {
                    message: { type: "string", example: "Login realizado com sucesso." },
                    usuario: {
                        type: "object",
                        properties: {
                            id: { type: "string", example: "usuario-id" },
                            nome: { type: "string", example: "Maria Eduarda" },
                            email: { type: "string", format: "email", example: "maria@moveplus.com" }
                        }
                    },
                    token: { type: "string", example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." }
                }
            },

            Academia: {
                type: "object",
                properties: {
                    _id: {
                        type: "string",
                        example: "673a123456789abcdef12345"
                    },
                    id: {
                        type: "integer",
                        example: 1
                    },
                    name: {
                        type: "string",
                        example: "Academia Fitness Life"
                    },
                    plans: {
                        type: "string",
                        example: "Mensal, Trimestral e Anual"
                    },
                    activities: {
                        type: "string",
                        example: "Musculação, Pilates e Funcional"
                    },
                    phone: {
                        type: "string",
                        example: "71999999999"
                    },
                    description: {
                        type: "string",
                        example: "Academia especializada em saúde e bem-estar"
                    },
                    cnpj: {
                        type: "string",
                        example: "12345678000199"
                    },
                    email: {
                        type: "string",
                        format: "email",
                        example: "contato@fitnesslife.com"
                    },
                    address: {
                        type: "string",
                        example: "Rua das Flores, 100, Salvador - BA"
                    },
                    openingHours: {
                        type: "string",
                        example: "Segunda a sábado, das 06h às 22h"
                    },
                    createdAt: {
                        type: "string",
                        format: "date-time",
                        example: "2026-11-19T10:00:00.000Z"
                    },
                    isActive: {
                        type: "boolean",
                        example: true
                    },
                    modalities: {
                        type: "array",
                        items: {
                            type: "string"
                        },
                        example: [
                            "Musculação",
                            "Pilates",
                            "Funcional"
                        ]
                    },
                    capacity: {
                        type: "number",
                        example: 200
                    }
                }
            },

            AcademiaInput: {
                type: "object",
                required: [
                    "id",
                    "name",
                    "plans",
                    "activities",
                    "phone",
                    "description",
                    "cnpj",
                    "email",
                    "address",
                    "openingHours"
                ],
                properties: {
                    id: {
                        type: "integer",
                        minimum: 1,
                        example: 1
                    },
                    name: {
                        type: "string",
                        minLength: 1,
                        example: "Academia Fitness Life"
                    },
                    plans: {
                        type: "string",
                        minLength: 1,
                        example: "Mensal, Trimestral e Anual"
                    },
                    activities: {
                        type: "string",
                        minLength: 1,
                        example: "Musculação, Pilates e Funcional"
                    },
                    phone: {
                        type: "string",
                        minLength: 1,
                        example: "71999999999"
                    },
                    description: {
                        type: "string",
                        minLength: 1,
                        example: "Academia especializada em saúde e bem-estar"
                    },
                    cnpj: {
                        type: "string",
                        minLength: 1,
                        example: "12345678000199"
                    },
                    email: {
                        type: "string",
                        format: "email",
                        example: "contato@fitnesslife.com"
                    },
                    address: {
                        type: "string",
                        minLength: 1,
                        example: "Rua das Flores, 100, Salvador - BA"
                    },
                    openingHours: {
                        type: "string",
                        minLength: 1,
                        example: "Segunda a sábado, das 06h às 22h"
                    },
                    isActive: {
                        type: "boolean",
                        example: true
                    },
                    modalities: {
                        type: "array",
                        items: {
                            type: "string"
                        },
                        example: [
                            "Musculação",
                            "Pilates",
                            "Funcional"
                        ]
                    },
                    capacity: {
                        type: "number",
                        minimum: 0,
                        example: 200
                    }
                }
            },

            AcademiaAtualizacao: {
                type: "object",
                minProperties: 1,
                properties: {
                    id: {
                        type: "integer",
                        minimum: 1,
                        example: 1
                    },
                    name: {
                        type: "string",
                        minLength: 1,
                        example: "Academia Power Fitness"
                    },
                    plans: {
                        type: "string",
                        example: "Mensal e Anual"
                    },
                    activities: {
                        type: "string",
                        example: "Musculação e Funcional"
                    },
                    phone: {
                        type: "string",
                        example: "71988888888"
                    },
                    description: {
                        type: "string",
                        example: "Academia com equipamentos modernos"
                    },
                    cnpj: {
                        type: "string",
                        example: "12345678000199"
                    },
                    email: {
                        type: "string",
                        format: "email",
                        example: "contato@powerfitness.com"
                    },
                    address: {
                        type: "string",
                        example: "Avenida Central, 200, Salvador - BA"
                    },
                    openingHours: {
                        type: "string",
                        example: "Segunda a sábado, das 05h às 23h"
                    },
                    isActive: {
                        type: "boolean",
                        example: true
                    },
                    modalities: {
                        type: "array",
                        items: {
                            type: "string"
                        },
                        example: [
                            "Musculação",
                            "Funcional"
                        ]
                    },
                    capacity: {
                        type: "number",
                        minimum: 0,
                        example: 300
                    }
                }
            },

            Erro: {
                type: "object",
                properties: {
                    mensagem: {
                        type: "string",
                        example: "Erro ao processar a solicitação"
                    }
                }
            }
        }
    }
} as const;
