import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import IconeGlitch from "./IconeGlitch";

export default function Topo({ titulo, valor }: { titulo: string; valor: string }) {
    const { tema, alternarTema } = useTheme();

    return (
        <div className="topo">
            <div>
                <p className="topo-titulo">{titulo}</p>
                <p className="topo-valor">{valor}</p>
            </div>
            <button className="botao-tema" onClick={alternarTema} aria-label="Alternar tema">
                <IconeGlitch icon={tema === "dark" ? Sun : Moon} tamanho={18} />
            </button>
        </div>
    );
}
