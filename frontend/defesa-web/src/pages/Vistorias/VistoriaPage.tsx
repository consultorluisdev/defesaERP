import { useEffect, useMemo, useState } from 'react';
import {
  CalendarCheck,
  ClipboardCheck,
  Plus,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import { StatCard } from '../../components/Dashboard/StatCard';
import { OperationalPageHeader } from '../../components/Shared/OperationalPageHeader';
import VistoriaDetails from '../../components/Vistorias/VistoriaDetails';
import VistoriaFilters from '../../components/Vistorias/vistoriaFilters';
import VistoriaForm from '../../components/Vistorias/VistoriaForm';
import VistoriaList from '../../components/Vistorias/VistoriaList';
import type { CreateVistoriaDto, Vistoria } from '../../types/vistoria';
import { vistoriaService } from '../../services/vistoriaService';

export default function VistoriaPage() {
  const [vistorias, setVistorias] = useState<Vistoria[]>([]);
  const [selectedVistoria, setSelectedVistoria] = useState<Vistoria | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busca, setBusca] = useState('');
  const [tipo, setTipo] = useState('');
  const [status, setStatus] = useState('');
  const [prioridade, setPrioridade] = useState('');

  const carregarVistorias = async () => {
    try {
      setLoading(true);
      setError(null);
      setVistorias(await vistoriaService.getAll());
    } catch (err) {
      console.error(err);
      setError('Não foi possível carregar as vistorias.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void carregarVistorias();
  }, []);

  const vistoriasFiltradas = useMemo(() => {
    const termo = busca.trim().toLowerCase();

    return vistorias.filter((vistoria) => {
      const correspondeBusca =
        !termo ||
        vistoria.protocolo?.toLowerCase().includes(termo) ||
        vistoria.solicitante?.toLowerCase().includes(termo) ||
        vistoria.municipio?.toLowerCase().includes(termo) ||
        vistoria.endereco?.toLowerCase().includes(termo);

      return (
        correspondeBusca &&
        (!tipo || vistoria.tipo === tipo) &&
        (!status || vistoria.status === status) &&
        (!prioridade || vistoria.prioridade === prioridade)
      );
    });
  }, [vistorias, busca, tipo, status, prioridade]);

  const limparFiltros = () => {
    setBusca('');
    setTipo('');
    setStatus('');
    setPrioridade('');
  };

  const handleCriar = async (data: CreateVistoriaDto) => {
    try {
      setSaving(true);
      setError(null);
      await vistoriaService.create(data);
      setShowForm(false);
      await carregarVistorias();
    } catch (err) {
      console.error(err);
      setError('Não foi possível criar a vistoria.');
    } finally {
      setSaving(false);
    }
  };

  const handleSelect = async (vistoria: Vistoria) => {
    try {
      setSelectedVistoria(await vistoriaService.getById(vistoria.id));
    } catch (err) {
      console.error(err);
      setSelectedVistoria(vistoria);
    }
  };

  const total = vistorias.length;
  const agendadas = vistorias.filter((item) => item.status === 'Agendada').length;
  const emAndamento = vistorias.filter((item) => item.status === 'EmAndamento').length;
  const concluidas = vistorias.filter((item) => item.status === 'Concluida').length;
  const canceladas = vistorias.filter((item) => item.status === 'Cancelada').length;
  const urgentes = vistorias.filter((item) => item.prioridade === 'Urgente').length;
  const statusResumo = [
    { label: 'Agendadas', count: agendadas, color: 'bg-sky-500' },
    { label: 'Em andamento', count: emAndamento, color: 'bg-amber-500' },
    { label: 'Concluídas', count: concluidas, color: 'bg-emerald-500' },
    { label: 'Canceladas', count: canceladas, color: 'bg-rose-500' },
  ];

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <OperationalPageHeader
        eyebrow="Inspeção em campo"
        title="Vistorias"
        description="Organize inspeções, acompanhe prioridades e consulte as equipes em atendimento."
        icon={<ClipboardCheck size={15} />}
        loading={loading}
        onRefresh={() => void carregarVistorias()}
        action={
          <button
            type="button"
            onClick={() => {
              setError(null);
              setShowForm(true);
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-cyan-300"
          >
            <Plus size={16} /> Nova vistoria
          </button>
        }
      />

      <section aria-label="Indicadores de vistorias" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total registradas"
          value={total}
          subtitle="Vistorias no sistema"
          icon={<ClipboardCheck size={20} />}
          color="blue"
        />
        <StatCard
          title="Agendadas"
          value={agendadas}
          subtitle="Aguardando execução"
          icon={<CalendarCheck size={20} />}
          color="purple"
        />
        <StatCard
          title="Em andamento"
          value={emAndamento}
          subtitle="Em atendimento de campo"
          icon={<Wrench size={20} />}
          color="yellow"
        />
        <StatCard
          title="Concluídas"
          value={concluidas}
          subtitle="Atendimentos finalizados"
          icon={<CalendarCheck size={20} />}
          color="green"
        />
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.4fr_0.6fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cyan-700 dark:text-cyan-300">
                Visão operacional
              </p>
              <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                Fluxo das vistorias
              </h2>
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400">
              {total} {total === 1 ? 'registro' : 'registros'}
            </span>
          </div>
          <div className="space-y-4">
            {statusResumo.map((item) => {
              const percentual = total ? Math.round((item.count / total) * 100) : 0;
              return (
                <div key={item.label}>
                  <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {item.label}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {item.count} <span className="text-xs">({percentual}%)</span>
                    </span>
                  </div>
                  <div
                    className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
                    role="progressbar"
                    aria-label={`${item.label}: ${item.count} de ${total}`}
                    aria-valuemin={0}
                    aria-valuemax={total}
                    aria-valuenow={item.count}
                  >
                    <div
                      className={`h-full rounded-full transition-all ${item.color}`}
                      style={{ width: `${percentual}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-rose-200 bg-gradient-to-br from-rose-50 to-white p-5 shadow-sm dark:border-rose-950 dark:from-rose-950/30 dark:to-slate-900">
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-100 text-rose-700 dark:bg-rose-900/50 dark:text-rose-300">
              <ShieldAlert size={20} />
            </div>
            <p className="mt-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
              Atenção prioritária
            </p>
            <p className="mt-1 text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
              {urgentes}
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {urgentes === 1 ? 'vistoria urgente registrada' : 'vistorias urgentes registradas'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPrioridade('Urgente')}
            disabled={urgentes === 0}
            className="mt-6 inline-flex w-fit items-center justify-center rounded-xl border border-rose-200 bg-white px-3.5 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-rose-900 dark:bg-slate-900 dark:text-rose-300 dark:hover:bg-rose-950/60"
          >
            Ver urgentes
          </button>
        </div>
      </section>

      {error && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-300"
        >
          <span>{error}</span>
          <button
            type="button"
            onClick={() => void carregarVistorias()}
            className="font-semibold underline underline-offset-2"
          >
            Tentar novamente
          </button>
        </div>
      )}

      <VistoriaFilters
        busca={busca}
        tipo={tipo}
        status={status}
        prioridade={prioridade}
        onBuscaChange={setBusca}
        onTipoChange={setTipo}
        onStatusChange={setStatus}
        onPrioridadeChange={setPrioridade}
        onLimpar={limparFiltros}
      />

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <div>
            <h2 className="font-semibold text-slate-900 dark:text-white">Registros de vistoria</h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Inspeções cadastradas e seus dados de atendimento.
            </p>
          </div>
          <span
            aria-live="polite"
            className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300"
          >
            {vistoriasFiltradas.length} de {total}
          </span>
        </div>

        {loading ? (
          <div className="grid gap-4 p-5 sm:grid-cols-2 xl:grid-cols-3">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="h-64 animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800"
              />
            ))}
          </div>
        ) : vistoriasFiltradas.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center px-6 py-10 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
              <ClipboardCheck size={24} />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
              {total === 0 ? 'Nenhuma vistoria cadastrada' : 'Nenhum resultado encontrado'}
            </h3>
            <p className="mt-1 max-w-md text-sm text-slate-500 dark:text-slate-400">
              {total === 0
                ? 'Cadastre a primeira vistoria para começar a acompanhar as inspeções.'
                : 'Tente ajustar os filtros ou limpe a busca para ver outros registros.'}
            </p>
            {total === 0 ? (
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-700"
              >
                <Plus size={16} /> Agendar vistoria
              </button>
            ) : (
              <button
                type="button"
                onClick={limparFiltros}
                className="mt-5 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Limpar filtros
              </button>
            )}
          </div>
        ) : (
          <VistoriaList vistorias={vistoriasFiltradas} onSelect={handleSelect} />
        )}
      </section>

      {showForm && (
        <VistoriaForm
          onSubmit={handleCriar}
          onCancel={() => setShowForm(false)}
          loading={saving}
          error={error}
        />
      )}

      {selectedVistoria && (
        <VistoriaDetails
          vistoria={selectedVistoria}
          onClose={() => setSelectedVistoria(null)}
        />
      )}
    </div>
  );
}
