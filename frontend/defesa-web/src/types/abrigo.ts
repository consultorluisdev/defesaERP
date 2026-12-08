export interface Abrigo {
  id: number;
  nome: string;
  disponivel: boolean;
  capacidade: number;
  latitude: number | null;
  longitude: number | null;
}

export interface CreateAbrigoDto {
  nome: string;
  disponivel: boolean;
  capacidade: number;
  latitude: number;
  longitude: number;
}

export interface UpdateAbrigoDto {
  nome?: string;
  disponivel?: boolean;
  capacidade?: number;
}
