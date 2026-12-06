export interface Risco {
  id: number;
  titulo: string;
  tipo: string;
  nivel: string;
  status: string;
  cidade: string;
  bairro: string;
  endereco: string;
  latitude?: string | null;
  longitude?: string | null;
  descricao?: string | null;
  responsavel?: string | null;
  observacoes?: string | null;
  dataIdentificacao: string;
  createdAt: string;
  updatedAt?: string | null;
}

export interface CreateRiscoDto {
  titulo: string;
  tipo: string;
  nivel: string;
  cidade: string;
  bairro: string;
  endereco: string;
  latitude?: string;
  longitude?: string;
  descricao?: string;
  responsavel?: string;
  observacoes?: string;
  dataIdentificacao: string;
}

export interface UpdateRiscoDto extends Partial<CreateRiscoDto> {
  status?: string;
}

export const TiposRisco = [
  "Deslizamento",
  "Alagamento",
  "Enchente",
  "Erosão",
  "Incêndio",
  "Estrutural",
  "Outros",
] as const;

export const NiveisRisco = ["Baixo", "Moderado", "Alto", "Crítico"] as const;

export const StatusRisco = ["Ativo", "Monitorado", "Resolvido"] as const;
