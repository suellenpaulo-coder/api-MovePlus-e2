import { useEffect, useState } from "react";
import { api, ApiError } from "../api/client";
import type { Academia, Assinatura as AssinaturaTipo } from "../api/types";
import Topo from "../components/Topo";
import NavInferior from "../components/NavInferior";

export default function Assinatura() {
    const [assinaturas, setAssinaturas] = useState<AssinaturaTipo[]>([]);
    const [academias, setAcademias] = useState<Academia[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);
    const [planoEscolhido, setPlanoEscolhido] = useState<Record<number, string>>({});

    async function carregar() {
        setCarregando(true);
        try {
            const [listaAssinaturas, listaAcademias] = await Promise.all([
                api.get<AssinaturaTipo[]>("/assinaturas"),
                api.get<Academia[]>("/academias")
            ]);
            setAssinaturas(listaAssinaturas);
            setAcademias(listaAcademias);
        } catch {
            setErro("Não foi possível carregar os dados.");
        } finally {
            setCarregando(false);
        }
    }

    useEffect(() => {
        carregar();
    }, []);

    const assinaturaAtiva = assinaturas.find((assinatura) => assinatura.ativa);

    async function assinar(academiaId: number) {
        setErro(null);
        const tipoPlano = planoEscolhido[academiaId];

        if (!tipoPlano) {
            setErro("Escolha um plano antes de assinar.");
            return;
        }

        try {
            await api.post("/assinaturas", { academiaId, tipoPlano });
            await carregar();
        } catch (erroCapturado) {
            setErro(
                erroCapturado instanceof ApiError
                    ? erroCapturado.message
                    : "Não foi possível assinar este plano."
            );
        }
    }

    async function cancelar(id: number) {
        try {
            await api.patch(`/assinaturas/${id}`, { ativa: false });
            await carregar();
        } catch {
            setErro("Não foi possível cancelar a assinatura.");
        }
    }

    return (
        <div className="tela">
            <Topo titulo="Assinatura" valor={assinaturaAtiva ? assinaturaAtiva.tipoPlano : "Sem plano"} />

            <div className="conteudo">
                {erro && <p className="erro">{erro}</p>}
                {carregando && <p className="carregando">Carregando...</p>}

                {!carregando && assinaturaAtiva && (
                    <div className="cartao cartao-destaque">
                        <p className="rotulo rotulo-claro">Plano ativo</p>
                        <p style={{ fontSize: 18, fontWeight: 700, margin: "4px 0" }}>
                            {assinaturaAtiva.academia?.name ?? "Academia"} · {assinaturaAtiva.tipoPlano}
                        </p>
                        <button
                            className="botao"
                            style={{
                                marginTop: 10,
                                background: "rgba(2, 16, 25, 0.16)",
                                boxShadow: "inset 0 0 0 1px rgba(2, 16, 25, 0.45)",
                                color: "var(--cor-texto-invertido)"
                            }}
                            onClick={() => cancelar(assinaturaAtiva.id)}
                        >
                            Cancelar assinatura
                        </button>
                    </div>
                )}

                <div>
                    <div className="secao-titulo">
                        <h2>Academias</h2>
                    </div>

                    <div className="lista" style={{ marginTop: 10 }}>
                        {academias.map((academia) => {
                            const planos = academia.plans.split(",").map((p) => p.trim()).filter(Boolean);

                            return (
                                <div className="cartao" key={academia.id}>
                                    <p className="item-lista-titulo">{academia.name}</p>
                                    <p className="item-lista-sub">{academia.activities}</p>
                                    <p className="item-lista-sub">{academia.address}</p>

                                    <div className="campo" style={{ marginTop: 10 }}>
                                        <select
                                            value={planoEscolhido[academia.id] ?? ""}
                                            onChange={(e) =>
                                                setPlanoEscolhido((atual) => ({
                                                    ...atual,
                                                    [academia.id]: e.target.value
                                                }))
                                            }
                                        >
                                            <option value="">Escolha um plano</option>
                                            {planos.map((plano) => (
                                                <option key={plano} value={plano}>
                                                    {plano}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <button
                                        className="botao botao-primario"
                                        style={{ marginTop: 10, width: "100%" }}
                                        onClick={() => assinar(academia.id)}
                                    >
                                        Assinar
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            <NavInferior />
        </div>
    );
}
