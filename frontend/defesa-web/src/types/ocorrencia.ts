export type StatusOcorrencia = "Aberta" | "Em Andamento" | "Concluída" | "Cancelada";

export type PrioridadeOcorrencia = "Baixa" | "Média" | "Alta" | "Crítica";

export type TipoOcorrencia =
    | "Alagamento"
    | "Deslizamento"
    | "Incêndio"
    | "Queda de Árvore"
    | "Microexplosão"
    | "Resgate"
    | "Interdição"
    | "Outros";

export interface Ocorrencia {
    id: number;
    numeroProtocolo: string;
    tipoOcorrencia: TipoOcorrencia;
    descricao: string;
    dataHora: string;
    cidade: string;
    bairro: string;
    endereco: string;
    latitude: string | null;
    longitude: string | null;
    status: StatusOcorrencia;
    prioridade: PrioridadeOcorrencia;
    responsavel: string | null;
    telefoneSolicitante: string | null;
    nomeSolicitante: string | null;
    observacoes: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface OcorrenciaCampoHistorico {
    antes: string | null;
    depois: string | null;
}

export interface OcorrenciaHistorico {
    id: number;
    ocorrenciaId: number;
    numeroProtocolo: string;
    acao: "Criada" | "Atualizada" | "Excluída";
    usuarioId: string | null;
    usuario: string;
    dataHoraUtc: string;
    alteracoes: Record<string, OcorrenciaCampoHistorico>;
}

export interface CriarOcorrenciaDto {
    tipoOcorrencia: TipoOcorrencia;
    descricao: string;
    dataHora: string;
    cidade: string;
    bairro: string;
    endereco: string;
    latitude?: string;
    longitude?: string;
    prioridade?: PrioridadeOcorrencia;
    responsavel?: string;
    telefoneSolicitante?: string;
    nomeSolicitante?: string;
    observacoes?: string;
}

export interface AtualizarOcorrenciaDto {
    tipoOcorrencia?: TipoOcorrencia;
    descricao?: string;
    cidade?: string;
    bairro?: string;
    endereco?: string;
    latitude?: string;
    longitude?: string;
    status?: StatusOcorrencia;
    prioridade?: PrioridadeOcorrencia;
    responsavel?: string;
    telefoneSolicitante?: string;
    nomeSolicitante?: string;
    observacoes?: string;
    dataHora?: string;
}

export interface OcorrenciaFiltros {
    status?: StatusOcorrencia | "Todas";
    tipo?: TipoOcorrencia | "Todos";
    prioridade?: PrioridadeOcorrencia | "Todas";
    busca?: string;
}
