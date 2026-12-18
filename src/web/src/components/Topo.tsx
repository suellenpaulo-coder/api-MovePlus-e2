import { useTheme } from "../context/ThemeContext";

export default function Topo({ titulo, valor }: { titulo: string; valor: string }) {
    const { tema, alternarTema } = useTheme();

    return (
        <div className="topo">
            <div>
                <p className="topo-titulo">{titulo}</p>
                <p className="topo-valor">{valor}</p>
            </div>
            <button className="botao-tema" onClick={alternarTema} aria-label="Alternar tema">
                {tema === "dark" ? "☀️" : "🌙"}
            </button>
        </div>
    );
}
