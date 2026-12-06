export interface Abrigo {
  id: number;
  nome: string;
  disponivel: boolean;
  capacidade: number;
}

export interface CreateAbrigoDto {
  nome: string;
  disponivel: boolean;
  capacidade: number;
}

export interface UpdateAbrigoDto {
  nome?: string;
  disponivel?: boolean;
  capacidade?: number;
}
