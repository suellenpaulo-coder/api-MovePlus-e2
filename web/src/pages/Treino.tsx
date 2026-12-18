import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Play, CheckCircle2, Dumbbell } from "lucide-react";
import { api, ApiError } from "../api/client";
import type { Exercicio, Treino as TreinoTipo } from "../api/types";
import Topo from "../components/Topo";
import NavInferior from "../components/NavInferior";
import IconeGlitch from "../components/IconeGlitch";

interface ExercicioSelecionado {
    exercicioId: number;
    sets: string;
    repetitions: string;
    weight: string;
}

function statusItem(item: { iniciadoEm: string | null; finalizadoEm: string | null }) {
    if (item.finalizadoEm) return { texto: "Concluído", classe: "selo-concluido" };
    if (item.iniciadoEm) return { texto: "Em andamento", classe: "selo-andamento" };
    return { texto: "Pendente", classe: "selo-pendente" };
}

export default function Treino() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [catalogo, setCatalogo] = useState<Exercicio[]>([]);
    const [selecionados, setSelecionados] = useState<Record<number, ExercicioSelecionado>>({});
    const [treino, setTreino] = useState<TreinoTipo | null>(null);
    const [carregando, setCarregando] = useState(true);
    const [enviando, setEnviando] = useState(false);
    const [erro, setErro] = useState<string | null>(null);

    useEffect(() => {
        setCarregando(true);
        setErro(null);

        if (id) {
            api.get<TreinoTipo>(`/treinos/${id}`)
                .then(setTreino)
                .catch(() => setErro("Não foi possível carregar este treino."))
                .finally(() => setCarregando(false));
        } else {
            api.get<Exercicio[]>("/exercicios")
                .then(setCatalogo)
                .catch(() => setErro("Não foi possível carregar o catálogo de exercícios."))
                .finally(() => setCarregando(false));
        }
    }, [id]);

    function alternarSelecao(exercicioId: number) {
        setSelecionados((atual) => {
            const copia = { ...atual };

            if (copia[exercicioId]) {
                delete copia[exercicioId];
            } else {
                copia[exercicioId] = {
                    exercicioId,
                    sets: "3",
                    repetitions: "10",
                    weight: ""
                };
            }

            return copia;
        });
    }

    function atualizarCampo(
        exercicioId: number,
        campo: "sets" | "repetitions" | "weight",
        valor: string
    ) {
        setSelecionados((atual) => ({
            ...atual,
            [exercicioId]: { ...atual[exercicioId]!, [campo]: valor }
        }));
    }

    async function criarTreino() {
        setErro(null);
        const itens = Object.values(selecionados);

        if (itens.length === 0) {
            setErro("Escolha pelo menos um exercício.");
            return;
        }

        setEnviando(true);

        try {
            const novoTreino = await api.post<TreinoTipo>("/treinos", {
                itens: itens.map((item) => ({
                    exercicioId: item.exercicioId,
                    sets: Number(item.sets),
                    repetitions: Number(item.repetitions),
                    ...(item.weight ? { weight: Number(item.weight) } : {})
                }))
            });

            navigate(`/treino/${novoTreino.id}`);
        } catch (erroCapturado) {
            setErro(
                erroCapturado instanceof ApiError
                    ? erroCapturado.message
                    : "Não foi possível criar o treino."
            );
        } finally {
            setEnviando(false);
        }
    }

    async function iniciarItem(itemId: number) {
        if (!treino) return;
        await api.patch(`/treinos/${treino.id}/itens/${itemId}/iniciar`);
        const atualizado = await api.get<TreinoTipo>(`/treinos/${treino.id}`);
        setTreino(atualizado);
    }

    async function finalizarItem(itemId: number) {
        if (!treino) return;
        await api.patch(`/treinos/${treino.id}/itens/${itemId}/finalizar`);
        const atualizado = await api.get<TreinoTipo>(`/treinos/${treino.id}`);
        setTreino(atualizado);
    }

    if (id) {
        return (
            <div className="tela">
                <Topo titulo="Treino" valor={treino?.finalizadoEm ? "Concluído" : "Em andamento"} />

                <div className="conteudo">
                    {carregando && <p className="carregando">Carregando...</p>}
                    {erro && <p className="erro">{erro}</p>}

                    {treino && (
                        <div className="lista">
                            {treino.itens.map((item) => {
                                const status = statusItem(item);

                                return (
                                    <div className="cartao" key={item.id}>
                                        <div className="item-lista">
                                            <div className="item-lista-texto">
                                                <p className="item-lista-titulo">{item.exercicio?.name}</p>
                                                <p className="item-lista-sub">
                                                    {item.exercicio?.muscleGroup} · {item.sets}x{item.repetitions}
                                                    {item.weight ? ` · ${item.weight}kg` : ""}
                                                </p>
                                            </div>
                                            <span className={`selo ${status.classe}`}>{status.texto}</span>
                                        </div>

                                        {!item.iniciadoEm && (
                                            <button
                                                className="botao botao-primario"
                                                style={{ marginTop: 10, width: "100%" }}
                                                onClick={() => iniciarItem(item.id)}
                                            >
                                                <IconeGlitch icon={Play} tamanho={16} />
                                                Iniciar exercício
                                            </button>
                                        )}

                                        {item.iniciadoEm && !item.finalizadoEm && (
                                            <button
                                                className="botao botao-sucesso"
                                                style={{ marginTop: 10, width: "100%" }}
                                                onClick={() => finalizarItem(item.id)}
                                            >
                                                <IconeGlitch icon={CheckCircle2} tamanho={16} />
                                                Finalizar exercício
                                            </button>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    <button className="botao botao-fantasma" onClick={() => navigate("/treino")}>
                        <IconeGlitch icon={Dumbbell} tamanho={16} />
                        Iniciar outro treino
                    </button>
                </div>

                <NavInferior />
            </div>
        );
    }

    return (
        <div className="tela">
            <Topo titulo="Montar treino" valor={`${Object.keys(selecionados).length} escolhidos`} />

            <div className="conteudo">
                {erro && <p className="erro">{erro}</p>}
                {carregando && <p className="carregando">Carregando catálogo...</p>}

                {!carregando && (
                    <div className="lista">
                        {catalogo.map((exercicio) => {
                            const selecionado = selecionados[exercicio.id];

                            return (
                                <div className="exercicio-escolha" key={exercicio.id}>
                                    <div
                                        className="exercicio-escolha-topo"
                                        onClick={() => alternarSelecao(exercicio.id)}
                                        style={{ cursor: "pointer" }}
                                    >
                                        <div className="item-lista-texto">
                                            <p className="item-lista-titulo">{exercicio.name}</p>
                                            <p className="item-lista-sub">{exercicio.muscleGroup}</p>
                                        </div>
                                        <input type="checkbox" checked={!!selecionado} readOnly />
                                    </div>

                                    {selecionado && (
                                        <div className="exercicio-escolha-campos">
                                            <input
                                                type="number"
                                                placeholder="Séries"
                                                value={selecionado.sets}
                                                onChange={(e) => atualizarCampo(exercicio.id, "sets", e.target.value)}
                                            />
                                            <input
                                                type="number"
                                                placeholder="Reps"
                                                value={selecionado.repetitions}
                                                onChange={(e) => atualizarCampo(exercicio.id, "repetitions", e.target.value)}
                                            />
                                            <input
                                                type="number"
                                                placeholder="Peso (kg)"
                                                value={selecionado.weight}
                                                onChange={(e) => atualizarCampo(exercicio.id, "weight", e.target.value)}
                                            />
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}

                <button
                    className="botao botao-primario"
                    onClick={criarTreino}
                    disabled={enviando}
                >
                    <IconeGlitch icon={Play} tamanho={16} />
                    {enviando ? "Iniciando..." : "Iniciar treino"}
                </button>
            </div>

            <NavInferior />
        </div>
    );
}
