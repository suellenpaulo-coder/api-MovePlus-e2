import type { LucideIcon } from "lucide-react";

interface IconeGlitchProps {
    icon: LucideIcon;
    tamanho?: number;
}

// ÍCONE TÉCNICO COM EFEITO GLITCH (3 CAMADAS SOBREPOSTAS: BASE + CIANO + VERDE)
export default function IconeGlitch({ icon: Icon, tamanho = 18 }: IconeGlitchProps) {
    return (
        <span className="icone-glitch" style={{ width: tamanho, height: tamanho }}>
            <Icon size={tamanho} strokeWidth={2} />
            <Icon size={tamanho} strokeWidth={2} className="camada camada-azul" aria-hidden="true" />
            <Icon size={tamanho} strokeWidth={2} className="camada camada-verde" aria-hidden="true" />
        </span>
    );
}
