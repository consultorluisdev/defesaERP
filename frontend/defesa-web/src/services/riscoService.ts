import api from "./api";
import { Risco, CreateRiscoDto, UpdateRiscoDto } from "../types/risco";

export const riscoService = {
  async getAll(): Promise<Risco[]> {
    const response = await api.get<Risco[]>("/Riscos");
    return response.data;
  },

  async getById(id: number): Promise<Risco> {
    const response = await api.get<Risco>(`/Riscos/${id}`);
    return response.data;
  },

  async create(dto: CreateRiscoDto): Promise<Risco> {
    const response = await api.post<Risco>("/Riscos", dto);
    return response.data;
  },

  async update(id: number, dto: UpdateRiscoDto): Promise<Risco> {
    const response = await api.put<Risco>(`/Riscos/${id}`, dto);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await api.delete(`/Riscos/${id}`);
  },

  async getAtivos(): Promise<Risco[]> {
    const response = await api.get<Risco[]>("/Riscos/dashboard/ativos");
    return response.data;
  },

  async getByNivel(nivel: string): Promise<Risco[]> {
    const response = await api.get<Risco[]>(`/Riscos/nivel/${nivel}`);
    return response.data;
  },
};
