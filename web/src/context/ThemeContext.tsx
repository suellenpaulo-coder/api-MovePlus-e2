import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode
} from "react";

type Tema = "dark" | "light";

interface ThemeContextValue {
    tema: Tema;
    alternarTema: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function temaSalvo(): Tema {
    const bruto = localStorage.getItem("moveplus_tema");
    return bruto === "light" ? "light" : "dark";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [tema, setTema] = useState<Tema>(temaSalvo());

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", tema);
        localStorage.setItem("moveplus_tema", tema);
    }, [tema]);

    function alternarTema() {
        setTema((atual) => (atual === "dark" ? "light" : "dark"));
    }

    return (
        <ThemeContext.Provider value={{ tema, alternarTema }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme(): ThemeContextValue {
    const contexto = useContext(ThemeContext);

    if (!contexto) {
        throw new Error("useTheme precisa estar dentro de um ThemeProvider");
    }

    return contexto;
}
