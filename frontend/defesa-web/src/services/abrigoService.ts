import api from "./api";
import { Abrigo, CreateAbrigoDto, UpdateAbrigoDto } from "../types/abrigo";

export const abrigoService = {
  async getAll(): Promise<Abrigo[]> {
    const response = await api.get<Abrigo[]>("/Abrigos");
    return response.data;
  },

  async getById(id: number): Promise<Abrigo> {
    const response = await api.get<Abrigo>(`/Abrigos/${id}`);
    return response.data;
  },

  async create(dto: CreateAbrigoDto): Promise<Abrigo> {
    const response = await api.post<Abrigo>("/Abrigos", dto);
    return response.data;
  },

  async update(id: number, dto: UpdateAbrigoDto): Promise<Abrigo> {
    const response = await api.put<Abrigo>(`/Abrigos/${id}`, dto);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await api.delete(`/Abrigos/${id}`);
  },

  async getDisponiveis(): Promise<Abrigo[]> {
    const response = await api.get<Abrigo[]>("/Abrigos/dashboard/disponiveis");
    return response.data;
  },
};
