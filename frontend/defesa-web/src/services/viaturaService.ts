import api from "./api";
import { Viatura, CreateViaturaDto, UpdateViaturaDto } from "../types/viatura";

export const viaturaService = {
  async getAll(): Promise<Viatura[]> {
    const response = await api.get<Viatura[]>("/Viaturas");
    return response.data;
  },

  async getById(id: number): Promise<Viatura> {
    const response = await api.get<Viatura>(`/Viaturas/${id}`);
    return response.data;
  },

  async create(dto: CreateViaturaDto): Promise<Viatura> {
    const response = await api.post<Viatura>("/Viaturas", dto);
    return response.data;
  },

  async update(id: number, dto: UpdateViaturaDto): Promise<Viatura> {
    const response = await api.put<Viatura>(`/Viaturas/${id}`, dto);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await api.delete(`/Viaturas/${id}`);
  },

  async getDisponiveis(): Promise<Viatura[]> {
    const response = await api.get<Viatura[]>("/Viaturas/dashboard/disponiveis");
    return response.data;
  },

  async getManutencaoVencida(): Promise<Viatura[]> {
    const response = await api.get<Viatura[]>("/Viaturas/dashboard/manutencao-vencida");
    return response.data;
  },
};
