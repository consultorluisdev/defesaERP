import api, { ensureApiList } from "./api";

export interface UltimoAlerta {
  id: number;
  alerta: string;
  tempo: string;
  cidade: string;
  nivel: string;
  dataHora: string;
}

export interface EquipeEmCampo {
  id: number;
  nome: string;
  status: string;
  local: string;
  icone: string;
}

export interface OcorrenciaRecente {
  id: number;
  numeroProtocolo: string;
  tipoOcorrencia: string;
  cidade: string;
  status: string;
  prioridade: string;
  dataHora: string;
}

export interface DashboardResponse {
  alertasAtivos: number;
  ocorrenciaAbertas: number;
  abrigosDisponiveis: number;
  riscoGeral: string;
  equipesEmCampo: string;
  temperatura: number;
  umidade: number;
  velocidadeVento: number;
  indiceRisco: number;
  cidades: {
    nome: string;
    clima: string;
    temperatura: string;
    risco: string;
  }[];
  ultimosAlertas: UltimoAlerta[];
  equipes: EquipeEmCampo[];
  ocorrenciasRecentes: OcorrenciaRecente[];
}

type DashboardSummaryResponse = Omit<DashboardResponse, "ocorrenciasRecentes">;

export const dashboardService = {
  async getResumo(): Promise<DashboardResponse> {
    const [summaryResponse, occurrencesResponse] = await Promise.all([
      api.get<DashboardSummaryResponse>("/Dashboard"),
      api.get<unknown>("/Dashboard/ocorrencias-recentes"),
    ]);

    return {
      ...summaryResponse.data,
      ultimosAlertas: ensureApiList<UltimoAlerta>(
        summaryResponse.data.ultimosAlertas,
        "últimos alertas",
      ),
      equipes: ensureApiList<EquipeEmCampo>(
        summaryResponse.data.equipes,
        "equipes em campo",
      ),
      ocorrenciasRecentes: ensureApiList<OcorrenciaRecente>(
        occurrencesResponse.data,
        "ocorrências recentes",
      ),
    };
  },
};
