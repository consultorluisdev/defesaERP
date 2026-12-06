export interface Documento {
  id: string;
  grupoId: string;
  nomeArquivo: string;
  versao: number;
  tipoConteudo: string;
  tamanhoBytes: number;
  usuarioId: string | null;
  usuario: string;
  criadoEmUtc: string;
}

export interface DocumentoTexto {
  id: string;
  grupoId: string;
  nomeArquivo: string;
  versao: number;
  conteudo: string;
}
