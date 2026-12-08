import api, { ensureApiList } from './api';
import type { Documento, DocumentoTexto } from '../types/documento';

export const documentoService = {
  async listar(): Promise<Documento[]> {
    const { data } = await api.get<unknown>('/Documentos');
    return ensureApiList<Documento>(data, 'documentos');
  },

  async enviar(arquivo: File): Promise<Documento> {
    const formData = new FormData();
    formData.append('arquivo', arquivo, arquivo.name);

    const { data } = await api.post<Documento>('/Documentos', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },

  async baixar(id: string): Promise<Blob> {
    const { data } = await api.get<Blob>(`/Documentos/${encodeURIComponent(id)}/download`, {
      responseType: 'blob',
    });
    return data;
  },

  async lerTexto(id: string): Promise<DocumentoTexto> {
    const { data } = await api.get<DocumentoTexto>(`/Documentos/${encodeURIComponent(id)}/texto`);
    return data;
  },

  async salvarVersao(id: string, conteudo: string): Promise<Documento> {
    const { data } = await api.post<Documento>(
      `/Documentos/${encodeURIComponent(id)}/versoes`,
      { conteudo },
    );
    return data;
  },

  async enviarVersao(id: string, arquivo: File): Promise<Documento> {
    const formData = new FormData();
    formData.append('arquivo', arquivo, arquivo.name);

    const { data } = await api.post<Documento>(
      `/Documentos/${encodeURIComponent(id)}/versoes/arquivo`,
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } },
    );
    return data;
  },

  async criarRascunho(nomeArquivo: string, conteudo: string): Promise<Documento> {
    const { data } = await api.post<Documento>('/Documentos/rascunhos', {
      nomeArquivo,
      conteudo,
    });
    return data;
  },
};
