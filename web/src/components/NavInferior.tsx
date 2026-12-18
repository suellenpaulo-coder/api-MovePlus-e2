import { useLocation, useNavigate } from "react-router-dom";

const ABAS = [
    { caminho: "/", icone: "🏠", rotulo: "Home" },
    { caminho: "/treino", icone: "💪", rotulo: "Treino" },
    { caminho: "/assinatura", icone: "🏷️", rotulo: "Plano" }
];

export default function NavInferior() {
    const navigate = useNavigate();
    const localizacao = useLocation();

    return (
        <nav className="nav-inferior">
            {ABAS.map((aba) => (
                <button
                    key={aba.caminho}
                    className={`nav-item ${localizacao.pathname === aba.caminho ? "ativo" : ""}`}
                    onClick={() => navigate(aba.caminho)}
                >
                    <span className="icone">{aba.icone}</span>
                    {aba.rotulo}
                </button>
            ))}
        </nav>
    );
}
