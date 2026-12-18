import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Zap, LogOut } from "lucide-react";
import { api } from "../api/client";
import type { Treino } from "../api/types";
import { useAuth } from "../context/AuthContext";
import Topo from "../components/Topo";
import NavInferior from "../components/NavInferior";
import IconeGlitch from "../components/IconeGlitch";

interface ExercicioRecente {
    nome: string;
    grupo: string;
    quando: string;
}

function formatarData(iso: string): string {
    return new Date(iso).toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
    });
}

export default function Home() {
    const { usuario, sair } = useAuth();
    const navigate = useNavigate();

    const [carregando, setCarregando] = useState(true);
    const [recentes, setRecentes] = useState<ExercicioRecente[]>([]);
    const [treinoEmAndamento, setTreinoEmAndamento] = useState<Treino | null>(null);

    useEffect(() => {
        let ativo = true;

        api.get<Treino[]>("/treinos").then((treinos) => {
            if (!ativo) return;

            const emAndamento = treinos.find((treino) => !treino.finalizadoEm);
            setTreinoEmAndamento(emAndamento ?? null);

            const itensFinalizados = treinos
                .flatMap((treino) =>
                    treino.itens
                        .filter((item) => item.finalizadoEm)
                        .map((item) => ({
                            nome: item.exercicio?.name ?? "Exercício",
                            grupo: item.exercicio?.muscleGroup ?? "",
                            quando: item.finalizadoEm as string
                        }))
                )
                .sort((a, b) => (a.quando < b.quando ? 1 : -1))
                .slice(0, 5);

            setRecentes(itensFinalizados);
            setCarregando(false);
        }).catch(() => setCarregando(false));

        return () => {
            ativo = false;
        };
    }, []);

    return (
        <div className="tela">
            <Topo titulo="Bem-vindo(a)" valor={usuario?.nome ?? ""} />

            <div className="conteudo">
                <div className="cartao cartao-destaque">
                    <p className="rotulo rotulo-claro">Pronto para treinar?</p>
                    <button
                        className="botao botao-sucesso"
                        style={{ marginTop: 10 }}
                        onClick={() => navigate(treinoEmAndamento ? `/treino/${treinoEmAndamento.id}` : "/treino")}
                    >
                        <IconeGlitch icon={Zap} tamanho={16} />
                        {treinoEmAndamento ? "Continuar treino" : "Iniciar treino"}
                    </button>
                </div>

                <div>
                    <div className="secao-titulo">
                        <h2>Exercícios recentes</h2>
                    </div>

                    {carregando && <p className="carregando">Carregando...</p>}

                    {!carregando && recentes.length === 0 && (
                        <p className="vazio">Você ainda não concluiu nenhum exercício.</p>
                    )}

                    {!carregando && recentes.length > 0 && (
                        <div className="lista" style={{ marginTop: 10 }}>
                            {recentes.map((item, indice) => (
                                <div className="cartao item-lista" key={indice}>
                                    <div className="item-lista-texto">
                                        <p className="item-lista-titulo">{item.nome}</p>
                                        <p className="item-lista-sub">{item.grupo}</p>
                                    </div>
                                    <p className="item-lista-sub">{formatarData(item.quando)}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <button className="botao botao-fantasma" onClick={sair}>
                    <IconeGlitch icon={LogOut} tamanho={16} />
                    Sair da conta
                </button>
            </div>

            <NavInferior />
        </div>
    );
}
