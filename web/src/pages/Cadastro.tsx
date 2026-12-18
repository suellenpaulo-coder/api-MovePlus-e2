import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ApiError } from "../api/client";

export default function Cadastro() {
    const { cadastrar, carregando } = useAuth();
    const navigate = useNavigate();

    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [erro, setErro] = useState<string | null>(null);

    async function aoEnviar(evento: FormEvent) {
        evento.preventDefault();
        setErro(null);

        try {
            await cadastrar(nome, email, senha);
            navigate("/");
        } catch (erroCapturado) {
            setErro(
                erroCapturado instanceof ApiError
                    ? erroCapturado.message
                    : "Não foi possível criar sua conta. Tente novamente."
            );
        }
    }

    return (
        <div className="tela">
            <div className="conteudo-auth">
                <div className="marca">
                    <p className="marca-nome">
                        <span className="glitch" data-text="MovePlus">
                            Move<span>Plus</span>
                        </span>
                    </p>
                    <p className="marca-sub">Crie sua conta para começar</p>
                </div>

                <form className="cartao" style={{ display: "flex", flexDirection: "column", gap: 14 }} onSubmit={aoEnviar}>
                    {erro && <p className="erro">{erro}</p>}

                    <div className="campo">
                        <label htmlFor="nome">Nome</label>
                        <input
                            id="nome"
                            type="text"
                            value={nome}
                            onChange={(evento) => setNome(evento.target.value)}
                            required
                        />
                    </div>

                    <div className="campo">
                        <label htmlFor="email">E-mail</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(evento) => setEmail(evento.target.value)}
                            required
                        />
                    </div>

                    <div className="campo">
                        <label htmlFor="senha">Senha</label>
                        <input
                            id="senha"
                            type="password"
                            minLength={6}
                            value={senha}
                            onChange={(evento) => setSenha(evento.target.value)}
                            required
                        />
                    </div>

                    <button className="botao botao-primario" type="submit" disabled={carregando}>
                        {carregando ? "Criando conta..." : "Criar conta"}
                    </button>
                </form>

                <p className="link-sutil">
                    Já tem conta?{" "}
                    <Link to="/login" style={{ color: "var(--cor-primaria)", fontWeight: 700 }}>
                        Entrar
                    </Link>
                </p>
            </div>
        </div>
    );
}
