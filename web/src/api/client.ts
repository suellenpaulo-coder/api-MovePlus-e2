const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export class ApiError extends Error {
    status: number;

    constructor(status: number, mensagem: string) {
        super(mensagem);
        this.status = status;
    }
}

function obterToken(): string | null {
    return localStorage.getItem("moveplus_token");
}

async function requisitar<T>(
    caminho: string,
    opcoes: RequestInit = {}
): Promise<T> {
    const token = obterToken();

    const resposta = await fetch(`${API_URL}${caminho}`, {
        ...opcoes,
        headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...opcoes.headers
        }
    });

    const corpo = resposta.status === 204 ? null : await resposta.json().catch(() => null);

    if (!resposta.ok) {
        const mensagem =
            corpo?.mensagem ?? corpo?.message ?? "Erro inesperado na requisição.";
        throw new ApiError(resposta.status, mensagem);
    }

    return corpo as T;
}

export const api = {
    get: <T>(caminho: string) => requisitar<T>(caminho, { method: "GET" }),

    post: <T>(caminho: string, dados?: unknown) =>
        requisitar<T>(caminho, {
            method: "POST",
            ...(dados !== undefined ? { body: JSON.stringify(dados) } : {})
        }),

    patch: <T>(caminho: string, dados?: unknown) =>
        requisitar<T>(caminho, {
            method: "PATCH",
            ...(dados !== undefined ? { body: JSON.stringify(dados) } : {})
        }),

    delete: <T>(caminho: string) => requisitar<T>(caminho, { method: "DELETE" })
};
