export interface Usuario {
    id: string;
    nome: string;
    email: string;
}

export interface Exercicio {
    id: number;
    name: string;
    muscleGroup: string;
}

export interface ItemTreino {
    id: number;
    treinoId: number;
    exercicioId: number;
    sets: number;
    repetitions: number;
    weight: number | null;
    notes: string | null;
    iniciadoEm: string | null;
    finalizadoEm: string | null;
    exercicio?: Exercicio;
}

export interface Treino {
    id: number;
    alunoId: number;
    usuarioId: string;
    iniciadoEm: string;
    finalizadoEm: string | null;
    itens: ItemTreino[];
}

export interface Academia {
    id: number;
    name: string;
    plans: string;
    activities: string;
    phone: string;
    description: string;
    address: string;
    openingHours: string;
    modalities: string[];
    capacity: number;
}

export interface Assinatura {
    id: number;
    usuarioId: string;
    academiaId: number;
    tipoPlano: string;
    dataInicio: string;
    dataFim: string | null;
    ativa: boolean;
    academia?: Academia;
}
