import { CircleCheck, FileText, LoaderCircle, Plus, TriangleAlert } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { StatCard } from '../../components/Dashboard/StatCard';
import { RelatorioDetails } from '../../components/Relatorios/RelatorioDetails';
import { RelatorioFilters } from '../../components/Relatorios/RelatorioFilters';
import { RelatorioForm } from '../../components/Relatorios/RelatorioForm';
import { RelatorioList } from '../../components/Relatorios/RelatorioList';
import { OperationalPageHeader } from '../../components/Shared/OperationalPageHeader';
import { relatorioService } from '../../services/relatorioService';
import type {
  Relatorio,
  RelatorioFormato,
  RelatorioFormData,
  RelatorioStatus,
  RelatorioTipo,
} from '../../types/relatorio';

function baixarCsv(relatorio: Relatorio) {
  const csv =
    `id;titulo;tipo;periodoInicio;periodoFim;status;formato;criadoPor;criadoEm;tamanho\n` +
    `${relatorio.id};${relatorio.titulo};${relatorio.tipo};${relatorio.periodoInicio};${relatorio.periodoFim};${relatorio.status};${relatorio.formato};${relatorio.criadoPor};${relatorio.criadoEm};${relatorio.tamanho}`;
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${relatorio.titulo.replace(/\s+/g, '_')}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function RelatoriosPage() {
  const [relatorios, setRelatorios] = useState<Relatorio[]>([]);
  const [busca, setBusca] = useState('');
  const [tipo, setTipo] = useState<RelatorioTipo | ''>('');
  const [status, setStatus] = useState<RelatorioStatus | ''>('');
  const [formato, setFormato] = useState<RelatorioFormato | ''>('');
  const [detalhe, setDetalhe] = useState<Relatorio | null>(null);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const carregar = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRelatorios(await relatorioService.listar());
    } catch (err) {
      console.error('Erro ao carregar relatórios.', err);
      setError('Não foi possível carregar os relatórios.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void carregar();
  }, [carregar]);

  const filtrados = useMemo(() => {
    const q = busca.toLowerCase();
    return relatorios.filter(
      (r) =>
        (!q || r.titulo.toLowerCase().includes(q) || r.criadoPor.toLowerCase().includes(q)) &&
        (!tipo || r.tipo === tipo) &&
        (!status || r.status === status) &&
        (!formato || r.formato === formato),
    );
  }, [relatorios, busca, tipo, status, formato]);

  const handleCriar = async (dados: RelatorioFormData) => {
    try {
      await relatorioService.criar(dados);
      setMostrarForm(false);
      void carregar();
      setTimeout(() => void carregar(), 3500);
    } catch (err) {
      console.error('Erro ao criar relatório.', err);
      setError('Não foi possível criar o relatório.');
    }
  };

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <OperationalPageHeader
        eyebrow="Documentação operacional"
        title="Relatórios"
        description="Gere, acompanhe e baixe relatórios das operações."
        icon={<FileText size={15} />}
        loading={loading}
        onRefresh={() => void carregar()}
        action={
          <button
            type="button"
            onClick={() => setMostrarForm(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-cyan-400/15 px-4 py-2.5 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-400/25"
          >
            <Plus size={16} /> Novo relatório
          </button>
        }
      />

      {error && (
        <div role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/20 dark:text-rose-300">
          {error}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard title="Total" value={relatorios.length} icon={<FileText size={20} />} color="blue" />
        <StatCard title="Gerados" value={relatorios.filter((report) => report.status === 'Gerado').length} icon={<CircleCheck size={20} />} color="green" />
        <StatCard title="Processando" value={relatorios.filter((report) => report.status === 'Processando').length} icon={<LoaderCircle size={20} />} color="yellow" />
        <StatCard title="Falhas" value={relatorios.filter((report) => report.status === 'Falhou').length} icon={<TriangleAlert size={20} />} color="red" />
      </div>

      <RelatorioFilters
        busca={busca}
        tipo={tipo}
        status={status}
        formato={formato}
        onBusca={setBusca}
        onTipo={setTipo}
        onStatus={setStatus}
        onFormato={setFormato}
      />
      {loading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="h-48 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
          ))}
        </div>
      ) : (
        <RelatorioList relatorios={filtrados} onDetails={setDetalhe} onBaixar={baixarCsv} />
      )}

      {detalhe && <RelatorioDetails relatorio={detalhe} onClose={() => setDetalhe(null)} />}
      {mostrarForm && (
        <RelatorioForm onClose={() => setMostrarForm(false)} onSubmit={handleCriar} />
      )}
    </div>
  );
}
