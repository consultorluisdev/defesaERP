import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Download,
  Eye,
  FileText,
  PencilLine,
  Plus,
  Save,
  Upload,
  X,
} from 'lucide-react';
import { documentoService } from '../../services/documentoService';
import type { Documento } from '../../types/documento';

interface EditorState {
  id: string | null;
  nomeArquivo: string;
  versao: number;
  conteudo: string;
}

interface PreviewState {
  documento: Documento;
  url: string;
}

function formatarTamanho(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function DocumentoUploadPanel() {
  const [documentos, setDocumentos] = useState<Documento[]>([]);
  const [arquivo, setArquivo] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [enviandoVersaoId, setEnviandoVersaoId] = useState<string | null>(null);
  const [salvando, setSalvando] = useState(false);
  const [carregandoTextoId, setCarregandoTextoId] = useState<string | null>(null);
  const [baixandoId, setBaixandoId] = useState<string | null>(null);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');
  const [editor, setEditor] = useState<EditorState | null>(null);
  const [preview, setPreview] = useState<PreviewState | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const inputVersaoRef = useRef<HTMLInputElement>(null);
  const documentoVersaoRef = useRef<Documento | null>(null);

  const carregar = useCallback(async () => {
    setLoading(true);
    setErro('');
    try {
      setDocumentos(await documentoService.listar());
    } catch {
      setErro('Não foi possível carregar os documentos armazenados.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void carregar();
  }, [carregar]);

  useEffect(() => {
    if (!preview) return;
    return () => URL.revokeObjectURL(preview.url);
  }, [preview]);

  const enviar = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErro('');
    setSucesso('');

    if (!arquivo) {
      setErro('Selecione um documento antes de enviar.');
      return;
    }

    setEnviando(true);
    try {
      await documentoService.enviar(arquivo);
      setArquivo(null);
      if (inputRef.current) inputRef.current.value = '';
      setSucesso('Documento enviado e armazenado com sucesso.');
      await carregar();
    } catch {
      setErro('Não foi possível enviar. Confira o formato permitido e o limite de 25 MB.');
    } finally {
      setEnviando(false);
    }
  };

  const enviarNovaVersao = async (documento: Documento, arquivoAtualizado: File) => {
    setErro('');
    setSucesso('');
    setEnviandoVersaoId(documento.id);
    try {
      const versao = await documentoService.enviarVersao(documento.id, arquivoAtualizado);
      setSucesso(`Versão ${versao.versao} de ${versao.nomeArquivo} enviada.`);
      await carregar();
    } catch {
      setErro(`Não foi possível enviar a nova versão de ${documento.nomeArquivo}. Confira o formato e o limite de 25 MB.`);
    } finally {
      setEnviandoVersaoId(null);
    }
  };

  const baixar = async (documento: Documento) => {
    setErro('');
    setBaixandoId(documento.id);
    try {
      const blob = await documentoService.baixar(documento.id);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = documento.nomeArquivo;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      setErro(`Não foi possível baixar ${documento.nomeArquivo}.`);
    } finally {
      setBaixandoId(null);
    }
  };

  const visualizar = async (documento: Documento) => {
    setErro('');
    setBaixandoId(documento.id);
    try {
      const blob = await documentoService.baixar(documento.id);
      setPreview({ documento, url: URL.createObjectURL(blob) });
    } catch {
      setErro(`Não foi possível visualizar ${documento.nomeArquivo}.`);
    } finally {
      setBaixandoId(null);
    }
  };

  const editarTexto = async (documento: Documento) => {
    setErro('');
    setCarregandoTextoId(documento.id);
    try {
      const texto = await documentoService.lerTexto(documento.id);
      setEditor({
        id: texto.id,
        nomeArquivo: texto.nomeArquivo,
        versao: texto.versao,
        conteudo: texto.conteudo,
      });
    } catch {
      setErro(`Não foi possível abrir ${documento.nomeArquivo} no editor.`);
    } finally {
      setCarregandoTextoId(null);
    }
  };

  const salvarTexto = async () => {
    if (!editor) return;
    setErro('');
    setSucesso('');

    if (!editor.id && !editor.nomeArquivo.trim()) {
      setErro('Informe um nome para o rascunho.');
      return;
    }

    setSalvando(true);
    try {
      const salvo = editor.id
        ? await documentoService.salvarVersao(editor.id, editor.conteudo)
        : await documentoService.criarRascunho(editor.nomeArquivo, editor.conteudo);

      setEditor({
        id: salvo.id,
        nomeArquivo: salvo.nomeArquivo,
        versao: salvo.versao,
        conteudo: editor.conteudo,
      });
      setSucesso(`Versão ${salvo.versao} de ${salvo.nomeArquivo} salva.`);
      await carregar();
    } catch {
      setErro('Não foi possível salvar. O conteúdo deve ter até 25 MB.');
    } finally {
      setSalvando(false);
    }
  };

  return (
    <>
      <section className="grid gap-5 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-300">
              <Upload size={19} />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Enviar documento</h2>
              <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
                Os originais ficam guardados no servidor para consulta e edição posterior.
              </p>
            </div>
          </div>

          <form className="mt-5 space-y-3" onSubmit={enviar}>
            <label
              htmlFor="documento-upload"
              className="block cursor-pointer rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center transition hover:border-cyan-400 dark:border-slate-700 dark:bg-slate-950/40"
            >
              <FileText size={22} className="mx-auto text-slate-400" />
              <span className="mt-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
                {arquivo ? arquivo.name : 'Escolha um arquivo para enviar'}
              </span>
              <span className="mt-1 block text-xs text-slate-500">
                DOCX, PDF, TXT, JPG ou PNG · até 25 MB
              </span>
              <input
                ref={inputRef}
                id="documento-upload"
                type="file"
                accept=".docx,.pdf,.txt,.jpg,.jpeg,.png"
                className="sr-only"
                onChange={(event) => {
                  setArquivo(event.target.files?.[0] ?? null);
                  setErro('');
                  setSucesso('');
                }}
              />
            </label>

            <button
              type="submit"
              disabled={!arquivo || enviando}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-cyan-600 dark:hover:bg-cyan-500"
            >
              <Upload size={16} />
              {enviando ? 'Enviando...' : 'Enviar e armazenar'}
            </button>
          </form>

          <p className="mt-4 text-xs leading-5 text-slate-500 dark:text-slate-400">
            Edite DOCX no LibreOffice: baixe o arquivo, faça as alterações e envie a nova versão pelo botão de upload na lista. TXT também pode ser editado aqui; cada salvamento preserva as versões anteriores.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Documentos armazenados</h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {documentos.length} {documentos.length === 1 ? 'arquivo/versão' : 'arquivos/versões'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setErro('');
                setSucesso('');
                setEditor({ id: null, nomeArquivo: 'rascunho.txt', versao: 0, conteudo: '' });
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-cyan-300 hover:text-cyan-700 dark:border-slate-700 dark:text-slate-200"
            >
              <Plus size={14} /> Novo rascunho
            </button>
          </div>

          {loading ? (
            <p className="py-8 text-center text-sm text-slate-500">Carregando documentos...</p>
          ) : documentos.length === 0 ? (
            <p className="rounded-xl bg-slate-50 px-4 py-8 text-center text-sm text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
              Nenhum documento enviado ainda.
            </p>
          ) : (
            <ul className="max-h-80 divide-y divide-slate-100 overflow-y-auto dark:divide-slate-800">
              {documentos.map((documento) => {
                const isTexto = documento.nomeArquivo.toLowerCase().endsWith('.txt');
                const podeVisualizar =
                  documento.tipoConteudo === 'application/pdf' || documento.tipoConteudo.startsWith('image/');
                const ocupado =
                  baixandoId === documento.id || carregandoTextoId === documento.id;

                return (
                  <li key={documento.id} className="flex items-center justify-between gap-3 py-3 first:pt-0">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-800 dark:text-slate-200">
                        {documento.nomeArquivo}
                        <span className="ml-2 text-xs font-normal text-slate-500">v{documento.versao}</span>
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {formatarTamanho(documento.tamanhoBytes)} · {documento.usuario} ·{' '}
                        {new Date(documento.criadoEmUtc).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      {isTexto && (
                        <button
                          type="button"
                          onClick={() => void editarTexto(documento)}
                          disabled={ocupado}
                          aria-label={`Editar ${documento.nomeArquivo}, versão ${documento.versao}`}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-cyan-300 hover:text-cyan-700 disabled:opacity-50 dark:border-slate-700 dark:text-slate-300"
                        >
                          <PencilLine size={16} />
                        </button>
                      )}
                      {documento.nomeArquivo.toLowerCase().endsWith('.docx') && (
                        <button
                          type="button"
                          onClick={() => {
                            documentoVersaoRef.current = documento;
                            inputVersaoRef.current?.click();
                          }}
                          disabled={enviandoVersaoId === documento.id}
                          aria-label={`Enviar nova versão de ${documento.nomeArquivo}`}
                          title="Enviar nova versão do LibreOffice"
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-cyan-300 hover:text-cyan-700 disabled:opacity-50 dark:border-slate-700 dark:text-slate-300"
                        >
                          <Upload size={16} />
                        </button>
                      )}
                      {podeVisualizar && (
                        <button
                          type="button"
                          onClick={() => void visualizar(documento)}
                          disabled={ocupado}
                          aria-label={`Visualizar ${documento.nomeArquivo}`}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-cyan-300 hover:text-cyan-700 disabled:opacity-50 dark:border-slate-700 dark:text-slate-300"
                        >
                          <Eye size={16} />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => void baixar(documento)}
                        disabled={ocupado}
                        aria-label={`Baixar ${documento.nomeArquivo}, versão ${documento.versao}`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-cyan-300 hover:text-cyan-700 disabled:opacity-50 dark:border-slate-700 dark:text-slate-300"
                      >
                        <Download size={16} />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
          <input
            ref={inputVersaoRef}
            type="file"
            accept=".docx"
            className="sr-only"
            onChange={(event) => {
              const arquivoAtualizado = event.target.files?.[0];
              const documento = documentoVersaoRef.current;
              event.target.value = '';
              if (arquivoAtualizado && documento) {
                void enviarNovaVersao(documento, arquivoAtualizado);
              }
            }}
          />
        </div>

        {(erro || sucesso) && (
          <div className="xl:col-span-2">
            {erro && <p role="alert" className="text-sm text-rose-700 dark:text-rose-300">{erro}</p>}
            {sucesso && <p role="status" className="text-sm text-emerald-700 dark:text-emerald-300">{sucesso}</p>}
          </div>
        )}
      </section>

      {editor && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="documento-editor-title"
            className="flex max-h-[92vh] w-full max-w-4xl flex-col rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
          >
            <header className="flex items-start justify-between gap-4 border-b border-slate-200 p-5 dark:border-slate-800">
              <div>
                <h2 id="documento-editor-title" className="text-base font-semibold text-slate-900 dark:text-white">
                  {editor.id ? `Editar ${editor.nomeArquivo}` : 'Novo rascunho'}
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {editor.id
                    ? `Versão atual ${editor.versao}. Salvar cria uma nova versão e mantém as anteriores.`
                    : 'O rascunho será armazenado como um arquivo TXT.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditor(null)}
                aria-label="Fechar editor"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X size={18} />
              </button>
            </header>

            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-5">
              {!editor.id && (
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300">
                  Nome do rascunho
                  <input
                    value={editor.nomeArquivo}
                    onChange={(event) => setEditor({ ...editor, nomeArquivo: event.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    maxLength={255}
                  />
                </label>
              )}
              <label htmlFor="documento-texto" className="block text-xs font-medium text-slate-600 dark:text-slate-300">
                Conteúdo
              </label>
              <textarea
                id="documento-texto"
                value={editor.conteudo}
                onChange={(event) => setEditor({ ...editor, conteudo: event.target.value })}
                spellCheck
                className="min-h-[45vh] w-full resize-y rounded-xl border border-slate-200 bg-white p-4 font-mono text-sm leading-6 text-slate-900 outline-none focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
              {erro && <p role="alert" className="text-sm text-rose-700 dark:text-rose-300">{erro}</p>}
            </div>

            <footer className="flex justify-end gap-2 border-t border-slate-200 p-5 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setEditor(null)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200"
              >
                Fechar
              </button>
              <button
                type="button"
                onClick={() => void salvarTexto()}
                disabled={salvando}
                className="inline-flex items-center gap-2 rounded-lg bg-cyan-700 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-800 disabled:opacity-50 dark:bg-cyan-600 dark:hover:bg-cyan-500"
              >
                <Save size={15} />
                {salvando ? 'Salvando...' : editor.id ? 'Salvar nova versão' : 'Salvar rascunho'}
              </button>
            </footer>
          </section>
        </div>
      )}

      {preview && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="documento-preview-title"
            className="flex h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-slate-950"
          >
            <header className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 text-white">
              <h2 id="documento-preview-title" className="truncate text-sm font-semibold">
                {preview.documento.nomeArquivo}
              </h2>
              <button
                type="button"
                onClick={() => setPreview(null)}
                aria-label="Fechar visualização"
                className="rounded-lg p-2 text-slate-300 hover:bg-white/10"
              >
                <X size={18} />
              </button>
            </header>
            <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto p-2">
              {preview.documento.tipoConteudo === 'application/pdf' ? (
                <iframe title={preview.documento.nomeArquivo} src={preview.url} className="h-full w-full rounded-lg bg-white" />
              ) : (
                <img
                  src={preview.url}
                  alt={preview.documento.nomeArquivo}
                  className="max-h-full max-w-full object-contain"
                />
              )}
            </div>
          </section>
        </div>
      )}
    </>
  );
}
