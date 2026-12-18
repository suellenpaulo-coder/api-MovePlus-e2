import {
    createContext,
    useContext,
    useState,
    type ReactNode
} from "react";
import { api } from "../api/client";
import type { Usuario } from "../api/types";

interface AuthContextValue {
    usuario: Usuario | null;
    carregando: boolean;
    login: (email: string, senha: string) => Promise<void>;
    cadastrar: (nome: string, email: string, senha: string) => Promise<void>;
    sair: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function usuarioSalvo(): Usuario | null {
    const bruto = localStorage.getItem("moveplus_usuario");
    return bruto ? (JSON.parse(bruto) as Usuario) : null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
    const [usuario, setUsuario] = useState<Usuario | null>(usuarioSalvo());
    const [carregando, setCarregando] = useState(false);

    function salvarSessao(token: string, usuarioLogado: Usuario) {
        localStorage.setItem("moveplus_token", token);
        localStorage.setItem("moveplus_usuario", JSON.stringify(usuarioLogado));
        setUsuario(usuarioLogado);
    }

    async function login(email: string, senha: string) {
        setCarregando(true);
        try {
            const resposta = await api.post<{ usuario: Usuario; token: string }>(
                "/login",
                { email, senha }
            );
            salvarSessao(resposta.token, resposta.usuario);
        } finally {
            setCarregando(false);
        }
    }

    async function cadastrar(nome: string, email: string, senha: string) {
        setCarregando(true);
        try {
            await api.post("/register", { nome, email, senha });
            await login(email, senha);
        } finally {
            setCarregando(false);
        }
    }

    function sair() {
        localStorage.removeItem("moveplus_token");
        localStorage.removeItem("moveplus_usuario");
        setUsuario(null);
    }

    return (
        <AuthContext.Provider
            value={{ usuario, carregando, login, cadastrar, sair }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth(): AuthContextValue {
    const contexto = useContext(AuthContext);

    if (!contexto) {
        throw new Error("useAuth precisa estar dentro de um AuthProvider");
    }

    return contexto;
}
