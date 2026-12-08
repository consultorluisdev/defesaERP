import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, History, ListChecks, UserRoundPen } from 'lucide-react';
import { StatCard } from '../../components/Dashboard/StatCard';
import { DocumentadorAssistentePanel } from '../../components/Documentador/DocumentadorAssistentePanel';
import { DocumentoUploadPanel } from '../../components/Documentador/DocumentoUploadPanel';
import { OperationalPageHeader } from '../../components/Shared/OperationalPageHeader';
import { ocorrenciaService } from '../../services/ocorrenciaService';
import type { Ocorrencia } from '../../types/ocorrencia';

export function IAPredictPage() {
  const [ocorrencias, setOcorrencias] = useState<Ocorrencia[]>([]);
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(true);

  const carregar = useCallback(async () => {
    setLoading(true);
    setErro('');
    try {
      setOcorrencias(await ocorrenciaService.lista());
    } catch {
      setErro('Não foi possível carregar as ocorrências para documentar.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void carregar();
  }, [carregar]);

  const emAtendimento = ocorrencias.filter(
    (ocorrencia) => ocorrencia.status === 'Aberta' || ocorrencia.status === 'Em Andamento',
  ).length;
  const semResponsavel = ocorrencias.filter(
    (ocorrencia) => !ocorrencia.responsavel?.trim(),
  ).length;
  const semObservacoes = ocorrencias.filter(
    (ocorrencia) => !ocorrencia.observacoes?.trim(),
  ).length;

  const atalhos = [
    {
      titulo: 'Revisar ocorrências',
      descricao: 'Confira os dados do chamado e atualize o registro.',
      destino: '/ocorrencias',
      icon: <ListChecks size={20} />,
    },
    {
      titulo: 'Consultar histórico',
      descricao: 'Abra uma ocorrência para ver quem alterou cada campo e quando.',
      destino: '/ocorrencias',
      icon: <History size={20} />,
    },
    {
      titulo: 'Abrir relatórios',
      descricao: 'Acesse a área de relatórios operacionais.',
      destino: '/relatorios',
      icon: <FileText size={20} />,
    },
  ];

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <OperationalPageHeader
        eyebrow="Documentação operacional"
        title="Documentador"
        description="Revise ocorrências, consulte o histórico de alterações e acesse os relatórios."
        icon={<FileText size={15} />}
        loading={loading}
        onRefresh={() => void carregar()}
      />

      {erro ? (
        <div role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/20 dark:text-rose-300">
          {erro}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Ocorrências registradas"
          value={loading ? '—' : ocorrencias.length}
          subtitle="Registros carregados da API"
          icon={<FileText size={20} />}
          color="blue"
        />
        <StatCard
          title="Em atendimento"
          value={loading ? '—' : emAtendimento}
          subtitle="Abertas ou em andamento"
          icon={<ListChecks size={20} />}
          color="orange"
        />
        <StatCard
          title="Sem responsável"
          value={loading ? '—' : semResponsavel}
          subtitle="Pode precisar de atualização"
          icon={<UserRoundPen size={20} />}
          color="purple"
        />
        <StatCard
          title="Sem observações"
          value={loading ? '—' : semObservacoes}
          subtitle="Sem notas adicionais registradas"
          icon={<History size={20} />}
          color="yellow"
        />
      </div>

      <section className="space-y-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Acesso rápido</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Atalhos para revisar e completar a documentação operacional.
          </p>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {atalhos.map((atalho) => (
            <Link
              key={atalho.titulo}
              to={atalho.destino}
              className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-cyan-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-cyan-700"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-300">
                  {atalho.icon}
                </span>
                <ArrowRight size={17} className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-cyan-600" />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-slate-900 dark:text-white">{atalho.titulo}</h3>
              <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">{atalho.descricao}</p>
            </Link>
          ))}
        </div>
      </section>

      <DocumentadorAssistentePanel />

      <DocumentoUploadPanel />
    </div>
  );
}
