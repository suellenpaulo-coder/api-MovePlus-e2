import { useLocation, useNavigate } from "react-router-dom";
import { Home, Dumbbell, Tag } from "lucide-react";
import IconeGlitch from "./IconeGlitch";

const ABAS = [
    { caminho: "/", icone: Home, rotulo: "Home" },
    { caminho: "/treino", icone: Dumbbell, rotulo: "Treino" },
    { caminho: "/assinatura", icone: Tag, rotulo: "Plano" }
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
                    <span className="icone">
                        <IconeGlitch icon={aba.icone} tamanho={20} />
                    </span>
                    {aba.rotulo}
                </button>
            ))}
        </nav>
    );
}
