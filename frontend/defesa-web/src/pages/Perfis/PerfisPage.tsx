import { Plus, ShieldCheck, UserRoundCheck, Users } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { StatCard } from '../../components/Dashboard/StatCard';
import { PerfilDetails } from '../../components/Perfis/PerfilDetails';
import { PerfilForm } from '../../components/Perfis/PerfilForm';
import { PerfilList } from '../../components/Perfis/PerfilList';
import { OperationalPageHeader } from '../../components/Shared/OperationalPageHeader';
import { perfilService } from '../../services/perfilService';
import type { Perfil, PerfilFormData } from '../../types/perfil';

export function PerfisPage() {
  const [perfis, setPerfis] = useState<Perfil[]>([]);
  const [detalhe, setDetalhe] = useState<Perfil | null>(null);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const carregar = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setPerfis(await perfilService.listar());
    } catch (err) {
      console.error('Erro ao carregar perfis.', err);
      setError('Não foi possível carregar os perfis.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void carregar();
  }, [carregar]);

  const activeProfiles = perfis.filter((perfil) => perfil.ativo).length;
  const linkedUsers = perfis.reduce((total, perfil) => total + perfil.usuarios, 0);

  const handleCriar = async (dados: PerfilFormData) => {
    try {
      await perfilService.criar(dados);
      setMostrarForm(false);
      await carregar();
    } catch (err) {
      console.error('Erro ao criar perfil.', err);
      setError('Não foi possível criar o perfil.');
    }
  };

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <OperationalPageHeader
        eyebrow="Administração de acesso"
        title="Perfis"
        description="Consulte os níveis de acesso, permissões e usuários vinculados."
        icon={<ShieldCheck size={15} />}
        loading={loading}
        onRefresh={() => void carregar()}
        action={
          <button
            type="button"
            onClick={() => setMostrarForm(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-cyan-400/15 px-4 py-2.5 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-400/25"
          >
            <Plus size={16} /> Novo perfil
          </button>
        }
      />

      {error && (
        <div role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/20 dark:text-rose-300">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard title="Total de perfis" value={perfis.length} icon={<Users size={20} />} color="blue" />
        <StatCard title="Ativos" value={activeProfiles} icon={<ShieldCheck size={20} />} color="green" />
        <StatCard title="Usuários vinculados" value={linkedUsers} icon={<UserRoundCheck size={20} />} color="purple" />
      </div>

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="h-48 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
          ))}
        </div>
      ) : (
        <PerfilList perfis={perfis} onDetails={setDetalhe} />
      )}
      {detalhe && <PerfilDetails perfil={detalhe} onClose={() => setDetalhe(null)} />}
      {mostrarForm && <PerfilForm onClose={() => setMostrarForm(false)} onSubmit={handleCriar} />}
    </div>
  );
}
