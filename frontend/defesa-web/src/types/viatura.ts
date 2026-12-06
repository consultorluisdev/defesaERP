export interface Viatura {
  id: number;
  prefixo: string;
  placa: string;
  modelo: string;
  marca: string;
  ano: number;
  tipo: string;
  status: string;
  kmAtual: number;
  capacidadeCombustivel: number;
  nivelCombustivel: number;
  ultimaManutencao?: string | null;
  proximaManutencao?: string | null;
  localizacaoAtual?: string | null;
  responsavel?: string | null;
  observacoes?: string | null;
  createdAt: string;
  updatedAt?: string | null;
}

export interface CreateViaturaDto {
  prefixo: string;
  placa: string;
  modelo: string;
  marca: string;
  ano: number;
  tipo: string;
  kmAtual: number;
  capacidadeCombustivel: number;
  nivelCombustivel: number;
  ultimaManutencao?: string;
  proximaManutencao?: string;
  localizacaoAtual?: string;
  responsavel?: string;
  observacoes?: string;
}

export interface UpdateViaturaDto extends Partial<CreateViaturaDto> {
  status?: string;
}

export const TiposViatura = [
  "Ambulância",
  "Caminhão",
  "Pick-up",
  "Carro",
  "Van",
  "Motocicleta",
  "Barco",
  "Outros",
] as const;

export const StatusViatura = [
  "Disponível",
  "Em Uso",
  "Manutenção",
  "Inativa",
] as const;
